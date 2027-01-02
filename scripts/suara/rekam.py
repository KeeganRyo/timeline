"""Rekam suara Wizlet bahasa Indonesia: setiap teks di daftar.mjs jadi voice/id/<kunci>.mp3, dengan catatannya di voice/daftar.json. Suara Inggrisnya dibuat dengan inggris.py.

Yang diucapkan adalah naskah.json (teks di layar yang ditulis seperti orang ngobrol), dan kalau tidak ada di sana, teks di layar itu sendiri.
Suaranya dibuat dengan AI, memakai VoxCPM2 (OpenBMB, lisensi Apache 2.0), gratis dan tanpa internet. Suaranya rancangan sendiri, bukan tiruan suara orang:
acuan.flac. Tiap kartu dibaca sekali tarikan beberapa kali, didengarkan balik oleh nilai.py, lalu dipakai versi yang paling jelas.
Yang direkam cuma yang baru atau berubah, jadi setelah mengubah mudah.js, wizlet.js, atau naskah.json cukup jalankan ini lagi.

Persiapan (di luar repo ini; butuh ffmpeg, dan memori 8 GB):
  python3.12 -m venv venv && venv/bin/pip install voxcpm sherpa-onnx praat-parselmouth soundfile
  unduh huggingface.co/openbmb/VoxCPM2 ke satu folder, dan dua model pendengar dari rilis "asr-models" di github.com/k2-fsa/sherpa-onnx:
  omnilingual-asr (ctc, bahasa Indonesia) dan parakeet-tdt (transducer, bahasa Inggris)
  unduh huggingface.co/facebook/wav2vec2-lv-60-espeak-cv-ft untuk memeriksa huruf e ("tebak" bukan "tébak"; huruf_e.py)
  unduh 3dspeaker_speech_campplus_sv_en_voxceleb_16k.onnx dari huggingface.co/csukuangfj/speaker-embedding-models supaya semua rekaman terdengar seperti Wizlet yang sama (samakan.py)
Pakai:
  venv/bin/python scripts/suara/rekam.py <VoxCPM2> <pendengar id> <pendengar en> [--fonem folder] [--sidik CAM++] [--ke folder] [--bahasa id|en] [kunci ...]
  --ke: simpan ke folder lain dulu, supaya app tidak memakai rekaman yang baru setengah jadi
"""
import argparse, json, os, re, subprocess, sys, time, zlib
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]; SUARA = Path(__file__).resolve().parent; sys.path.insert(0, str(SUARA))
# gaya: dibaca modelnya sebagai arahan, tidak ikut diucapkan
GAYA = "(speaking slowly and calmly, relaxed, friendly)"
BARENG, VERSI, ULANG = 12, 3, 3      # teks sekaligus, versi per kartu, dan putaran ulang untuk yang belum jelas
NAPAS, ANTARA = {"id": .16, "en": .32}, {"id": (.42, .7), "en": (.6, .85)}      # jeda terpanjang di dalam kalimat, dan jeda antar kalimat (detik)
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
# huruf demi huruf: "DPR" -> "de pe er" di Indonesia, "D P R" di Inggris. Yang tidak ada di sini dibaca seperti tulisannya
HURUF = dict(zip("ABCDEFGHIJKLMNOPQRSTUVWXYZ", "a be ce de e ef ge ha i je ka el em en o pe ki er es te u ve we eks ye zet".split()))
INGGRIS = dict(zip("ABCDEFGIKLOPQRSTVY", "ei bi si di i ef ji ai kei el o pi kiu ar es ti vi wai".split()))
eja = lambda abjad, kata: {k: " ".join(abjad[c] for c in k) for k in kata.split()}
EJA = {
    "id": {**eja(HURUF, "APBD APBN APP BCA BI BLBI BLT BPJS BPK BRI CBDC DPR HP IHSG IMF JHT JP KPPU KPR LPS OJK PBB PDB PHK PLN PPN PTKP SPT VOC WTO"), "PPnBM": "pe pe en be em",
           **eja(INGGRIS, "AI CPO DCA EPS ESG ETF GP IPO LBO LP PBV QE ROE"), "P E": "pi i", "E": "i", "G": "ji", "S": "es", "LTCM": "el ti si em", "UPI": "yu pi ai", "RJR": "ar jei ar", "NYSE": "en wai es i",
           "SPY": "spai", "TV": "tivi", "QRIS": "kris", "OPEC": "opek", "ORI": "ori", "FOMO": "fomo", "Quesnay": "Kene", "Pigou": "Pigu", "Fermat": "Ferma"},
    "en": {**{k: " ".join(k) for k in "APBN BCA BI BLBI BLT BPJS BRI CBDC CPO EPS ESG GP JHT JP KPPU KPR LBO LP LPS LTCM NYSE OJK PBV QE RJR ROE UPI VOC".split()}, "QRIS": "kriss", "SPY": "spy", "ORI": "Oree", "FOMO": "fomo", "OPEC": "Opec", "François Quesnay": "Franswa Kaynay"},
}
def lafal(t, lang):
    """Naskah -> teks yang dibaca: angka, rupiah, dan singkatan ditulis panjang."""
    f = angka_id if lang == "id" else angka_en
    t = t.replace("___", "titik-titik" if lang == "id" else "blank")      # bagian kosong di soal, seperti guru membacakannya
    num = lambda s: int(re.sub(r"[.,]", "", s))
    besar = r"( (?:ribu|juta|miliar|triliun|million|billion|trillion))?"
    t = re.sub(r"Rp(\d{1,3}(?:[.,]\d{3})+|\d+)" + besar, lambda m: f(num(m[1])) + (m[2] or "") + " rupiah", t)
    t = re.sub(r"\$(\d{1,3}(?:,\d{3})+|\d+)" + besar, lambda m: f(num(m[1])) + (m[2] or "") + (" dolar" if lang == "id" else " dollar" if m[1] == "1" and not m[2] else " dollars"), t)
    t = re.sub(r"(\d+)[.,](\d{1,2})(?!\d)", lambda m: f(int(m[1])) + (" koma " if lang == "id" else " point ") + " ".join(f(int(c)) for c in m[2]), t).replace("%", " persen" if lang == "id" else " percent")
    if lang == "en": t = re.sub(r"\b(1[1-9])00s\b", lambda m: angka_en(int(m[1])) + " hundreds", t)      # "1600s" -> "sixteen hundreds"
    if lang == "en": t = re.sub(r"\b(1\d)([1-9])0s\b", lambda m: angka_en(int(m[1])) + " " + TEN[int(m[2])][:-1] + "ies", t)
    if lang == "en": t = re.sub(r"\b(1[5-9]\d\d|20\d\d)\b", lambda m: tahun_en(int(m[1])), t)
    t = re.sub(r"\d{1,3}(?:[.,]\d{3})+|\d+", lambda m: f(num(m[0])), t)
    awal = lambda m: re.search(r"""(^|[.!?…]["”’)]*\s+)$""", m.string[:m.start()])      # singkatan di awal kalimat tetap berhuruf besar, supaya kalimatnya terpotong benar
    for a, b in EJA[lang].items(): t = re.sub(rf"\b{a}\b", lambda m: b[0].upper() + b[1:] if awal(m) else b, t)
    t = re.sub(r"[“”]", '"', t).replace("’", "'")
    if lang == "id": t = t.replace("!", ".")                # tanda seru membuat bacaannya terlalu semangat
    if t.endswith("…"): t = t[:-1] + "?"                    # "Berasnya jadi…" dibaca seperti pertanyaan
    return t if re.search(r"""[.!?]["']?$""", t) else t.rstrip(" ,;:") + "."
# kata yang hampir selalu dibaca é oleh mesinnya, jadi sejak putaran pertama ditulis dengan ə
SERING = set("tebak meminjam memasak seliter rencana cenderung betul menyenangkan secepat setiap".split())
# kata yang salah dibaca -> ejaan yang dibaca benar oleh mesinnya: "tebak" -> "təbak", "cuaca" yang jadi "kuaca" -> "chuacha", "digital" cara Inggris -> "dighital"
def tulis_e(t, salah):
    """salah: kumpulan (kata, bunyi yang salah) dari huruf_e.py"""
    from huruf_e import BEBAS, TAL
    def ganti(m):
        w = m[0]; k = w.lower(); tal = TAL.get(k, k)
        if k in BEBAS: return w      # kata asing dibaca seperti aslinya
        if k == "setiap" and (k, "ë") in salah: return w[:2] + "-tiap"      # tanpa ini sering jadi "suatiap"
        if (k, "ë") in salah: w = "".join({"e": "ə", "E": "Ə"}.get(c, c) if tal[i] != "é" else c for i, c in enumerate(w))
        if (k, "é") in salah: w = "".join("é" if tal[i] == "é" else c for i, c in enumerate(w))
        if (k, "ng") in salah or k.startswith("bunga"): w = re.sub("ng(?=[aiueo])", "ŋ", w)      # "Bunga" di awal kalimat jadi "bungga"
        if (k, "a") in salah: w = w.replace("bank", "bang").replace("Bank", "Bang") if "bank" in k else "ayir" if k == "air" else re.sub("a(?!a)", "aa", w, count=1)
        if (k, "c") in salah: w = re.sub(r"c(?!h)", lambda x: x[0] + "h", w, flags=re.I)
        if (k, "g") in salah: w = re.sub(r"(?<!n)g(?=[ie])", lambda x: x[0] + "h", w, flags=re.I)
        return w
    return re.sub(r"[A-Za-z]+", ganti, t)
def lancar(t):
    """Khusus untuk mesinnya: koma yang dilewati saja oleh orang Indonesia waktu ngobrol ("Nah, ini", "tepat, ya"). Mesinnya berhenti di setiap koma."""
    t = re.sub(r",(?= (?:ya|yuk|lho|kan|kok|dong|deh|nih|sih|dan|itu|atau|namanya|yaitu|sampai|supaya|biar|artinya|kayak|seperti|misalnya)\b)", "", t)
    return re.sub(r"""(^|[.!?] )(Nah|Jadi|Yuk|Ayo|Oke|Sekarang|Akhirnya|Akibatnya|Makanya|Soalnya|Menurutmu|Dulu),""", r"\1\2", t)
potong_kalimat = lambda t: re.sub(r"""(\b(?:Mr|J|P))?([.!?…]["”’)]*)\s+(?=[^a-z\s])""", lambda m: m[0] if m[1] and m[2] == "." else (m[1] or "") + m[2] + "\n", t).split("\n")     # sama dengan split di wizlet.js

def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("model"); p.add_argument("dengar_id"); p.add_argument("dengar_en"); p.add_argument("--fonem"); p.add_argument("--sidik", help="model pengenal suara, untuk membuang versi yang terdengar seperti orang lain"); p.add_argument("--salah", help="json {kunci: [[kata, bunyi]]}: kata yang di rekaman lamanya salah dibaca"); p.add_argument("--ke", default=str(ROOT / "voice")); p.add_argument("--bahasa", choices=["id", "en"], default="id"); p.add_argument("kunci", nargs="*")
    a = p.parse_args(); ke = Path(a.ke); ke.mkdir(parents=True, exist_ok=True); salah0 = json.loads(Path(a.salah).read_text()) if a.salah else {}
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
    # rekaman lama diganti kalau nilainya kalah, atau kalau rekaman lamanya salah baca dan yang baru sudah bersih
    perlu_ganti = lambda l, k, q: not (ada["baca"][l].get(k) == baca[l][k] and ada[l].get(k) == layar[l][k] and (ke / l / f"{k}.mp3").exists()) or q["skor"] >= ada["nilai"][l].get(k, [-99])[0] or k in salah0 and k not in bersih and q["jelas"]
    kerja = {l: [k for k in layar[l] if perlu(l, k)] for l in layar if a.bahasa in (None, l)}
    print({l: len(v) for l, v in kerja.items()}, "teks direkam", flush=True)
    bersih = set()
    if any(kerja.values()):
        from mesin import Mesin
        from nilai import Telinga, ke16
        from olah import rapih
        from samakan import SR, Sidik, ke as ubah_sr, samakan, simpan
        M = Mesin(a.model); t0 = time.time(); HE = None; SD = Sidik(a.sidik) if a.sidik else None
        if not SD: print("tanpa --sidik: kemiripan suara tidak diperiksa", flush=True)
        if a.fonem and any(k for k in kerja.get("id", []) if layar["en"].get(k) != layar["id"][k]):
            from huruf_e import HurufE
            HE = HurufE(a.fonem)
        elif kerja.get("id"): print("tanpa --fonem: huruf e tidak diperiksa", flush=True)
        acak = str(time.time()) if a.kunci else ""      # rekam lagi harus menghasilkan versi yang lain, bukan yang sama persis
        for l, sisa in kerja.items():
            if not sisa: continue
            # "Easy Wizi!" sama persis di dua bahasa: dibaca dengan suara Inggris
            for bhs in ("id", "en"):
                antre = [k for k in sisa if ("en" if layar["en"].get(k) == layar["id"].get(k) else l) == bhs]
                if not antre: continue
                T = Telinga(bhs, a.dengar_id if bhs == "id" else a.dengar_en, lambda t, b=bhs: lafal(t, b) if t.strip() else ""); terbaik = {}; tulis = lambda k, b=bhs: lancar(lafal(baca[l][k], b)) if b == "id" else lafal(baca[l][k], b); ucap = {k: tulis(k) for k in antre}; bandel = {k: {(w, "ë") for w in SERING} | {tuple(x) for x in salah0.get(k, [])} for k in antre}; selesai = 0
                for ronde in range(1 + ULANG):
                    kel = defaultdict(list)
                    # kata yang pernah salah dibaca ditulis dengan ejaan lain, khusus untuk mesinnya
                    if HE and bhs == "id":
                        for k in antre: bandel[k] |= {(h[0], h[1]) for h in terbaik[k][0]["e"]} if k in terbaik else set(); ucap[k] = tulis_e(tulis(k), bandel[k])
                    for k in antre: kel[len(M.token(GAYA + ucap[k]))].append(k)
                    tumpuk = []
                    for n, ks in sorted(kel.items()):
                        v = 6 if len(M.token(ucap[ks[0]])) < 14 else 4 if bhs == "id" else VERSI      # kalimat pendek paling mudah melenceng nadanya
                        for i in range(0, len(ks), BARENG // v):
                            g = ks[i:i + BARENG // v]; tumpuk.append((n, g, max(v, min(4, 8 // len(g)))))
                    for n, g, v in tumpuk:
                        w = M.banyak([GAYA + ucap[k] for k in g for _ in range(v)], str(SUARA / "acuan.flac"), seed=zlib.crc32(f"{g[0]}{ronde}{acak}".encode()) % 99991, maks=min(230, 30 + 3 * max(len(M.token(ucap[k])) for k in g)))
                        baru = {}
                        for i, k in enumerate(k for k in g for _ in range(v)):
                            if w[i] is None: continue
                            asli = lafal(baca[l][k], bhs); q = T.nilai(w[i], M.sr, potong_kalimat(asli)); q["e"], denda, wajar = [], 0, True
                            if HE and bhs == "id":
                                y = ke16(w[i], M.sr); h = HE.sejajar(y, asli); q["e"] = HE.salah(y, asli, h) + HE.bersih(h[1], asli); denda, wajar = HE.patah(*HE.irama(y, asli, h))
                            q["skor"] = round(q["skor"] - 1.5 * len(q["e"]) - denda, 2); q["jelas"] = q["jelas"] and not q["e"] and wajar
                            if SD: y = ke16(w[i], M.sr); m = SD.mirip(y, bhs); kurang = max(0, SD.batas(y, bhs) - m); q["skor"] = round(q["skor"] + m - .85 - 6 * kurang, 2); q["jelas"] = q["jelas"] and not kurang
                            if q["skor"] > max(terbaik[k][0]["skor"] if k in terbaik else -99, baru[k][0]["skor"] if k in baru else -99): baru[k] = (q, i)
                        for k, (q, i) in baru.items(): terbaik[k] = (q, M.haluskan(i, HALUS))
                        for k in g:
                            if k not in baru: continue
                            q, x = terbaik[k]; y, _ = rapih(x, M.sr, potong_kalimat(lafal(baca[l][k], bhs)), napas=NAPAS[bhs], antara=ANTARA[bhs])
                            if y is None or not perlu_ganti(l, k, q): continue
                            bersih |= {k} if not q["e"] else set(); simpan(samakan(ubah_sr(y, M.sr, SR), bhs), ke / l / f"{k}.mp3"); ada[l][k] = layar[l][k]; ada["baca"][l][k] = baca[l][k]; ada["nilai"][l][k] = [q["skor"], q["utuh"], q["terendah"], q["dengar"]]
                        selesai += len(g); catat(); print(l, "putaran", ronde, f"{selesai}", f"{(time.time() - t0) / 60:.0f} menit", flush=True)
                    antre = [k for k in antre if k not in terbaik or not terbaik[k][0]["jelas"]]; selesai = 0
                    print(l, bhs, "belum jelas:", len(antre), antre[:40], flush=True)
                    if not antre: break
    catat()

if __name__ == "__main__": main()
