"""Bunyi huruf di rekaman Indonesia. Yang paling sering salah huruf e: ë seperti "tebak" dan "teman", atau é seperti "tempe" dan "besok". Ejaannya sama, bunyinya beda, dan mesin suaranya kadang tertukar.
Tiap huruf e dicari tempatnya di rekaman dengan pengenal fonem (wav2vec2-lv-60-espeak-cv-ft, Apache 2.0), lalu dilihat bunyi mana yang terdengar."""
import json, re
from pathlib import Path
import numpy as np, torch
from transformers import Wav2Vec2Config, Wav2Vec2ForCTC

# semua e dibaca ë, kecuali yang ditulis é di sini. Kata baru yang memakai é harus ditambahkan
TALING = """agrégat amérika anéh anéhnya antré antréan apoték argéntina asét asimétris bé béa bébannya bébas béda bédanya bénsin bénsinnya berbéda berédar berhémat bersepéda bésok boléh cék céléngan céléngannya célsius cétak daérah dé défénsif
défisit déh démografi dénmark dévaluasi dévisa déwasa diboléhkan dicétak dicorét diléma diperdébatkan ditémpél ditémpéli dividén dompét écéran éf éfék éféknya éféktif éh ékonom ékonomi ékonomimu ékonominya ékor ékornya ékspansi ékspor
ékspornya éksportir éksternalitas ékuitas él émbargo émbér émirat én énak éropa és ésnya générasi génératif gésér goréng goréngan goréngnya hébat hotél idé idénya ilégal indéks indéksnya indépéndén indonésia inséntif internét invéstasi
invéstor jé jelék jérman kagét kakék kakéknya kaméra kaptén kartél keléréng kerén keséhatan konsér koréa krédit kué kuénya lébar léwat lokét macét matématika média médici méjanya melébar mémang membédakan membédakannya mencétak menconték
mencorét menémpél menémpélkan menéror mengantré mengécék mengerémnya mentéga mentéganya menyéwakan menyéwanya merdéka meréka merékalah méréknya méwah minimarkét monétér négatif nénék norwégia oké oléh oléng ojék omzét pakétmu pamér panén
panénnya pé pencétak penyéwa péndék pénsiun permén perménnya persén persénnya péta préférén prémi préminya présidén progrésif proyék puskésmas régrésif rékaannya rékening rékor réksa rém rémnya rénténir répot républik resép résési réstoran ritél
sé seénaknya séhat séktor sén séntral séntralnya sepéda sepédanya séwa séwanya skéma soré suksés swédia targét targétnya téater téh téhnya téknologi témpo ténor téori tikét tikétnya triléma vé vénésia zimbabwé
cé ém ér gé jéi kéi té wé éks opék kéné"""
# dua-duanya wajar, atau kata asing
BEBAS = """abraham adam allocation amnesty amsterdam anchor anchoring and angel antarnegara arthur asset avalanche aversion avoidance banco banget barter baterai beban bebannya behavioral beneficiary benjamin big biodiesel bitcoin blockchain
blue bond bootstrapping bubble buffett burger buyout capital carried ceiling charlie chile chip chipnya circle coaster competence compound compounding cost counterparty crash credit crowding curse default demand diversification
dividend drawdown e easing easy economics ei einstein ember engels enggak eps equilibrium equity esg euro evasion evergrande exit fed fermat fixed flat floating ford fran free friedman friedrich fund gamestop gerbong graham
greenwashing growth hanoi haven hedge henry hollywood hong index inversion invisible john kabel kapitalisme karena karl keynes klub kode koperasi kuznets lehman leverage leveraged london luddite mac malaysia manhattan manifesto
marx maynard medici merkantilisme mesin mesinnya middle milton mister mochtar mohammad monetarisme money moody morgan multiplier munger nabisco nakamoto nasdaq new nikel nikkei nobel nyse oeang of opec opportunity out output oven
overconfidence pascal paul paylater pensiun peta petanya phillips pigu pix ponzi popcorn price private qe quantitative quesnay rate reagan rebalancing remaja resep resort resource restoran riady rider robert rockefeller roe roller
ronald rush safety samuelson satoshi seed settlor short silicon simon sistem smelter smith snow snowball solow sosialisme sovereign soviet spai spell spri stablecoin startup stock stranded subprime superblok supply surplus tax
thailand the trade transfer trap trust trustee ups valley value vanderbilt variabel venture volcker wald warren wealth wiz wizlet yield york"""
TAL = {w.replace("é", "e"): w for w in TALING.split()}; BEBAS = set(BEBAS.split())
E, ET = "ə ʌ ɜ ɜː ɐ əl ɚ ɨ ᵻ", "e ɛ eɪ eː ɛː æ e: ɛɪ"      # bunyi ë dan bunyi é
BUNYI = {"a": "a aː ɑ ɑː ɐ ʌ æ", "i": "i ɪ iː", "u": "u ʊ uː", "o": "o ɔ oʊ oː ɔː ɑ", "ai": "aɪ a ai eɪ", "au": "aʊ a au", "oi": "ɔɪ o", "b": "b p", "c": "tʃ tɕ t", "d": "d t ɾ", "f": "f", "g": "ɡ k", "h": "h x", "j": "dʒ dʑ tʃ",
         "k": "k ʔ q ɡ", "l": "l ɫ ɾ", "m": "m n", "n": "n m ŋ ɲ", "p": "p b", "q": "k", "r": "r ɹ ɾ", "s": "s z ʃ", "t": "t d ɾ", "v": "v f", "w": "w v", "x": "s", "y": "j", "z": "z s dʒ", "ng": "ŋ n ŋɡ", "ny": "ɲ n j", "sy": "ʃ s", "kh": "x k h", "e": f"{E} {ET}"}

# bunyi lain yang wajar diucapkan orang, atau sering salah didengar pengenalnya: "kalo", "cabe", "yok", h dan k yang hampir hilang
LONGGAR = ("h", "k")
WAJAR = {k: v.split() for k, v in {"a": "aɪ aʊ ɔ ə", "c": "ts", "i": "j e ɪ", "u": "w o oː ɔ aʊ", "o": "u ʊ oɪ", "au": "o ɔ oː ɑ ʊ", "ai": "e ɛ", "ng": "m ɲ n", "d": "l", "s": "ɕ", "j": "j", "y": "i"}.items()}

class HurufE:
    def __init__(s, folder):
        d = Path(folder); s.V = json.loads((d / "vocab.json").read_text()); s.nama = {i: k for k, i in s.V.items()}; s.m = Wav2Vec2ForCTC(Wav2Vec2Config.from_pretrained(d))
        s.m.load_state_dict(torch.load(d / "pytorch_model.bin", map_location="cpu", weights_only=True), strict=False); s.m.eval()
        s.P = {k: [s.V[x] for x in v.split() if x in s.V] for k, v in BUNYI.items()}; s.E, s.ET = ([s.V[x] for x in v.split() if x in s.V] for v in (E, ET))
    def bunyi(s, teks):
        o = []
        for w in re.findall(r"[a-z]+", teks.lower()):
            tal, i = TAL.get(w, w), 0
            while i < len(w):
                x = next((w[i:i + n] for n in (2, 1) if w[i:i + n] in s.P and (n == 1 or not (w[i:i + 2] in ("ai", "au", "oi") and w[i + 2:] not in ("", "nya", "lah", "kan", "mu")))), None)
                if x: o.append((s.P[x], None if w in BEBAS else (w, ("é" if tal[i] == "é" else "ë") if x == "e" else x)))
                i += len(x or "_")
        return o
    @staticmethod
    def letak(L, o, kosong, lewat=-6.):
        """penyelarasan CTC: tiap bunyi dapat potongan waktunya sendiri, dan boleh dilewati dengan denda"""
        T, M = len(L), 2 * len(o) + 1; em = np.empty((T, M)); em[:, 0::2] = L[:, kosong][:, None]; em[:, 1::2] = np.stack([L[:, q].max(1) for q, _ in o], 1); em = np.maximum(em, -12)
        D, asal = np.full(M, -1e9), np.zeros((T, M), int)
        for n in range(min(3, len(o))): D[2 * n:2 * n + 2] = n * lewat
        D += em[0]
        for t in range(1, T):
            c, a = [D], [np.arange(M)]
            for ke, n, harga in ((slice(1, None), 1, 0), (slice(3, None, 2), 2, 0), (slice(3, None, 2), 3, lewat), (slice(5, None, 2), 4, lewat)):
                v = np.full(M, -1e9); i = np.arange(M)[ke]; v[i] = D[i - n] + harga; c.append(v); a.append(np.arange(M) - n)
            c = np.stack(c); k = c.argmax(0); asal[t] = np.stack(a)[k, np.arange(M)]; D = c[k, np.arange(M)] + em[t]
        J = np.empty(T, int); J[-1] = int(np.argmax(D[-4:])) + M - 4
        for t in range(T - 1, 0, -1): J[t - 1] = asal[t][J[t]]
        return J
    @torch.inference_mode()
    def ukur(s, x, teks):
        o = s.bunyi(teks); x = (x - x.mean()) / np.sqrt(x.var() + 1e-7); L = torch.log_softmax(s.m(torch.from_numpy(x)[None]).logits[0], -1).numpy(); J = s.letak(L, o, s.V["<pad>"])
        for n, (P, e) in enumerate(o):
            if not e: continue
            f = np.where(J == 2 * n + 1)[0]
            if len(f): a, z = max(0, f[0] - 1), f[-1] + 2
            else: l, r = np.where(J < 2 * n + 1)[0], np.where(J > 2 * n + 1)[0]; a, z = (l[-1] if len(l) else 0), (r[0] + 1 if len(r) else len(L))
            yield n, o, P, e, np.exp(L[a:z]), round((a + z) / 2 * .02, 2), len(f) > 0
    e_nya = lambda s, e, q, d: (*e, round(float(q[:, s.E].sum(1).max()), 2), round(float(q[:, s.ET].sum(1).max()), 2), d)
    def dengar(s, x, teks):
        """x: suara 16 kHz. Tiap huruf e: (kata, seharusnya, seberapa terdengar ë, seberapa terdengar é, detik)"""
        return [s.e_nya(e, q, d) for _, _, _, e, q, d, _ in s.ukur(x, teks) if e[1] in "éë"]
    def salah(s, x, teks):
        """huruf e yang tertukar, dan huruf lain yang jelas terdengar sebagai bunyi lain: "kuaca", "air" cara Inggris"""
        S = []
        for n, o, P, e, q, d, ada in s.ukur(x, teks):
            if e[1] in "éë":
                h = s.e_nya(e, q, d); mau, lain = (h[2], h[3]) if e[1] == "ë" else (h[3], h[2])
                if lain > .3 and lain > 1.5 * mau: S.append(h)
            elif ada and e[1] not in LONGGAR:
                mau = float(q[:, P].sum(1).max()); r = q[1:-1].copy() if len(q) > 2 else q.copy(); r[:, P] = 0; r[:, :4] = 0
                for t in (n - 1, n + 1):      # bunyi tetangganya bukan kesalahan
                    if 0 <= t < len(o): r[:, o[t][0]] = 0
                j = int(r.max(0).argmax()); lain = float(r[:, j].max())
                if mau < .12 and lain > .6 and s.nama[j] not in WAJAR.get(e[1], ()): S.append((*e, round(mau, 2), round(lain, 2), d, s.nama[j]))
        return S
