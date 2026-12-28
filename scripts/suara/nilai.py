"""Mendengarkan balik tiap rekaman: apakah semua katanya terdengar, kalimat tanyanya naik, dan nadanya tidak meloncat antar kalimat."""
import difflib, glob, re, subprocess
import numpy as np, parselmouth, sherpa_onnx
from olah import potong

def ke16(x, sr): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-", "-ar", "16000", "-f", "f32le", "-"], input=x.astype("<f4").tobytes(), capture_output=True, check=True).stdout, dtype="<f4").copy()
def rata(t):
    t = re.sub(r"\b(?:nggak|enggak|ngak|ggak)\b", "gak", t.lower()).replace("wang", "uang").replace("wislet", "wizlet").replace("rupee", "rupiah").replace("rupea", "rupiah"); return re.sub(r"[^a-z0-9]", "", t)
def mirip(a, b): return difflib.SequenceMatcher(None, rata(a), rata(b), autojunk=False).ratio()
def nyasar(a, b):
    """berapa huruf bunyi tambahan di awal atau akhir bacaan ("ka kedainya", "kayak gitu tu"); modelnya kadang gagap di sana"""
    s, u = rata(a), rata(b); m = [x for x in difflib.SequenceMatcher(None, s, u, autojunk=False).get_matching_blocks() if x.size >= 3]
    return max(0, m[0].b - m[0].a) + max(0, len(u) - m[-1].b - (len(s) - m[-1].a)) if m else 0
def nada(x, sr=16000):
    """nada tengah (semiton), tinggi akhir kalimat dibanding tengahnya, dan naiknya dari titik terendah di ujung"""
    if len(x) < sr * .15: return None
    p = parselmouth.Sound(x.astype(np.float64), sr).to_pitch_ac(time_step=.01, pitch_floor=75, pitch_ceiling=500); f = p.selected_array["frequency"]; v = f > 0
    if v.sum() < 6: return None
    st = 12 * np.log2(f[v]); t = p.xs()[v]; m = float(np.median(st)); u = float(st[t > t[-1] - .12].mean()); return m, u - m, u - float(st[t > t[-1] - .7].min()), float(np.percentile(st, 90) - np.percentile(st, 10)), float(np.percentile(st, 95))

def suku(t, lang): return max(1, len(re.findall(r"[aiueo]" if lang == "id" else r"[aeiouy]+", t.lower())) - (len(re.findall(r"[^aeiouyl]e\b", t.lower())) if lang == "en" else 0))
BURU, TANYA = {"id": 1.0, "en": .5}, {"id": .3, "en": .12}      # berat nilai untuk bacaan yang buru-buru, dan untuk kalimat tanya yang ujungnya naik
BATAS = {"id": (7.4, -2.5), "en": (99, -99)}      # lebih cepat dari ini, atau kalimat tanyanya turun lebih dari ini (semiton): direkam lagi
SANTAI = {"id": 6.5, "en": 4.9}      # suku kata per detik; versi yang lebih buru-buru dari ini dihindari (dipilih versi lain, bukan dipelankan)
PUNCAK = {"id": (6, 8), "en": (7, 10)}      # seberapa jauh nada boleh naik dari nada tengah (rata-rata kalimat, dan yang tertinggi), menurut contoh yang disetujui

class Telinga:
    def __init__(s, lang, folder, eja, threads=4):
        d = folder.rstrip("/") + "/"; g = lambda p: glob.glob(d + p)[0]
        s.r = sherpa_onnx.OfflineRecognizer.from_transducer(g("encoder*.onnx"), g("decoder*.onnx"), g("joiner*.onnx"), g("tokens.txt"), num_threads=threads, model_type="nemo_transducer") if lang == "en" else sherpa_onnx.OfflineRecognizer.from_omnilingual_asr_ctc(g("model*.onnx"), g("tokens.txt"), num_threads=threads)
        s.lang = lang; s.eja = eja                                                    # pendengarnya menulis angka ("$1", "72"), naskahnya kata
        s.pusat = 12 * np.log2({"id": 200, "en": 209}[lang])          # nada tengah suara Wizlet
    def dengar(s, x):
        a = s.r.create_stream(); a.accept_waveform(16000, x); s.r.decode_stream(a); return s.eja(re.sub(r"\$\s?([\d.,]*\d)((?: (?:thousand|million|billion|trillion))?)", r"\1\2 dollars", re.sub(r"\$\s?1\b(?![.,]\d)", " one dollar", a.result.text)))
    def nilai(s, x, sr, kalimat):
        P, n, b, _ = potong(x, sr, kalimat); gagal = dict(skor=-9, utuh=0, terendah=0, dengar="", laju=9, jelas=False)
        if P is None: return gagal
        teks = s.dengar(ke16(x, sr)); utuh = mirip(" ".join(kalimat), teks); gagap = nyasar(" ".join(kalimat), teks); kal, M, naik, lebar, puncak, ujung = [], [], 0, [], [], [0]
        for (a, z), k in zip(P, kalimat):
            y = ke16(np.pad(x[max(0, a - 4) * n:(z + 6) * n], int(sr * .15)), sr); q = nada(y); kal.append(mirip(k, s.dengar(y)) if len(k.split()) > 3 else 1)
            if q:
                M.append(q[0]); lebar.append(q[3]); puncak.append(q[4])
                if k.rstrip('"').endswith("?"): naik += TANYA[s.lang] * min(3, max(-2 if s.lang == "en" else -5, q[1])) + .05 * min(5, q[2]); ujung.append(q[1])
        jeda = d = 0
        for a, z in P:
            for i in range(a, z):
                if not b[i]: d += 1
                else: jeda += d >= 16; d = 0
        skor = utuh * 4 + min(kal) * 1.5 + naik - jeda * .05 - (min(gagap, 5) * .4 if gagap > 1 else 0)
        if M: skor -= max(0, max(M) - min(M) - 4) * .12 + max(0, abs(np.median(M) - s.pusat) - 1) * .6
        # nada yang datar dan bacaan yang buru-buru terdengar seperti mesin
        bunyi = sum(int(b[a:z].sum()) for a, z in P) / 100; laju = suku(" ".join(kalimat), s.lang) / max(.3, bunyi); skor -= max(0, laju - SANTAI[s.lang]) * BURU[s.lang] + (max(0, 7 - np.mean(lebar)) * .08 if lebar else 0)
        if puncak: a, c = PUNCAK[s.lang]; skor -= max(0, np.mean(puncak) - s.pusat - a) * .2 + max(0, max(puncak) - s.pusat - c) * .15      # puncak nada yang tinggi terdengar terlalu semangat
        return dict(skor=round(float(skor), 2), utuh=round(utuh, 3), terendah=round(min(kal), 2), dengar=teks, laju=round(laju, 1), jelas=utuh >= .93 and gagap < 2 and laju <= BATAS[s.lang][0] and min(ujung) >= BATAS[s.lang][1] and min(kal) >= .85 and (not M or max(M) - min(M) < 8 and abs(np.median(M) - s.pusat) < 3.5))
