"""Rekam suara Wizlet bahasa Inggris: setiap teks Inggris di daftar.mjs jadi voice/en/<kunci>.mp3, dengan catatannya di voice/daftar.json.

Suaranya dibuat dengan AI, memakai Kokoro-82M (hexgrad, lisensi Apache 2.0) dengan suara bawaannya "af_heart", tanpa internet. Teks yang sama selalu menghasilkan bacaan yang sama.
Tiap kalimat dibaca 3 sampai 16 kali dengan gaya yang sedikit berbeda, diberi setelan yang dipilih di meja suara (SETELAN), lalu dipakai yang ujung nadanya paling pas:
kalimat biasa turun, kalimat tanya naik (hampir semuanya naik lebih jelas dan semangat, lihat semangat()), tidak serak, naik turun nadanya hidup, dan semua katanya terdengar oleh nilai.py. Klip jadinya didengarkan sekali lagi.
Yang direkam cuma yang baru atau berubah. Suara Indonesia dibuat dengan rekam.py.

Persiapan (di luar repo ini; butuh ffmpeg):
  python3.12 -m venv venv && venv/bin/pip install onnxruntime phonemizer-fork espeakng-loader praat-parselmouth scipy soundfile sherpa-onnx
  unduh model.onnx, tokenizer.json, dan voices/af_heart.bin dari huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX ke satu folder
  unduh parakeet-tdt (transducer, bahasa Inggris) dari rilis "asr-models" di github.com/k2-fsa/sherpa-onnx
Pakai:
  venv/bin/python scripts/suara/inggris.py <folder Kokoro> <pendengar en> [--ke folder] [kunci ...]
"""
import argparse, json, os, re, subprocess, sys
from pathlib import Path
import numpy as np, parselmouth
from parselmouth.praat import call
from scipy.ndimage import maximum_filter1d
from scipy.signal import lfilter

ROOT = Path(__file__).resolve().parents[2]; SUARA = Path(__file__).resolve().parent; sys.path.insert(0, str(SUARA))
from olah import potong, rapih
from rekam import lafal, potong_kalimat
from samakan import SR, baca, ke, simpan

# ---- setelan yang dipilih di meja suara: nada lebih tinggi (Hz), ayunan nada lebih lebar (semiton), suara jauh lebih jernih (dB di 3 kHz), kenyaringan
NADA, AYUN, JERNIH, NYARING = 234, 4.5, 9., .1
# (geseran gaya, kecepatan) untuk tiap percobaan; berhenti begitu ada yang bagus
COBA = [(0, .9), (35, .9), (80, .9), (20, .9), (120, .9), (55, .9), (8, .9), (0, .94), (160, .9), (35, .94), (14, .92), (45, .92), (100, .92), (28, .88), (68, .88), (140, .88)]

# ---- teks -> bunyi
# espeak -> lambang bunyi Kokoro
LAMBANG = (("ʔn̩", "tn"), ("ʔn", "tn"), ("ʔ", "t"), ("aɪ", "I"), ("aʊ", "W"), ("dʒ", "ʤ"), ("eɪ", "A"), ("tʃ", "ʧ"), ("ɔɪ", "Y"), ("oɪ", "Y"), ("oʊ", "O"), ("əl", "ᵊl"), ("ɜːɹ", "ɜɹ"), ("ɜː", "ɜɹ"), ("ɚ", "əɹ"), ("r", "ɹ"), ("x", "k"), ("ç", "k"), ("ɐ", "ə"), ("ɾ", "T"), ("e", "A"), ("o", "ɔ"), ("ː", ""), ("ᵻ", "ɪ"), ("ɹɹ", "ɹ"), ("ɹˈɹ", "ˈɹ"))
# nama dan kata yang salah dibaca espeak, sudah dicocokkan dengan kamus Amerika
NAMA = (
        ("mˈɑʧtəɹ ɹˈIədi", "mˈɑktɑɹ ɹiˈɑdi"), ("mænhˈætn", "mænhˈætᵊn"), ("mˈæʧ ðˌɛm", "mˈæʧ ðˈɛm"), ("mˌæʧ ðˌɛm", "mˈæʧ ðˈɛm"), ("hˈAɛk", "hˈIɛk"), ("mˈɛdɪsˌI", "mˈɛdəʧi"), ("fˈʌɡəɹz", "fˈʊɡəɹz"), ("kˈinzɪz", "kˈAnzɪz"),
        ("kˈinz", "kˈAnz"), ("ˈɛnʤᵊlz", "ˈɛŋɡᵊlz"), ("fˈɜɹmæt", "fɛɹmˈɑ"), ("fɹˈænswə", "fɹɑnswˈɑ"), ("kˈAnA", "kAnˈA"), ("fɹˈidɹɪʧ", "fɹˈidɹɪk"), ("ɡɑɹjˈudə", "ɡəɹˈudə"), ("hˈæTə", "hˈɑTə"),
        ("mjˈuəmˌælæt", "muˈɑməlˌɑt"), ("mjˈʊɹəbˌæhə", "mˌuɹəbˈɑhə"), ("mˈʌnʤəɹ", "mˈʌŋɡəɹ"), ("næbˈɪskO", "nəbˈɪskO"), ("pˈɜɹTəmˌɪnə", "pˌɜɹTəmˈinə"), ("pˈɪɡu", "pɪɡˈu"), ("sˈæmjulsən", "sˈæmjuəlsən"), ("sˈɑlO", "sˈOlO"),
        ("sˈukʌk", "sukˈuk"), ("sˈɜɹəbˌAə", "sˌʊɹəbˈIə"), ("vˈɑlkəɹ", "vˈOlkəɹ"), ("ədˈæɹO", "ədˈɑɹO"), ("bˈændə", "bˈɑndə"), ("bˌIOdˈizᵊl", "bˈIOdˌizᵊl"), ("kˌɑntɹəɹˈIən", "kəntɹˈɛɹiən"), ("kˈɑvɪd", "kˈOvˌɪd"),
        ("sætˈOʃi", "sətˈOʃi"), ("nˈɪkA", "nˈikA"), ("sɹˌi ", "ʃɹˌi "), ("ˈɛtf", "ˌitˌiˈɛf"), ("vˈæt.", "vˌiˌAtˈi."), ("ə pˈi bˈi ˈɛn", "ˈA pˈi bˈi ˈɛn"), ("jˈusɪz", "jˈuzɪz"))
# kata yang bunyinya tergantung arti: (potongan kalimatnya, bunyi yang salah, bunyi yang benar)
ARTI = (
        ("stalls close", "klˈOs", "klˈOz"), ("Estimate the value", "ˈɛstɪmət", "ˈɛstəmˌAt"), ("live on loans", "lˈIv", "lˈɪv"), ("grandchildren live", "lˈIv", "lˈɪv"),
        ("country lives off", "lˈIvz", "lˈɪvz"), ("Record the profit", "ɹˈɛkəɹd", "ɹɪkˈɔɹd"), ("So use several", "jˈus", "jˈuz"), ("does it use", "jˈus", "jˈuz"),
        ("Use these three", "jˈus", "jˈuz"), ("debt used to buy", "jˈust tə", "jˈuzd tə"), ("is used to price", "jˈust tə", "jˈuzd tə"), ("Company A is", "kˈʌmpəni ə ɪz", "kˈʌmpəni ˈA ɪz"),
        ("percent in A and", "ɪn ə ænd", "ɪn ˈA ænd"))
class Mulut:
    def __init__(s, folder):
        import espeakng_loader, onnxruntime
        from phonemizer.backend import EspeakBackend
        from phonemizer.backend.espeak.wrapper import EspeakWrapper
        EspeakWrapper.set_library(espeakng_loader.get_library_path()); EspeakWrapper.set_data_path(espeakng_loader.get_data_path()); d = Path(folder)
        s.e = EspeakBackend("en-us", preserve_punctuation=True, with_stress=True); s.v = json.loads((d / "tokenizer.json").read_text())["model"]["vocab"]
        o = onnxruntime.SessionOptions(); o.intra_op_num_threads = len(os.sched_getaffinity(0)); s.m = onnxruntime.InferenceSession(str(d / "model.onnx"), o); s.gaya = np.fromfile(d / "af_heart.bin", dtype="f4").reshape(-1, 1, 256)
    def fonem(s, t):
        p = s.e.phonemize([t])[0].strip()
        for a, b in LAMBANG: p = p.replace(a, b)
        p = re.sub(r"ɹˈupˈIəɹ?", "ɹupˈiə", p).replace("ðAəɹ", "ðɛɹ"); p = re.sub(r"jˈuzd (tʊ|tə|tu)", "jˈust tə", p)
        for a, b in NAMA: p = p.replace(a, b)
        for k, a, b in ARTI:
            if k in t: p = p.replace(a, b)
        return p
    def baca(s, t, g, c, ids=None):
        """Satu bacaan dengan geseran gaya g dan kecepatan c"""
        ids = ids or [s.v[x] for x in s.fonem(t) if x in s.v]; return s.m.run(None, {"input_ids": [[0, *ids, 0]], "style": s.gaya[min(len(ids) + g, 509)], "speed": np.array([c], "f4")})[0].squeeze()
    def kalimat(s, t):
        """Semua percobaan untuk satu kalimat, sampai ada yang cukup bagus"""
        ids = [s.v[c] for c in s.fonem(t) if c in s.v]; tanya = akhir(t) == "?"; puncak = -99
        for n, (g, c) in enumerate(COBA):
            y = s.baca(t, g, c, ids); yield y
            puncak = max(puncak, mentah(y, 24000, tanya)[0])
            if n >= 2 and puncak > .55: return

# ---- menilai satu kalimat
akhir = lambda t: t.rstrip("\"' ")[-1:]
def mentah(y, sr, tanya):
    """(nilai, serak, ayunan nada) dari bacaan asli mesinnya"""
    y = np.asarray(y, float); P = parselmouth.Sound(y, sr).to_pitch_ac(time_step=.01, pitch_floor=65, pitch_ceiling=500); f = P.selected_array["frequency"]; i = np.where(f > 0)[0]
    if len(i) < 15 or (f > 115).sum() < 12: return -9, 1, 0
    m = np.median(f[f > 115]); h = int(sr * .01); e = np.array([np.sqrt((y[max(0, int(c * sr) - h):int(c * sr) + h] ** 2).mean()) for c in P.xs()]); keras = e > .1 * np.percentile(e, 90)
    serak = float(((f > 0) & (f < 115) & keras).mean()); u = 12 * np.log2(f[f > 115] / m); u = u[abs(u) < 11]; u1 = float(np.median(u[-7:])); ayun = float(np.percentile(u, 95) - np.percentile(u, 5)); bisik = float(((f == 0) & keras)[i[-1]:].sum() * .01)
    return (min(0, u1 - 2.5) if tanya else min(0, -2 - u1)) * .3 - serak * 60 - bisik * 1.5 + min(ayun, 9) * .15, serak, ayun
def ujung(z):
    """Tinggi nada di ujung kalimat dibanding nada tengahnya (semiton), diukur di dua panjang"""
    f = parselmouth.Sound(z, SR).to_pitch_ac(time_step=.01, pitch_floor=65, pitch_ceiling=600).selected_array["frequency"]; g = f[f > 115]
    if len(g) < 12: return 0., 0.
    u = 12 * np.log2(g / np.median(g)); return float(np.median(u[-7:])), float(np.median(u[-14:]))

# ---- setelannya
def lagu(y, t):
    """Nada dan ayunannya digeser ke setelan; ujung kalimat biasa diturunkan dan ujung kalimat tanya dinaikkan kalau belum"""
    y = np.asarray(y, float); P, n, _, _ = potong(y, SR, [t]); s = parselmouth.Sound(y, SR); M = call(s, "To Manipulation", .01, 110, 480); T = call(M, "Extract pitch tier"); N = call(T, "Get number of points")
    if N < 15: return y
    x = np.array([call(T, "Get time from index", i + 1) for i in range(N)]); f = np.array([call(T, "Get value at index", i + 1) for i in range(N)]); m = np.median(f); u = 12 * np.log2(f / m)
    dekat = np.array([np.median(u[max(0, i - 6):i + 7]) for i in range(N)]); ok = (abs(u - dekat) < 5) & (abs(u) < 13); x, u = x[ok], u[ok]      # lompatan satu oktaf = salah ukur
    w = u * float(np.clip((AYUN / max(.6, np.std(u))) ** .85, .75, 2.4)); a, z = (P[0][0] * n / SR, P[0][1] * n / SR) if P else (0, 0); i = np.where((x >= a - .05) & (x <= z + .12))[0]
    v = parselmouth.Sound(y, SR).to_pitch_ac(time_step=.01, pitch_floor=110, pitch_ceiling=500); ada = ((v.selected_array["frequency"] > 0) & (v.xs() >= a) & (v.xs() <= z)).sum() >= 15
    if P and ada and len(i) >= 12:
        kini = float(np.median(w[i[-6:]])); tanya = akhir(t) == "?"
        if not (kini >= 1.5 if tanya else kini <= -2.5):
            L = .34 if tanya else .38; c = np.clip((x - (x[i[-1]] - L)) / (L * .8), 0, 1); w = w + np.clip((2.5 if tanya else -3.5) - kini, -6, 7) * (c * c * (3 - 2 * c)) * ((x > a - .05) & (x <= z + .12))
    w = np.where(w > 7.5, 7.5 + (w - 7.5) * .35, np.where(w < -7, -7 + (w + 7) * .35, w)); R = call("Create PitchTier", "r", 0, s.duration)
    for p, q in zip(x, w): call(R, "Add point", float(p), float(NADA * (m / NADA) ** .25 * 2 ** (q / 12)))
    call([M, R], "Replace pitch tier"); return call(M, "Get resynthesis (overlap-add)").values[0][:len(y)]
def jernih(y):
    """Konsonan (c, k, t, s) dibuat lebih jelas: pita 3 kHz dinaikkan, dan sedikit di atas 6 kHz"""
    def puncak(f, Q, g): A = 10 ** (g / 40); w = 2 * np.pi * f / SR; a = np.sin(w) / (2 * Q); c = np.cos(w); return np.array([1 + a * A, -2 * c, 1 - a * A]) / (1 + a / A), np.array([1, -2 * c / (1 + a / A), (1 - a / A) / (1 + a / A)])
    def rak(f, g): A = 10 ** (g / 40); w = 2 * np.pi * f / SR; c = np.cos(w); q = np.sqrt(A) * np.sin(w) * np.sqrt(2); d = (A + 1) - (A - 1) * c + q; return np.array([A * ((A + 1) + (A - 1) * c + q), -2 * A * ((A - 1) + (A + 1) * c), A * ((A + 1) + (A - 1) * c - q)]) / d, np.array([1, 2 * ((A - 1) - (A + 1) * c) / d, ((A + 1) - (A - 1) * c - q) / d])
    return lfilter(*rak(6000, JERNIH * .35), lfilter(*puncak(3000, .7, JERNIH), np.asarray(y, float)))
def rapat(y): i = np.where(abs(y) > .01)[0]; return y[max(0, i[0] - int(.03 * SR)):i[-1] + int(.08 * SR)]
def setel(y, t):
    x = np.concatenate([np.zeros(int(.1 * SR)), y * .1 / np.sqrt((y ** 2).mean()), np.zeros(int(.4 * SR))]).astype("f4"); z, _ = rapih(x, SR, [t], napas=.25, antara=(.5, .7), kamar=False); return rapat(np.asarray(lagu(x if z is None else z, t), float))
def nyaring(y):
    """Kenyaringan di speaker HP: tenaga di atas 300 Hz, di bagian yang berbunyi"""
    F = 1 << int(np.ceil(np.log2(len(y)))); f = np.fft.rfftfreq(F, 1 / SR); z = np.fft.irfft(np.fft.rfft(y, F) * np.clip((f - 200) / 200, 0, 1) * (f < 12000), F)[:len(y)]
    e = np.array([np.sqrt((z[i:i + 441] ** 2).mean()) for i in range(0, len(z) - 441, 441)]); return float(np.sqrt((np.sort(e)[-max(1, len(e) // 2):] ** 2).mean()))
def tahan(y, batas=.84):
    """Puncak yang terlalu keras diturunkan pelan-pelan (0,1 detik); penahan yang lebih cepat membuat vokal terdengar pecah"""
    a = np.abs(y)
    if a.max() <= batas: return y
    n = int(SR * .1) | 1; g = np.minimum(1, batas / np.maximum(maximum_filter1d(a, 2 * n + 1), 1e-9)); w = np.hanning(n + 2)[1:-1]; return y * np.convolve(np.pad(g, n // 2, "edge"), w / w.sum(), "valid")

# ---- kalimat tanya bernada semangat: cepat, kata terakhirnya turun sebentar lalu naik jelas sampai ujung
PEMBUKA = r"^(?:(?:so|and|but|then|now|hey|well|hmm|oh|wow|first|also)\b[, ]*)+"
VOKAL = set("ɑɐaæɛeəɚɜiIɪoOɔʊuUʌAWYᵊ")
SEMANGAT = dict(gaya=[(35, .97), (60, .97), (0, .97), (20, .97), (80, .97), (110, .97), (35, .92), (8, .92)], lembah=-2.5, puncak=7.5, lebar=5., awal=1.5, miring=1., lengkung=1.1, panjang=.26, tahan=1.12, naik=.6)
def semangat(t):
    """Semua kalimat tanya, kecuali tiga yang tetap memakai lagu biasa: pilihan "A atau B" (termasuk "True or false?"), yang dibuka "where", dan soal isian"""
    s = t.strip("\"“”' ").lower()
    if not s.endswith("?") or "_" in s: return False
    b = [re.sub(PEMBUKA, "", x) for x in re.split(r"[,:;]\s+", s)]
    return not any(x.startswith("where ") for x in b) and (b[0].startswith("why ") or not re.search(r"\bor\b", s))
def inti(y, a, z, n):
    """Waktu pusat suku kata ke-n dari belakang, di antara a dan z: puncak tenaga suara di pita vokal"""
    F = np.fft.rfft(y); f = np.fft.rfftfreq(len(y), 1 / SR); v = np.fft.irfft(F * ((f > 250) & (f < 2800)), len(y)); h = SR // 200; e = np.array([np.sqrt((v[max(0, i - 2 * h):i + 2 * h] ** 2).mean()) for i in range(0, len(v), h)])
    w = np.hanning(15); e = np.convolve(e, w / w.sum(), "same"); t = np.arange(len(e)) * h / SR; Q = []
    for i in (i for i in range(1, len(e) - 1) if e[i] >= e[i - 1] and e[i] > e[i + 1] and a <= t[i] <= z and e[i] > .12 * e.max()):
        if Q and e[Q[-1]:i + 1].min() > .78 * min(e[Q[-1]], e[i]): Q[-1] = i if e[i] > e[Q[-1]] else Q[-1]      # dua puncak tanpa lembah yang jelas = satu suku kata
        else: Q.append(i)
    return float(t[Q[-min(n, len(Q))]]) if Q else z - .25
def naikkan(y, t, fonem, G=SEMANGAT):
    """Nada kalimat tanya digambar: ayunannya dilebarkan, turun di suku kata terakhir yang ditekan, lalu naik mulus sampai ujung, yang ditahan sedikit"""
    x = np.concatenate([np.zeros(int(.1 * SR)), y * .1 / np.sqrt((y ** 2).mean()), np.zeros(int(.4 * SR))]).astype("f4"); b, _ = rapih(x, SR, [t], napas=.25, antara=(.5, .7), kamar=False); y = np.asarray(x if b is None else b, float)
    P, n, _, _ = potong(y, SR, [t]); s = parselmouth.Sound(y, SR); M = call(s, "To Manipulation", .01, 110, 480); T = call(M, "Extract pitch tier"); N = call(T, "Get number of points")
    if not P or N < 15: return None
    x = np.array([call(T, "Get time from index", i + 1) for i in range(N)]); f = np.array([call(T, "Get value at index", i + 1) for i in range(N)]); a, z = P[0][0] * n / SR, P[0][1] * n / SR; d = (x >= a - .05) & (x <= z + .12)
    if d.sum() < 12: return None
    u = 12 * np.log2(f / np.median(f[d])); dekat = np.array([np.median(u[max(0, i - 6):i + 7]) for i in range(N)]); ok = (abs(u - dekat) < 5) & (abs(u) < 13) & d; x, u = x[ok], u[ok]; tekan = fonem[fonem.rfind("ˈ") + 1:]; k = inti(y, a, z, max(1, sum(c in VOKAL for c in tekan))); ujung = x[-1]
    w = u * float(np.clip((G["lebar"] / max(.6, np.std(u))) ** .85, .6, 2.2)) + G["miring"] * ((x - a) / max(.01, ujung - a) - .5) + G["awal"] * np.exp(-((x - a) / .28) ** 2); k = min(k, ujung - G["panjang"])
    r = np.interp(x, [a - 1, k - .22, k, ujung, ujung + 1], [0, 0, 1, 1, 1]); c = np.clip((x - k) / max(.05, ujung - k), 0, 1); w = w * (1 - r) + (G["lembah"] + (G["puncak"] - G["lembah"]) * c ** G["lengkung"]) * r
    w = np.clip(np.convolve(np.pad(w, 2, "edge"), np.ones(5) / 5, "valid"), -8, 10); R = call("Create PitchTier", "r", 0, s.duration)
    for p, q in zip(x, w): call(R, "Add point", float(p), float(NADA * 2 ** ((q + G["naik"]) / 12)))
    call([M, R], "Replace pitch tier"); y = call(M, "Get resynthesis (overlap-add)").values[0][:len(y)]; s = parselmouth.Sound(y, SR); M = call(s, "To Manipulation", .01, 110, 560); D = call("Create DurationTier", "d", 0, s.duration)
    for p, q in ((max(0, k - .06), 1), (k, G["tahan"]), (ujung, G["tahan"]), (min(s.duration, ujung + .02), 1)): call(D, "Add point", p, q)
    call([M, D], "Replace duration tier"); return rapat(call(M, "Get resynthesis (overlap-add)").values[0])
def kenaikan(z):
    """Jarak dari lembah terakhir ke ujung kalimat (semiton)"""
    f = parselmouth.Sound(z, SR).to_pitch_ac(time_step=.01, pitch_floor=100, pitch_ceiling=620).selected_array["frequency"]; g = f[f > 115]
    if len(g) < 12: return 0.
    u = 12 * np.log2(g / np.median(g)); return float(np.median(u[-6:]) - np.sort(u[-40:])[:5].mean())
def tanya(M, T, t):
    """Kalimat tanya bernada semangat: gaya pertama yang semua katanya terdengar, ujungnya naik jelas, dan suaranya mulus. Kalau ujungnya masih kurang naik, naiknya dimulai lebih awal"""
    z = None
    for G in (SEMANGAT, dict(SEMANGAT, panjang=.45)):
        C = []
        for g, c in SEMANGAT["gaya"]:
            y = naikkan(rapat(ke(np.asarray(M.baca(t, g, c), "f4"), 24000, SR)), t, M.fonem(t), G)
            if y is None: continue
            s = parselmouth.Sound(y, SR); u, _ = ujung(y); getar = call(call(s, "To PointProcess (periodic, cc)", 110, 600), "Get jitter (local)", 0, 0, .0001, .02, 1.3); q = T.nilai(np.concatenate([np.zeros(3000), jernih(y), np.zeros(6000)]).astype("f4"), SR, [t])["utuh"]
            salah = (0 if q >= 1 else 5 * (2 - q)) + max(0, 3.5 - u) + max(0, (getar if getar == getar else .1) * 100 - 1.9) * 2; C.append((salah, y, u))
            if salah <= 0: break
        if not C: return None
        _, y, u = min(C, key=lambda c: c[0])
        if z is None or kenaikan(y) > kenaikan(z): z = y
        if u >= 2.5 and kenaikan(y) >= 5.6: break
    return z

def klip(M, T, kalimat, naskah=None):
    """naskah: kalimat yang sama sebelum lafal(); soal isian yang berhenti di "…" di situ bukan kalimat tanya"""
    Y = []
    for t, n in zip(kalimat, naskah or kalimat):
        if semangat(n) and (z := tanya(M, T, t)) is not None: Y += [z, np.zeros(int(.52 * SR))]; continue
        ty = akhir(t) == "?"; C = []
        for r in M.kalimat(t):
            y = rapat(ke(np.asarray(r, "f4"), 24000, SR)); _, serak, ayun = mentah(y, SR, ty); z = setel(y, t); a, b = ujung(z); salah = max(0, 1.2 - max(a, b)) if ty else max(0, a + 1.8) + .5 * max(0, b + 1); C.append((salah * 1.2 + serak * 50 + max(0, 10 - ayun) * .1, z))
        C.sort(key=lambda c: c[0]); utuh = (c[1] for c in C[:6] if T.nilai(np.concatenate([np.zeros(3000), jernih(c[1]), np.zeros(6000)]).astype("f4"), SR, [t])["utuh"] >= 1)
        Y += [next(utuh, C[0][1]), np.zeros(int(.52 * SR))]      # yang nadanya paling pas dan semua katanya terdengar
    z = jernih(np.concatenate(Y[:-1])); return tahan(z * NYARING / max(nyaring(z), 1e-6))

def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); p.add_argument("model"); p.add_argument("dengar"); p.add_argument("--ke", default=str(ROOT / "voice")); p.add_argument("kunci", nargs="*"); a = p.parse_args()
    from nilai import Telinga
    d = Path(a.ke); f = d / "daftar.json"; ada = json.loads(f.read_text()); layar = {k: " ".join(t) for k, t in json.loads(subprocess.run(["node", str(SUARA / "daftar.mjs")], capture_output=True, check=True, text=True).stdout)["en"].items()}
    naskah = json.loads((SUARA / "naskah.json").read_text())["en"]; ucap = {k: naskah.get(k, t) for k, t in layar.items()}
    perlu = [k for k in layar if (k in a.kunci if a.kunci else ada["en"].get(k) != layar[k] or ada["baca"]["en"].get(k) != ucap[k] or not (d / "en" / f"{k}.mp3").exists())]; print(len(perlu), "teks direkam", flush=True)
    for k in [k for k in ada["en"] if k not in layar]:
        for o in (ada["en"], ada["baca"]["en"], ada["nilai"]["en"]): o.pop(k, None)
        (d / "en" / f"{k}.mp3").unlink(missing_ok=True)
    M = Mulut(a.model) if perlu else None; T = Telinga("en", a.dengar, lambda t: lafal(t, "en") if t.strip() else "") if perlu else None
    for n, k in enumerate(perlu):
        asli = potong_kalimat(ucap[k]); kal = [lafal(x, "en") for x in asli]; z = klip(M, T, kal, asli); simpan(z, d / "en" / f"{k}.mp3"); q = T.nilai(baca(d / "en" / f"{k}.mp3").astype("f4"), SR, kal)
        ada["en"][k], ada["baca"]["en"][k], ada["nilai"]["en"][k] = layar[k], ucap[k], [q["skor"], q["utuh"], q["terendah"], q["dengar"]]; print(n + 1, k, q["utuh"], "" if q["utuh"] > .97 else "DENGARKAN: " + q["dengar"], flush=True)
        for b in (ada["en"], ada["baca"]["en"], ada["nilai"]["en"]): u = {x: b[x] for x in layar if x in b}; b.clear(); b.update(u)
        f.write_text(json.dumps(ada, ensure_ascii=False, indent=0) + "\n")

if __name__ == "__main__": main()
