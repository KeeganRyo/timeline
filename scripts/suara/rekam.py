"""Rekam suara Wizlet: setiap teks di daftar.mjs jadi voice/<id|en>/<kunci>.mp3, dengan catatannya di voice/daftar.json.

Yang diucapkan adalah naskah.json (teks di layar yang ditulis seperti orang ngobrol), dan kalau tidak ada di sana, teks di layar itu sendiri.
Suaranya dibuat dengan AI, memakai VoxCPM2 (OpenBMB, lisensi Apache 2.0), gratis dan tanpa internet. Suaranya rancangan sendiri, bukan tiruan suara orang:
acuan.flac. Tiap kartu dibaca sekali tarikan beberapa kali, didengarkan balik oleh nilai.py, lalu dipakai versi yang paling jelas.
Yang direkam cuma yang baru atau berubah, jadi setelah mengubah mudah.js, wizlet.js, atau naskah.json cukup jalankan ini lagi.

Persiapan (di luar repo ini; butuh ffmpeg, dan memori 8 GB):
  python3.12 -m venv venv && venv/bin/pip install voxcpm sherpa-onnx praat-parselmouth soundfile
  unduh huggingface.co/openbmb/VoxCPM2 ke satu folder, dan dua model pendengar dari rilis "asr-models" di github.com/k2-fsa/sherpa-onnx:
  omnilingual-asr (ctc, bahasa Indonesia) dan parakeet-tdt (transducer, bahasa Inggris)
Pakai:
  venv/bin/python scripts/suara/rekam.py <VoxCPM2> <pendengar id> <pendengar en> [--ke folder] [--bahasa id|en] [kunci ...]
  --ke: simpan ke folder lain dulu, supaya app tidak memakai rekaman yang baru setengah jadi
"""
import argparse, json, os, re, subprocess, sys, time, zlib
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]; SUARA = Path(__file__).resolve().parent; sys.path.insert(0, str(SUARA))
# gaya: dibaca modelnya sebagai arahan, tidak ikut diucapkan
GAYA = "(speaking slowly and calmly, relaxed, friendly)"
BARENG, VERSI, ULANG = 12, 3, 3      # teks sekaligus, versi per kartu, dan putaran ulang untuk yang belum jelas
HALUS = 30      # versi yang terpilih digambar ulang sehalus ini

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
    "id": {"APBN": "a pe be en", "PDB": "pe de be", "PPN": "pe pe en", "ETF": "i ti ef", "HP": "ha pe", "TV": "tivi", "OJK": "o je ka", "LPS": "el pe es",
           "KPPU": "ka pe pe u", "VOC": "ve o se", "QRIS": "kris", "AI": "ei ai"},
    "en": {"APBN": "A P B N", "QRIS": "kriss", "KPPU": "K P P U", "OJK": "O J K", "LPS": "L P S"},
}
def lafal(t, lang):
    """Naskah -> teks yang dibaca: angka, rupiah, dan singkatan ditulis panjang."""
    f = angka_id if lang == "id" else angka_en
    num = lambda s: int(re.sub(r"[.,]", "", s))
    besar = r"( (?:ribu|juta|miliar|triliun|million|billion|trillion))?"
    t = re.sub(r"Rp(\d{1,3}(?:[.,]\d{3})+|\d+)" + besar, lambda m: f(num(m[1])) + (m[2] or "") + " rupiah", t)
    t = re.sub(r"\$(\d{1,3}(?:,\d{3})+|\d+)" + besar, lambda m: f(num(m[1])) + (m[2] or "") + (" dolar" if lang == "id" else " dollar" if m[1] == "1" and not m[2] else " dollars"), t)
    t = re.sub(r"(\d+)[.,](\d{1,2})(?!\d)", lambda m: f(int(m[1])) + (" koma " if lang == "id" else " point ") + " ".join(f(int(c)) for c in m[2]), t).replace("%", " persen" if lang == "id" else " percent")
    if lang == "en": t = re.sub(r"\b(1\d)([1-9])0s\b", lambda m: angka_en(int(m[1])) + " " + TEN[int(m[2])][:-1] + "ies", t)
    if lang == "en": t = re.sub(r"\b(1[5-9]\d\d|20\d\d)\b", lambda m: tahun_en(int(m[1])), t)
    t = re.sub(r"\d{1,3}(?:[.,]\d{3})+|\d+", lambda m: f(num(m[0])), t)
    for a, b in EJA[lang].items(): t = re.sub(rf"\b{a}\b", b, t)
    t = re.sub(r"[“”]", '"', t).replace("’", "'")
    if lang == "id": t = t.replace("!", ".")                # tanda seru membuat bacaannya terlalu semangat
    if t.endswith("…"): t = t[:-1] + "?"                    # "Berasnya jadi…" dibaca seperti pertanyaan
    return t if re.search(r"""[.!?]["']?$""", t) else t.rstrip(" ,;:") + "."
potong_kalimat = lambda t: re.sub(r"""([.!?…]["”’)]*)\s+(?=[^a-z\s])""", r"\1\n", t).split("\n")     # sama dengan split di wizlet.js

def simpan(x, sr, path):
    # kompresi yang lebih kecil dari ini melubangi bunyi S, jadi terdengar berdering dan seperti robot
    path.parent.mkdir(parents=True, exist_ok=True); tmp = path.with_suffix(".tmp")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-", "-ar", "44100", "-q:a", "2", "-map_metadata", "-1", "-f", "mp3", str(tmp)], input=x.astype("<f4").tobytes(), check=True)
    os.replace(tmp, path)

def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("model"); p.add_argument("dengar_id"); p.add_argument("dengar_en"); p.add_argument("--ke", default=str(ROOT / "voice")); p.add_argument("--bahasa", choices=["id", "en"]); p.add_argument("kunci", nargs="*")
    a = p.parse_args(); ke = Path(a.ke); ke.mkdir(parents=True, exist_ok=True)
    layar = {l: {k: " ".join(t) for k, t in o.items()} for l, o in json.loads(subprocess.run(["node", str(SUARA / "daftar.mjs")], capture_output=True, check=True, text=True).stdout).items()}
    naskah = json.loads((SUARA / "naskah.json").read_text()); baca = {l: {k: naskah[l].get(k, t) for k, t in layar[l].items()} for l in layar}
    f = ke / "daftar.json"; ada = json.loads(f.read_text()) if f.exists() else {}
    for bagian in ("id", "en", "baca", "nilai"): ada.setdefault(bagian, {"id": {}, "en": {}} if bagian in ("baca", "nilai") else {})
    def catat(): f.write_text(json.dumps({"id": {k: ada["id"][k] for k in layar["id"] if k in ada["id"]}, "en": {k: ada["en"][k] for k in layar["en"] if k in ada["en"]}, **{b: {l: {k: ada[b][l][k] for k in layar[l] if k in ada[b][l]} for l in layar} for b in ("baca", "nilai")}}, ensure_ascii=False, indent=0) + "\n")
    for l in layar:
        for k in [k for k in ada[l] if k not in layar[l]]:
            for o in (ada[l], ada["baca"][l], ada["nilai"][l]): o.pop(k, None)
            (ke / l / f"{k}.mp3").unlink(missing_ok=True)
    perlu = lambda l, k: k in a.kunci if a.kunci else ada["baca"][l].get(k) != baca[l][k] or ada[l].get(k) != layar[l][k] or not (ke / l / f"{k}.mp3").exists()
    # yang direkam lagi atas permintaan cuma menggantikan rekaman lama kalau lebih jelas
    perlu_ganti = lambda l, k, q: not (ada["baca"][l].get(k) == baca[l][k] and ada[l].get(k) == layar[l][k] and (ke / l / f"{k}.mp3").exists()) or q["skor"] >= ada["nilai"][l].get(k, [-99])[0]
    kerja = {l: [k for k in layar[l] if perlu(l, k)] for l in layar if a.bahasa in (None, l)}
    print({l: len(v) for l, v in kerja.items()}, "teks direkam", flush=True)
    if any(kerja.values()):
        from mesin import Mesin
        from nilai import Telinga
        from olah import rapih
        M = Mesin(a.model); t0 = time.time()
        acak = str(time.time()) if a.kunci else ""      # rekam lagi harus menghasilkan versi yang lain, bukan yang sama persis
        for l, sisa in kerja.items():
            if not sisa: continue
            # "Easy Wizi!" sama persis di dua bahasa: dibaca dengan suara Inggris
            for bhs in ("id", "en"):
                antre = [k for k in sisa if ("en" if layar["en"].get(k) == layar["id"].get(k) else l) == bhs]
                if not antre: continue
                T = Telinga(bhs, a.dengar_id if bhs == "id" else a.dengar_en, lambda t, b=bhs: lafal(t, b) if t.strip() else ""); terbaik = {}; ucap = {k: lafal(baca[l][k], bhs) for k in antre}; selesai = 0
                for ronde in range(1 + ULANG):
                    kel = defaultdict(list)
                    for k in antre: kel[len(M.token(GAYA + ucap[k]))].append(k)
                    tumpuk = []
                    for n, ks in sorted(kel.items()):
                        v = 6 if len(M.token(ucap[ks[0]])) < 14 else 3 if ronde else VERSI      # kalimat pendek paling mudah melenceng nadanya
                        for i in range(0, len(ks), BARENG // v):
                            g = ks[i:i + BARENG // v]; tumpuk.append((n, g, max(v, min(4, 8 // len(g)))))
                    for n, g, v in tumpuk:
                        w = M.banyak([GAYA + ucap[k] for k in g for _ in range(v)], str(SUARA / "acuan.flac"), seed=zlib.crc32(f"{g[0]}{ronde}{acak}".encode()) % 99991, maks=min(230, 30 + 3 * max(len(M.token(ucap[k])) for k in g)))
                        baru = {}
                        for i, k in enumerate(k for k in g for _ in range(v)):
                            if w[i] is None: continue
                            q = T.nilai(w[i], M.sr, potong_kalimat(ucap[k]))
                            if q["skor"] > max(terbaik[k][0]["skor"] if k in terbaik else -99, baru[k][0]["skor"] if k in baru else -99): baru[k] = (q, i)
                        for k, (q, i) in baru.items(): terbaik[k] = (q, M.haluskan(i, HALUS))
                        for k in g:
                            if k not in baru: continue
                            q, x = terbaik[k]; y, _ = rapih(x, M.sr, potong_kalimat(ucap[k]))
                            if y is None or not perlu_ganti(l, k, q): continue
                            simpan(y, M.sr, ke / l / f"{k}.mp3"); ada[l][k] = layar[l][k]; ada["baca"][l][k] = baca[l][k]; ada["nilai"][l][k] = [q["skor"], q["utuh"], q["terendah"], q["dengar"]]
                        selesai += len(g); catat(); print(l, "putaran", ronde, f"{selesai}", f"{(time.time() - t0) / 60:.0f} menit", flush=True)
                    antre = [k for k in antre if k not in terbaik or not terbaik[k][0]["jelas"]]; selesai = 0
                    print(l, bhs, "belum jelas:", len(antre), antre[:40], flush=True)
                    if not antre: break
    catat()

if __name__ == "__main__": main()
