"""VoxCPM2 untuk banyak teks sekaligus: teks yang jumlah tokennya sama dikerjakan bareng, suara acuannya cukup dibaca sekali."""
import warnings; warnings.filterwarnings("ignore")
import torch, numpy as np
from voxcpm import VoxCPM
LANGKAH, CFG = 10, 2.0
class Mesin:
    def __init__(s, folder, threads=4, panjang=640):
        torch.set_num_threads(threads); s.m = VoxCPM.from_pretrained(folder, load_denoiser=False, optimize=False, device="cpu", local_files_only=True).tts_model; s.sr = s.m.sample_rate; s.panjang = panjang; s.B = 1; s.acuan = {}
    def token(s, t): return s.m.text_tokenizer(t)
    @torch.inference_mode()
    def banyak(s, teks, wav, seed=1, maks=170, langkah=LANGKAH, cfg=CFG):
        """teks: daftar kalimat dengan jumlah token yang sama. Mengembalikan daftar gelombang suara (None kalau tidak selesai)."""
        m = s.m; B = len(teks); dt = next(m.base_lm.parameters()).dtype; P, D = m.patch_size, m.audio_vae.latent_dim
        if wav not in s.acuan: s.acuan[wav] = m.build_prompt_cache(prompt_text=None, prompt_wav_path=None, reference_wav_path=wav)["ref_audio_feat"]
        rt, rf, rtm, ram = m._make_ref_prefix(s.acuan[wav], torch.device("cpu"))
        tok = [torch.cat([rt, torch.LongTensor(s.token(t)), torch.tensor([m.audio_start_token])]) for t in teks]; n = len(tok[0]); assert all(len(x) == n for x in tok), "panjang token beda"
        k = n - len(rt); text = torch.stack(tok).long(); feat = torch.cat([rf, torch.zeros(k, P, D)]).to(dt).unsqueeze(0).expand(B, -1, -1, -1)
        tm = torch.cat([rtm, torch.ones(k, dtype=torch.int32)]).unsqueeze(0).expand(B, -1); am = torch.cat([ram, torch.zeros(k, dtype=torch.int32)]).unsqueeze(0).expand(B, -1)
        if s.B != B or m.base_lm.kv_cache.max_length != s.panjang:
            for lm in (m.base_lm, m.residual_lm): lm.kv_cache = None; lm.setup_cache(B, s.panjang, "cpu", dt)
            s.B = B
        torch.manual_seed(seed)
        fe = m.enc_to_lm_proj(m.feat_encoder(feat)); sc = m.config.lm_config.scale_emb if m.config.lm_config.use_mup else 1.0
        h, kv = m.base_lm(inputs_embeds=tm.unsqueeze(-1) * m.base_lm.embed_tokens(text) * sc + am.unsqueeze(-1) * fe, is_causal=True); m.base_lm.kv_cache.fill_caches(kv)
        h = m.fsq_layer(h) * am.unsqueeze(-1) + h * tm.unsqueeze(-1); lh = h[:, -1]
        r, kv = m.residual_lm(inputs_embeds=m.fusion_concat_proj(torch.cat((h, am.unsqueeze(-1) * fe), -1)), is_causal=True); m.residual_lm.kv_cache.fill_caches(kv); rh = r[:, -1]
        cond = feat[:, -1]; out = []; habis = [None] * B; jejak = []
        for i in range(min(maks, s.panjang - n - 1)):
            mu = torch.cat((m.lm_to_dit_proj(lh), m.res_to_dit_proj(rh)), -1); c = cond.transpose(1, 2).contiguous(); acak = torch.get_rng_state()
            p = m.feat_decoder(mu=mu, patch_size=P, cond=c, n_timesteps=langkah, cfg_value=cfg).transpose(1, 2)
            lanjut = torch.get_rng_state(); torch.set_rng_state(acak); jejak.append((mu.clone(), c, torch.randn((B, m.feat_decoder.in_channels, P), dtype=mu.dtype))); torch.set_rng_state(lanjut)
            out.append(p); cond = p; stop = m.stop_head(m.stop_actn(m.stop_proj(lh))).argmax(-1)
            if i > 2:
                for b in range(B):
                    if habis[b] is None and stop[b].item() == 1: habis[b] = i + 1
            if all(habis): break
            e = m.enc_to_lm_proj(m.feat_encoder(p.unsqueeze(1)))[:, 0]
            lh = m.fsq_layer(m.base_lm.forward_step(e, torch.tensor([m.base_lm.kv_cache.step()])).clone())
            rh = m.residual_lm.forward_step(m.fusion_concat_proj(torch.cat((lh, e), -1)), torch.tensor([m.residual_lm.kv_cache.step()])).clone()
        s.jejak, s.habis, s.cfg = [torch.stack(v, 1) for v in zip(*jejak)], habis, cfg; z = torch.stack(out, 1)          # B, T, P, D
        return [None if h is None else m.audio_vae.decode(z[b:b + 1, :h].flatten(1, 2).transpose(1, 2).float()).reshape(-1).numpy() for b, h in enumerate(habis)]
    @torch.inference_mode()
    def haluskan(s, i, langkah=30):
        """Rekaman ke-i dari banyak() terakhir digambar ulang: cara bicaranya sama persis, detail suaranya lebih halus (langkah lebih banyak, hitungan lebih teliti)."""
        m = s.m; mu, cond, z = (v[i, :s.habis[i]] for v in s.jejak); b, x = len(z), z.float(); t = torch.linspace(1, 0, langkah + 1); t = t + torch.cos(torch.pi / 2 * t) - 1 + t
        for k in range(max(1, int((langkah + 1) * .04)), langkah):
            T = t[k].expand(2 * b).to(z.dtype); a, c = m.feat_decoder.estimator(torch.cat([x, x]).to(z.dtype), torch.cat([mu, torch.zeros_like(mu)]), T, torch.cat([cond, cond]), torch.zeros_like(T)).float().split(b)
            q = ((a.flatten(1) * c.flatten(1)).sum(1) / (c.flatten(1).square().sum(1) + 1e-8))[:, None, None]; x = x - (t[k] - t[k + 1]) * (c * q + s.cfg * (a - c * q))
        return m.audio_vae.decode(x.transpose(1, 2).flatten(0, 1).T[None]).reshape(-1).numpy()
