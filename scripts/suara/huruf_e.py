"""Bunyi huruf di rekaman Indonesia. Yang paling sering salah huruf e: ë seperti "tebak" dan "teman", atau é seperti "tempe" dan "besok". Ejaannya sama, bunyinya beda, dan mesin suaranya kadang tertukar.
Tiap huruf e dicari tempatnya di rekaman dengan pengenal fonem (wav2vec2-lv-60-espeak-cv-ft, Apache 2.0), lalu dilihat bunyi mana yang terdengar."""
import json, re
from pathlib import Path
import numpy as np, torch
from transformers import Wav2Vec2Config, Wav2Vec2ForCTC

# semua e dibaca ë, kecuali yang ditulis é di sini. Kata baru yang memakai é harus ditambahkan
TALING = """koléra héwan agrégat amérika anéh anéhnya antré antréan apoték argéntina asét asimétris bé béa bébannya bébas béda bédanya bénsin bénsinnya berbéda berédar berhémat bersepéda bésok boléh cék céléngan céléngannya célsius cétak daérah dé défénsif
défisit déh démografi dénmark dévaluasi dévisa déwasa diboléhkan dicétak dicorét diléma diperdébatkan ditémpél ditémpéli dividén dompét dompétmu écéran éf éfék éféknya éféktif éh ékonom ékonomi ékonomimu ékonominya ékor ékornya ékspansi ékspor
ékspornya éksportir éksternalitas ékuitas él émbargo émbér émirat én énak éropa és ésnya générasi génératif gésér goréng goréngan goréngnya hébat hotél idé idénya ilégal indéks indéksnya indépéndén indonésia inséntif internét invéstasi
invéstor jé jelék jérman kagét kakék kakéknya kaméra kaptén kartél keléréng kerén keséhatan konsér koréa krédit kué kuénya lébar léwat lokét macét matématika média médici méjanya melébar mémang membédakan membédakannya mencétak menconték
mencorét menémpél menémpélkan menéror mengantré mengécék mengerémnya mentéga mentéganya menyéwakan menyéwanya merdéka meréka merékalah méréknya méwah minimarkét monétér négatif nénék norwégia oké oléh oléng ojék omzét pakétmu pamér panén
panénnya pé pencétak penyéwa péndék pénsiun permén perménnya persén persénnya péta préférén prémi préminya présidén progrésif proyék puskésmas régrésif rékaannya rékening rékor réksa rém rémnya rénténir répot républik resép résési réstoran ritél
sé seénaknya séhat séktor sén séntral séntralnya sepéda sepédanya séwa séwanya skéma soré suksés swédia targét targétnya téater téh téhnya téknologi témpo ténor téori tikét tikétnya triléma vé vénésia zimbabwé
cé ém ér gé jéi kéi té wé éks opék kéné
dicék ékonomis énaknya cétaknya hébatnya hémat bésoknya déposito fasé métodé macétnya séptémber stratégi diékspor mengékspor ponsél ékuador ékuitasnya jénius pédal supermarkét viétnam présidénnya kebébasan"""
# dua-duanya wajar, atau kata asing
BEBAS = """pets online market antitrust abraham adam allocation amnesty amsterdam anchor anchoring and angel antarnegara arthur asset avalanche aversion avoidance banco banget barter baterai beban bebannya behavioral beneficiary benjamin big biodiesel bitcoin blockchain
blue bond bootstrapping bubble buffett burger buyout capital carried ceiling charlie chile chip chipnya circle coaster competence compound compounding cost counterparty crash credit crowding curse default demand diversification
dividend drawdown e easing easy economics ei einstein ember engels enggak eps equilibrium equity esg euro evasion evergrande exit fed fermat fixed flat floating ford fran free friedman friedrich fund gamestop gerbong graham
greenwashing growth hanoi haven hedge henry hollywood hong index inversion invisible john kabel kapitalisme karena karl keynes klub kode koperasi kuznets lehman leverage leveraged london luddite mac malaysia manhattan manifesto
marx maynard medici merkantilisme mesin mesinnya middle milton mister mochtar mohammad monetarisme money moody morgan multiplier munger nabisco nakamoto nasdaq new nikel nikkei nobel nyse oeang of opec opportunity out output oven
overconfidence pascal paul paylater pensiun peta petanya phillips pigu pix ponzi popcorn price private qe quantitative quesnay rate reagan rebalancing remaja resep resort resource restoran riady rider robert rockefeller roe roller
ronald rush safety samuelson satoshi seed settlor short silicon simon sistem smelter smith snow snowball solow sosialisme sovereign soviet spai spell spri stablecoin startup stock stranded subprime superblok supply surplus tax
thailand the trade transfer trap trust trustee ups valley value vanderbilt variabel venture volcker wald warren wealth wiz wizlet yield york
printer pertalite bretton diocletianus fugger income representation steagall"""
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
        s.P = {k: [s.V[x] for x in v.split() if x in s.V] for k, v in BUNYI.items()}; s.E, s.ET = ([s.V[x] for x in v.split() if x in s.V] for v in (E, ET)); s.VOKAL = {i for k in "aiuoe" for i in s.P[k]}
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
    def sejajar(s, x, teks):
        """bunyi yang seharusnya, peluang tiap bunyi per 20 ms, dan letak tiap bunyi di rekaman"""
        o = s.bunyi(teks); x = (x - x.mean()) / np.sqrt(x.var() + 1e-7); L = torch.log_softmax(s.m(torch.from_numpy(x)[None]).logits[0], -1).numpy(); return o, L, s.letak(L, o, s.V["<pad>"])
    def irama(s, x, teks, hasil=None):
        """x: suara 16 kHz. Jeda di dalam kalimat [(sesudah kata, ms, ada koma)], dan panjang ujung tiap kalimat [(kata, ms)] dari vokal terakhir sampai suaranya habis.
        Orang yang membaca biasanya lewat saja di tanda koma; yang berhenti di tiap koma dan menarik "yaaa" terdengar seperti mesin."""
        o, _, J = hasil or s.sejajar(x, teks); pos = [(f[0] * .02, f[-1] * .02 + .02) if len(f := np.where(J == 2 * n + 1)[0]) else None for n in range(len(o))]; kata, i = [], 0
        for m in re.finditer(r"[A-Za-z]+", teks): n = len(s.bunyi(m[0])); kata.append((m[0], i, i + n, teks[m.end():m.end() + 3])); i += n
        e = np.array([np.sqrt((x[i:i + 160] ** 2).mean()) for i in range(0, len(x) - 160, 160)]); b = e > np.sort(e)[-max(1, len(e) // 2):].mean() * .05; jeda, ujung = [], []
        for a, z in zip(kata, kata[1:] + [None]):
            P = [p for p in pos[a[1]:a[2]] if p]; Q = [p for p in pos[z[1]:z[2]] if p] if z else []
            if z is None or re.match(r"""["”’)]*[.?!…]""", a[3]):
                v = [pos[n] for n in range(a[1], a[2]) if pos[n] and s.VOKAL & set(o[n][0])]
                if v:
                    i = t = int(v[-1][0] * 100); sepi = 0
                    while t < len(b) and sepi < 4: sepi = 0 if b[t] else sepi + 1; t += 1
                    ujung.append((a[0], (t - sepi - i) * 10))
            elif P and Q:
                c = m = 0
                for g in b[int(P[-1][0] * 100):int(Q[0][1] * 100) + 1]: c = 0 if g else c + 1; m = max(m, c)
                jeda.append((a[0], m * 10, "," in a[3] or ":" in a[3]))
        return jeda, ujung
    @staticmethod
    def patah(jeda, ujung):
        """denda untuk bacaan yang patah-patah atau diseret, dan apakah iramanya masih wajar"""
        tengah, koma, ekor = ([m for _, m, k in jeda if not k] or [0]), ([m for _, m, k in jeda if k] or [0]), ([m for _, m in ujung] or [0])
        denda = sum(.8 + (m - 120) / 200 for m in tengah if m > 120) + sum((m - 200) / 200 for m in koma if m > 200) + sum((m - 260) / 160 for m in ekor if m > 260)
        return round(float(denda), 2), max(tengah) <= 150 and max(koma) <= 330 and max(ekor) <= 340
    def ukur(s, x, teks, hasil=None):
        o, L, J = hasil or s.sejajar(x, teks)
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
    def salah(s, x, teks, hasil=None):
        """huruf e yang tertukar, dan huruf lain yang jelas terdengar sebagai bunyi lain: "kuaca", "air" cara Inggris"""
        S = []
        for n, o, P, e, q, d, ada in s.ukur(x, teks, hasil):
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
    # ---- bunyi yang ditambah, diganti, atau disengaukan: "suatiap", "bungga", "mencatak", "itung gak". Batasnya dari 200 rekaman orang Indonesia (FLEURS): di sana hampir tidak ada
    WAJAR_KATA = {"indonesia", "korea", "mau", "maunya", "margin", "junk", "pump", "dump", "side", "com", "be", "pe", "ve", "de"}      # "Indonisia", "Koria", "mawu"
    def golongan(s, i):
        b = s.nama[i].replace("ː", "").replace(":", "")
        return next((g for g, v in (("o/u", "o ɔ oʊ u ʊ ɒ"), ("a", "a ɑ aʊ aɪ"), ("i", "i ɪ y"), ("é", "e ɛ eɪ æ"), ("ë", "ə ʌ ɜ ɐ ɚ ɨ ᵻ əl"), ("luncur", "j w")) if b in v.split()), "k")
    def lain(s, L, teks):
        """L: log peluang dari sejajar(). Hasilnya (kata, bunyi yang perlu ditulis lain, apa yang terdengar, seberapa yakin)"""
        P = np.exp(L); g = P.argmax(1); d, t = [], 0; kosong = s.V["<pad>"]; gol = s.golongan; HIDUP = {"o/u", "a", "i", "é", "ë"}
        while t < len(g):
            z = t
            while z + 1 < len(g) and g[z + 1] == g[t]: z += 1
            if g[t] != kosong: d.append((int(g[t]), float(P[t:z + 1, g[t]].max()), t, z))
            t = z + 1
        o = s.bunyi(teks); kata = [w for w in re.findall(r"[a-z]+", teks.lower()) for _ in s.bunyi(w)]; n, m = len(o), len(d); biasa = lambda w: w in BEBAS or w in s.WAJAR_KATA
        def ganti(q, e, j):
            if j in q: return 0
            if e and s.nama[j] in WAJAR.get("e" if e[1] in "éë" else e[1], ()): return .3
            v, w = bool(set(q) & s.VOKAL), gol(j) in HIDUP; return .8 if v and w else 1.5 if v or w else .9
        hapus = [.35 if e and e[1] in ("ë", "h", "k") else .9 for _, e in o]; C = np.zeros((n + 1, m + 1)); C[1:, 0] = np.cumsum(hapus); C[0, 1:] = np.arange(1, m + 1) * .8; A = np.zeros((n + 1, m + 1), int); A[1:, 0] = 1; A[0, 1:] = 2
        for i in range(1, n + 1):
            for j in range(1, m + 1): c = (C[i - 1, j - 1] + ganti(*o[i - 1], d[j - 1][0]), C[i - 1, j] + hapus[i - 1], C[i, j - 1] + (.35 if gol(d[j - 1][0]) == "luncur" else .8)); A[i, j] = k = int(np.argmin(c)); C[i, j] = c[k]
        i, j, S = n, m, []
        while i or j:
            k = A[i, j]; i -= k != 2; j -= k != 1
            if k == 1: continue
            x, p, a, z = d[j]; b = gol(x)
            if k == 0:
                q, e = o[i]
                if not e or x in q or s.nama[x] in WAJAR.get(e[1], ()) or biasa(kata[i]): continue
                mau = float(P[max(0, a - 1):z + 2][:, q].sum(1).max()); h = e[1]
                if h == "ë" and (b == "o/u" and p >= .5 and mau < .25 or b == "a" and p >= .95 and mau < .03) or h == "é" and b in "ai" and p >= .6 and mau < .2 or h in ("a", "i", "u", "o") and b in HIDUP - {"ë"} and p >= .7 and mau < .12 or h[0] not in "éëaiuo" and h not in LONGGAR and b == "k" and p >= .85 and mau < .05: S.append((kata[i], h, f"{h}>{s.nama[x]}", round(p, 2)))
            elif n:
                w = kata[max(i - 1, 0)]; dekat = {gol(y[0]) for y in d[max(0, j - 1):j] + d[j + 1:j + 2]} | {gol(v) for q, _ in o[max(0, i - 2):i + 2] for v in q}; sesudah = s.nama[d[j + 1][0]] if j + 1 < m else ""
                if biasa(w): continue
                if b in HIDUP and p >= .5 and b not in dekat: S.append((w, "ë" if "e" in w else "+", "+" + s.nama[x], round(p, 2)))
                elif s.nama[x] == "ɡ" and p >= .6 and re.search("ng[aiueo]", w): S.append((w, "ng", "+ɡ", round(p, 2)))
                elif (s.nama[x], sesudah) in (("ŋ", "ɡ"), ("m", "b"), ("n", "d")) and p >= .7:
                    lanjut = next((y for y in kata[max(i - 1, 0):] if y != w), "")      # "itu nggak" dan "cuman" itu cara ngomong yang biasa
                    if lanjut not in ("gak", "nggak") and w != "cuma": S.append((w, "+", "+" + s.nama[x], round(p, 2)))
        return S[::-1]
    # ---- suku kata yang terucap dua kali: "kal-kalau", "pre-presiden", "satatu". Orang yang membaca keras hampir tidak pernah begitu
    def kelas(s, i):
        g = s.golongan(i); b = s.nama[i].replace("ː", "").replace("ʲ", "").replace("ʰ", "")
        return "V" + ("a" if g in "aë" else g) if g not in ("k", "luncur") else {"ɡ": "g", "ɾ": "r", "ɹ": "r", "ɭ": "l", "tʃ": "c", "dʒ": "j", "ɟ": "j", "v": "w", "f": "p"}.get(b, b)
    def dobel(s, L, o, kata):
        """L: log peluang; o: [(bunyi yang diterima, (kata, huruf) atau None)]; kata: katanya untuk tiap bunyi. Hasilnya [(kata, "dobel", yang terdengar, seberapa yakin)]"""
        P = np.exp(L); g = P.argmax(1); d, t = [], 0; kosong = s.V["<pad>"]
        while t < len(g):
            z = t
            while z + 1 < len(g) and g[z + 1] == g[t]: z += 1
            if g[t] != kosong and P[t:z + 1, g[t]].max() >= .3: d.append((int(g[t]), float(P[t:z + 1, g[t]].max()), t, z))
            t = z + 1
        n, m = len(o), len(d); c = [s.kelas(x[0]) for x in d]; hidup = [set(q) & s.VOKAL != set() for q, _ in o]
        if not n or not m: return []
        def ganti(i, j):
            q, e = o[i]
            if d[j][0] in q: return 0
            if e and s.nama[d[j][0]] in WAJAR.get("e" if e[1] in "éë" else e[1], ()): return .3
            w = c[j][0] == "V"; return .8 if hidup[i] and w else 1.5 if hidup[i] or w else .9
        hapus = [.35 if e and e[1] in ("ë", "h", "k") else .9 for _, e in o]; C = np.zeros((n + 1, m + 1)); C[1:, 0] = np.cumsum(hapus); C[0, 1:] = np.arange(1, m + 1) * .8; A = np.zeros((n + 1, m + 1), int); A[1:, 0] = 1; A[0, 1:] = 2
        for i in range(1, n + 1):
            for j in range(1, m + 1): h = (C[i - 1, j - 1] + ganti(i - 1, j - 1), C[i - 1, j] + hapus[i - 1], C[i, j - 1] + (.35 if c[j - 1] in "jw" else .8)); A[i, j] = k = int(np.argmin(h)); C[i, j] = h[k]
        i, j, pas = n, m, [0] * m      # pasangannya di naskah; negatif: bunyi tambahan
        while i or j:
            k = A[i, j]; i -= k != 2; j -= k != 1
            if k != 1: pas[j] = i if k == 0 else -1 - max(i - 1, 0)
        S, sudah = [], set(); nama = lambda a, z: "".join(s.nama[x[0]] for x in d[a:z]); yakin = lambda a, z: round(min(x[1] for x in d[a:z]), 2); campur = lambda x: any(y[0] == "V" for y in x) and any(y[0] != "V" and y not in "jw" for y in x)
        for k in (6, 5, 4, 3, 2):
            for a in range(m - 2 * k + 1):
                if c[a:a + k] == c[a + k:a + 2 * k] and campur(c[a:a + k]) and not sudah & set(range(a, a + 2 * k)) and sum(x < 0 for x in pas[a:a + 2 * k]) >= k - (k > 2):
                    sudah |= set(range(a, a + 2 * k)); S.append((d[a][2], kata[next((x for x in pas[a + k:a + 2 * k] if x >= 0), max(0, -1 - pas[a]))], "dobel", nama(a, a + 2 * k), yakin(a, a + 2 * k)))
        j = 0
        while j < m:
            z = j
            while z < m and pas[z] < 0: z += 1
            if z - j >= 2 and not sudah & set(range(j, z)) and campur(c[j:z]): S.append((d[j][2], kata[min(n - 1, -1 - pas[j])], "dobel", nama(max(0, j - 2), j) + "[" + nama(j, z) + "]" + nama(z, z + 2), yakin(j, z)))
            j = max(z, j + 1)
        for a in range(m - 1):      # "k-kalau": bunyi mati yang sama, terpisah lebih dari 0,1 detik
            if c[a] == c[a + 1] and c[a][0] != "V" and c[a] not in "jw" and (pas[a] < 0) != (pas[a + 1] < 0) and not sudah & {a, a + 1} and d[a + 1][2] - d[a][3] > 5: S.append((d[a][2], kata[max(pas[a], pas[a + 1])], "dobel", nama(a, a + 1) + "-" + nama(a + 1, a + 3), yakin(a, a + 2)))
        return [x[1:] for x in sorted(S)]
    def bersih(s, L, teks):
        """semua bunyi yang salah, tambahan, atau dobel di satu rekaman Indonesia"""
        kata = [w for w in re.findall(r"[a-z]+", teks.lower()) for _ in s.bunyi(w)]; return s.lain(L, teks) + s.dobel(L, s.bunyi(teks), kata)
