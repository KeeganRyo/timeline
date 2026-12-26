"""Rekam suara Wizlet: setiap kalimat di daftar.mjs jadi voice/<id|en>/<kunci>.mp3, dengan catatannya di voice/daftar.json.

Tiap kalimat dibuat sendiri lalu disambung dengan jeda sunyi, supaya wizlet.js tahu kalimat mana yang sedang dibaca.
Suaranya dibuat dengan AI, memakai model Supertonic 3 (Supertone Inc., lisensi OpenRAIL-M) lewat sherpa-onnx, gratis dan tanpa internet.
Yang direkam cuma kalimat yang baru atau berubah, jadi setelah mengubah mudah.js atau wizlet.js cukup jalankan ini lagi.

Persiapan (di luar repo ini):
  python3 -m venv venv && venv/bin/pip install sherpa-onnx soundfile numpy praat-parselmouth        (butuh ffmpeg juga)
  unduh dan buka sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2 dari rilis "tts-models" di github.com/k2-fsa/sherpa-onnx
Pakai:
  venv/bin/python scripts/suara/rekam.py <folder model>              rekam yang baru atau berubah
  venv/bin/python scripts/suara/rekam.py <folder model> u0l1-0 ok1   rekam ulang kunci ini saja
"""
import concurrent.futures as cf, json, os, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "voice"
VOICE = 3            # F4: logatnya paling netral di dua bahasa. F2 (1) naik turun nadanya dua kali lebih lebar, di bahasa Indonesia terdengar medok
KECIL = 1.12         # sedikit lebih kecil dan tinggi (1 = suara aslinya). Jangan jauh-jauh: 1.38 terdengar cempreng dan tidak natural
TEMPO = .74          # pelan dan santai; bicara biasa sekitar 1.05. Kurang pelan? Panjangkan jedanya dulu, vokal yang diulur terdengar medok
MODEL = .92          # kecepatan modelnya sendiri. Jangan lebih pelan: di bawah .75 ia mulai mengulang-ulang kata. Sisanya dipelankan ffmpeg
STEPS = 12
JEDA = .55           # sunyi di antara kalimat (detik); jeda di dalam kalimat tidak pernah lebih dari NAPAS
NAPAS = .36
TANYA = 5.5          # kalimat tanya berakhir setinggi ini (semitone) di atas nada tengahnya
pelan = lambda text: TEMPO * (.95 if len(text.split()) < 4 else 1)

SAT = "nol satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas".split()
def angka_id(n):
    if n < 12: return SAT[n]
    if n < 20: return SAT[n - 10] + " belas"
    for b, s, nama in ((10**9, None, "miliar"), (10**6, None, "juta"), (1000, "seribu", "ribu"), (100, "seratus", "ratus"), (10, None, "puluh")):
        if n >= b:
            a, r = divmod(n, b)
            return ((s if s and a == 1 else f"{angka_id(a)} {nama}") + (" " + angka_id(r) if r else "")).strip()
ONE = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TEN = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
def angka_en(n):
    if n < 20: return ONE[n]
    if n < 100: return TEN[n // 10] + ("-" + ONE[n % 10] if n % 10 else "")
    for b, nama in ((10**9, "billion"), (10**6, "million"), (1000, "thousand"), (100, "hundred")):
        if n >= b:
            a, r = divmod(n, b)
            return f"{angka_en(a)} {nama}" + (" " + angka_en(r) if r else "")
def tahun_en(n):
    if 2000 <= n < 2010: return "two thousand" + (" " + ONE[n - 2000] if n > 2000 else "")
    a, b = divmod(n, 100)
    return angka_en(a) + (" hundred" if not b else " oh " + ONE[b] if b < 10 else " " + angka_en(b))

# ejaan supaya dibaca benar; teks di layar tidak ikut berubah
EJA = {
    "id": {"APBN": "a pe be en", "PDB": "pe de be", "PPN": "pe pe en", "ETF": "e te ef", "HP": "ha pe", "TV": "te ve", "OJK": "o je ka", "LPS": "el pe es",
           "KPPU": "ka pe pe u", "VOC": "ve o ce", "QRIS": "kris", "AI": "ei ai", "A": "a", "B": "be",
           "Spell": "Spel", "Bitcoin": "Bitkoin", "bitcoin": "bitkoin"},
    "en": {"APBN": "A P B N", "GDP": "G D P", "VAT": "V A T", "ETF": "E T F", "TV": "T V", "OJK": "O J K", "LPS": "L P S",
           "KPPU": "K P P U", "VOC": "V O C", "QRIS": "kriss", "AI": "A I", "US": "U S"},
}
def lafal(t, lang):
    """Teks di layar -> teks yang dibaca: angka, rupiah, dan singkatan ditulis panjang."""
    f = angka_id if lang == "id" else angka_en
    num = lambda s: int(re.sub(r"[.,]", "", s))
    besar = r"( (?:ribu|juta|miliar|triliun|million|billion|trillion))?"
    t = re.sub(r"Rp(\d{1,3}(?:[.,]\d{3})+|\d+)" + besar, lambda m: f(num(m[1])) + (m[2] or "") + " rupiah", t)
    t = re.sub(r"(\d+)[.,](\d{1,2})(?!\d)", lambda m: f(int(m[1])) + (" koma " if lang == "id" else " point ") + " ".join(f(int(c)) for c in m[2]), t).replace("%", " persen" if lang == "id" else " percent")
    if lang == "en": t = re.sub(r"\b(1\d)([1-9])0s\b", lambda m: angka_en(int(m[1])) + " " + TEN[int(m[2])][:-1] + "ies", t)
    if lang == "en": t = re.sub(r"\b(1[5-9]\d\d|20\d\d)\b", lambda m: tahun_en(int(m[1])), t)
    t = re.sub(r"\d{1,3}(?:[.,]\d{3})+|\d+", lambda m: f(num(m[0])), t)
    t = re.sub(r"(\w)-an\b", r"\1an", t)
    for a, b in EJA[lang].items(): t = re.sub(rf"\b{a}\b", b, t)
    t = re.sub(r'["“”‘’](?=\w)|(?<=[\w.!?,])["“”]', "", t).replace("’", "'")
    t = re.sub(r"\s*\(([^)]+)\)", r", \1,", t.replace("!,", ","))
    if t.endswith("…"): t = t[:-1] + (", apa?" if lang == "id" else ", what?")          # "Berasnya jadi…" dibaca seperti pertanyaan
    t = t[0].upper() + t[1:]
    return t if re.search(r"[.!?]$", t) else t.rstrip(" ,;:") + "."

def buka(folder, threads=2):
    import sherpa_onnx
    d = str(folder).rstrip("/") + "/"
    m = sherpa_onnx.OfflineTtsSupertonicModelConfig(*[d + x for x in ("duration_predictor.int8.onnx", "text_encoder.int8.onnx", "vector_estimator.int8.onnx", "vocoder.int8.onnx", "tts.json", "unicode_indexer.bin", "voice.bin")])
    c = sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(supertonic=m, num_threads=threads, provider="cpu"))
    assert c.validate(), "folder model tidak lengkap"
    return sherpa_onnx.OfflineTts(c)

def buat(tts, text, lang, steps=STEPS, tempo=None, model=MODEL):
    """Satu kalimat -> gelombang suara, diamnya di awal dan akhir dipotong, napas panjang di tengah dipendekkan."""
    import numpy as np, sherpa_onnx
    g = sherpa_onnx.GenerationConfig(); g.sid = VOICE; g.num_steps = steps; g.speed = model; g.extra = {"lang": lang}
    a = tts.generate(text, g); x = np.array(a.samples, dtype=np.float32); x *= .5 / max(1e-6, np.abs(x).max()); sr = 24000
    # diputar lebih cepat supaya nadanya naik, lalu temponya dipelankan tanpa mengubah nada
    af = f"asetrate={int(a.sample_rate * KECIL)},aresample=44100,atempo={(tempo or pelan(text)) / (model * KECIL):.4f},treble=g=-4:f=4000"
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(a.sample_rate), "-ac", "1", "-i", "-", "-af", af, "-ar", str(sr), "-f", "f32le", "-"], input=x.astype("<f4").tobytes(), capture_output=True, check=True).stdout, dtype="<f4").copy()
    n = sr // 100; e = np.array([np.sqrt((x[i:i + n] ** 2).mean()) for i in range(0, len(x) - n, n)]); bunyi = e > e.max() * .025
    on = np.where(bunyi)[0]; keras = np.sort(e)[-max(1, len(e) // 2):].mean()          # keras rata-rata bagian yang berbunyi
    simpan, diam = np.zeros(len(x), dtype=bool), 0
    for i in range(max(0, on[0] - 3), min(len(e), on[-1] + 10)):
        diam = 0 if bunyi[i] else diam + 1
        simpan[i * n:(i + 1) * n] = diam <= NAPAS * 100
    x = x[simpan] * (.13 / keras); k = min(len(x) // 4, sr // 50)
    x[:k // 2] *= np.linspace(0, 1, k // 2); x[-k:] *= np.linspace(1, 0, k)
    return x, sr

def tanya(x, sr):
    """Kalimat tanya: nada suku kata terakhirnya dinaikkan sampai TANYA. Mengembalikan gelombang baru dan seberapa jauh nadanya harus digeser."""
    import numpy as np, parselmouth
    from parselmouth.praat import call
    s = parselmouth.Sound(x.astype(np.float64), sr); m = call(s, "To Manipulation", .01, 110, 520); p = s.to_pitch_ac(time_step=.01, pitch_floor=110, pitch_ceiling=520)
    f = p.selected_array["frequency"]; t = p.xs()[f > 0]; st = 12 * np.log2(f[f > 0])
    if len(t) < 12: return x, 99
    mid, end = np.median(st), t[-1]; a = max(t[0], end - .34); ekor = t >= a
    dari = np.clip(np.interp(a, t, st), mid - 3, mid + 1); u = (t[ekor] - a) / max(.05, end - a)
    ke = dari + (mid + TANYA - dari) * u * u * (3 - 2 * u); geser = float(np.abs(ke - st[ekor]).max())
    tier = call(m, "Extract pitch tier"); call(tier, "Remove points between", a, s.xmax)
    for q, v in zip(t[ekor], ke): call(tier, "Add point", float(q), float(2 ** (v / 12)))
    call([tier, m], "Replace pitch tier"); return call(m, "Get resynthesis (overlap-add)").values[0].astype(np.float32), geser

def ucap(tts, text, lang, **o):
    """Satu kalimat jadi. Kalimat tanya dibuat beberapa kali dan dipakai yang nadanya paling sedikit digeser, supaya tetap natural."""
    if not text.endswith("?"): return buat(tts, text, lang, **o)
    best = None
    for _ in range(4):
        x, sr = buat(tts, text, lang, **o); y, g = tanya(x, sr)
        if best is None or g < best[1]: best = (y, g)
        if g < 4: break
    return best[0], sr

def sambung(tts, parts, lang, **o):
    """Kalimat-kalimat satu balon -> satu rekaman dengan jeda sunyi di antaranya."""
    import numpy as np
    out = []
    for t in parts:
        x, sr = ucap(tts, lafal(t, lang), lang, **o)
        out += ([np.zeros(int(sr * JEDA), dtype=np.float32)] if out else []) + [x]
    x = np.concatenate(out); p = np.abs(x).max()
    return (x * (.95 / p) if p > .95 else x), sr

def simpan(x, sr, path):
    path.parent.mkdir(parents=True, exist_ok=True); tmp = path.with_suffix(".tmp")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-", "-ar", "24000", "-b:a", "32k", "-map_metadata", "-1", "-f", "mp3", str(tmp)], input=x.astype("<f4").tobytes(), check=True)
    os.replace(tmp, path)

_T = None
def _mulai(folder):
    global _T; _T = buka(folder, 1)
def _kerja(job):
    lang, k, parts, baca = job; x, sr = sambung(_T, parts, baca); simpan(x, sr, OUT / lang / f"{k}.mp3"); return lang, k, " ".join(parts)

def main():
    if len(sys.argv) < 2: sys.exit(__doc__)
    folder, only = sys.argv[1], set(sys.argv[2:])
    want = json.loads(subprocess.run(["node", str(ROOT / "scripts/suara/daftar.mjs")], capture_output=True, check=True, text=True).stdout)
    f = OUT / "daftar.json"; have = json.loads(f.read_text()) if f.exists() else {"id": {}, "en": {}}
    for lang in want:
        for k in [k for k in have[lang] if k not in want[lang]]:
            have[lang].pop(k); (OUT / lang / f"{k}.mp3").unlink(missing_ok=True)
    # kalimat yang sama persis di dua bahasa ("Easy Wizi!") dibaca dengan lafal Inggris
    jobs = [(l, k, t, "en" if want["en"].get(k) == t else l) for l in want for k, t in want[l].items() if (k in only if only else have[l].get(k) != " ".join(t) or not (OUT / l / f"{k}.mp3").exists())]
    print(len(jobs), "kalimat direkam", flush=True)
    save = lambda: f.write_text(json.dumps({l: {k: have[l][k] for k in want[l] if k in have[l]} for l in want}, ensure_ascii=False, indent=0) + "\n")
    OUT.mkdir(exist_ok=True)
    if jobs:
        with cf.ProcessPoolExecutor(os.cpu_count() or 2, initializer=_mulai, initargs=(folder,)) as ex:
            for n, (l, k, t) in enumerate(ex.map(_kerja, jobs, chunksize=4), 1):
                have[l][k] = t
                if n % 40 == 0: save(); print(n, flush=True)
    save()

if __name__ == "__main__": main()
