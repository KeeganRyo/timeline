"""Rekam suara Wizlet: setiap kalimat di daftar.mjs jadi voice/<id|en>/<kunci>.mp3, dengan catatannya di voice/daftar.json.

Suaranya dibuat dengan AI, memakai model Supertonic 3 (Supertone Inc., lisensi OpenRAIL-M) lewat sherpa-onnx, gratis dan tanpa internet.
Yang direkam cuma kalimat yang baru atau berubah, jadi setelah mengubah mudah.js atau wizlet.js cukup jalankan ini lagi.

Persiapan (di luar repo ini):
  python3 -m venv venv && venv/bin/pip install sherpa-onnx soundfile numpy        (butuh ffmpeg juga)
  unduh dan buka sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2 dari rilis "tts-models" di github.com/k2-fsa/sherpa-onnx
Pakai:
  venv/bin/python scripts/suara/rekam.py <folder model>              rekam yang baru atau berubah
  venv/bin/python scripts/suara/rekam.py <folder model> u0l1-0 ok1   rekam ulang kunci ini saja
"""
import concurrent.futures as cf, json, os, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "voice"
VOICE = 1            # F2: cerah dan ceria, sama untuk dua bahasa
STEPS = 16
pelan = lambda text: .88 if len(text.split()) < 4 else .95      # sedikit lebih pelan dari bicara biasa, apalagi yang sangat pendek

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
    "id": {"APBN": "a pe be en", "PDB": "pe de be", "PPN": "pe pe en", "ETF": "e te ef", "HP": "ha pe", "TV": "te ve", "A": "a", "B": "be",
           "Easy": "Isi", "Spell": "Spel", "Bitcoin": "Bitkoin", "bitcoin": "bitkoin"},
    "en": {"APBN": "A P B N", "GDP": "G D P", "VAT": "V A T", "ETF": "E T F", "TV": "T V"},
}
def lafal(t, lang):
    """Teks di layar -> teks yang dibaca: angka, rupiah, dan singkatan ditulis panjang."""
    f = angka_id if lang == "id" else angka_en
    num = lambda s: int(re.sub(r"[.,]", "", s))
    besar = r"( (?:juta|miliar|triliun|million|billion|trillion))?"
    t = re.sub(r"Rp(\d{1,3}(?:[.,]\d{3})+|\d+)" + besar, lambda m: f(num(m[1])) + (m[2] or "") + " rupiah", t)
    if lang == "en": t = re.sub(r"\b(1[5-9]\d\d|20\d\d)\b", lambda m: tahun_en(int(m[1])), t)
    t = re.sub(r"\d{1,3}(?:[.,]\d{3})+|\d+", lambda m: f(num(m[0])), t)
    for a, b in EJA[lang].items(): t = re.sub(rf"\b{a}\b", b, t)
    t = re.sub(r'["“”‘’](?=\w)|(?<=[\w.!?,])["“”]', "", t).replace("’", "'")
    t = t[0].upper() + t[1:]
    return t if re.search(r"[.!?]$", t) else t.rstrip(" ,;:") + "."

def buka(folder, threads=2):
    import sherpa_onnx
    d = str(folder).rstrip("/") + "/"
    m = sherpa_onnx.OfflineTtsSupertonicModelConfig(*[d + x for x in ("duration_predictor.int8.onnx", "text_encoder.int8.onnx", "vector_estimator.int8.onnx", "vocoder.int8.onnx", "tts.json", "unicode_indexer.bin", "voice.bin")])
    c = sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(supertonic=m, num_threads=threads, provider="cpu"))
    assert c.validate(), "folder model tidak lengkap"
    return sherpa_onnx.OfflineTts(c)

def buat(tts, text, lang, steps=STEPS, speed=None):
    """Satu kalimat -> gelombang suara yang sudah dipotong diamnya dan disamakan kerasnya."""
    import numpy as np, sherpa_onnx
    g = sherpa_onnx.GenerationConfig(); g.sid = VOICE; g.num_steps = steps; g.speed = speed or pelan(text); g.extra = {"lang": lang}
    a = tts.generate(text, g); x = np.array(a.samples, dtype=np.float32); sr = a.sample_rate
    n = sr // 100; e = np.array([np.sqrt((x[i:i + n] ** 2).mean()) for i in range(0, len(x) - n, n)])
    on = np.where(e > max(.004, e.max() * .03))[0]
    x = x[max(0, (on[0] - 4) * n):min(len(x), (on[-1] + 12) * n)]
    k = min(len(x) // 4, sr // 50); x[:k // 2] *= np.linspace(0, 1, k // 2); x[-k:] *= np.linspace(1, 0, k)
    keras = np.sort(e)[-max(1, len(e) // 2):].mean()            # keras rata-rata bagian yang berbunyi
    x = x * (.14 / keras); p = np.abs(x).max()
    return (x * (.95 / p) if p > .95 else x), sr

def simpan(x, sr, path):
    path.parent.mkdir(parents=True, exist_ok=True); tmp = path.with_suffix(".tmp")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-", "-ar", "24000", "-b:a", "40k", "-map_metadata", "-1", "-f", "mp3", str(tmp)], input=x.astype("<f4").tobytes(), check=True)
    os.replace(tmp, path)

_T = None
def _mulai(folder):
    global _T; _T = buka(folder)
def _kerja(job):
    lang, k, text, baca = job; x, sr = buat(_T, lafal(text, baca), baca); simpan(x, sr, OUT / lang / f"{k}.mp3"); return lang, k, text

def main():
    if len(sys.argv) < 2: sys.exit(__doc__)
    folder, only = sys.argv[1], set(sys.argv[2:])
    want = json.loads(subprocess.run(["node", str(ROOT / "scripts/suara/daftar.mjs")], capture_output=True, check=True, text=True).stdout)
    f = OUT / "daftar.json"; have = json.loads(f.read_text()) if f.exists() else {"id": {}, "en": {}}
    for lang in want:
        for k in [k for k in have[lang] if k not in want[lang]]:
            have[lang].pop(k); (OUT / lang / f"{k}.mp3").unlink(missing_ok=True)
    # kalimat yang sama persis di dua bahasa ("Easy Wizi!") dibaca dengan lafal Inggris
    jobs = [(l, k, t, "en" if want["en"].get(k) == t else l) for l in want for k, t in want[l].items() if (k in only if only else have[l].get(k) != t or not (OUT / l / f"{k}.mp3").exists())]
    print(len(jobs), "kalimat direkam", flush=True)
    save = lambda: f.write_text(json.dumps({l: {k: have[l][k] for k in want[l] if k in have[l]} for l in want}, ensure_ascii=False, indent=0) + "\n")
    OUT.mkdir(exist_ok=True)
    if jobs:
        with cf.ProcessPoolExecutor(2, initializer=_mulai, initargs=(folder,)) as ex:
            for n, (l, k, t) in enumerate(ex.map(_kerja, jobs, chunksize=4), 1):
                have[l][k] = t
                if n % 40 == 0: save(); print(n, flush=True)
    save()

if __name__ == "__main__": main()
