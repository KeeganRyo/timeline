"""Ambil foto utama artikel Wikipedia (en) untuk banyak item sekaligus, hanya file Commons berlisensi bebas.
Pakai: python3 scripts/fetch_leadimages.py OUTDIR  -> unduh kandidat + leads.json untuk direview.
Permintaan API dibuat sedikit: 50 judul per panggilan untuk gambar utama dan 50 file per panggilan untuk lisensi."""
import html, io, json, os, re, sys, time, urllib.error, urllib.parse, urllib.request
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib
A = importlib.import_module(os.environ.get("ARTICLES", "photo_articles")).A

UA = {"User-Agent": "TimelinePersonalProject/1.0 (https://keeganryo.github.io/timeline/)"}
FREE = ("public domain", "cc0", "cc by", "cc-by", "pd", "attribution")
strip = lambda s: html.unescape(re.sub(r"<[^>]+>", "", s or "")).strip()

def get(url, tries=10, pause=6):
    for i in range(tries):
        time.sleep(pause)
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                body = r.read()
            if body[:40].startswith(b"You are making too many"): raise urllib.error.HTTPError(url, 429, "rate", None, None)
            return body
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == tries - 1: raise
            print("429, tunggu", 60 * (i + 1), flush=True); time.sleep(60 * (i + 1))

def chunks(xs, n=50):
    for i in range(0, len(xs), n): yield xs[i:i + n]

out = sys.argv[1]; os.makedirs(out, exist_ok=True)
lf = os.path.join(out, "leads.json")
st = json.load(open(lf)) if os.path.exists(lf) else {"lead": {}, "info": {}}
titles = sorted(set(A.values()) - set(st["lead"]))
for ch in chunks(titles):
    u = ("https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=name&pilicense=free&titles="
         + urllib.parse.quote("|".join(ch)))
    q = json.loads(get(u))["query"]
    norm = {x["from"]: x["to"] for x in q.get("normalized", []) + q.get("redirects", [])}
    byt = {p["title"]: p.get("pageimage") for p in q["pages"].values()}
    for t in ch:
        tt = norm.get(t, t); tt = norm.get(tt, tt)
        st["lead"][t] = byt.get(tt)
    json.dump(st, open(lf, "w"), ensure_ascii=False, indent=1); print("lead batch", len(ch), flush=True)
files = sorted({f for f in st["lead"].values() if f} - set(st["info"]))
for ch in chunks(files):
    u = ("https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=330&titles="
         + urllib.parse.quote("|".join("File:" + f for f in ch)))
    q = json.loads(get(u))["query"]
    norm = {x["to"]: x["from"] for x in q.get("normalized", [])}
    for p in q["pages"].values():
        f = norm.get(p["title"], p["title"])[5:].replace(" ", "_")
        ii = (p.get("imageinfo") or [None])[0]
        if not ii:
            st["info"][f] = None; continue
        m = ii.get("extmetadata", {}); lic = strip(m.get("LicenseShortName", {}).get("value"))
        th = re.sub(r"\?.*$", "", (ii.get("thumburl") or "").replace("//thumb.wikimedia.org/", "//upload.wikimedia.org/"))
        st["info"][f] = {"thumb": th, "license": lic, "ok": any(k in lic.lower() for k in FREE),
                         "artist": strip(m.get("Artist", {}).get("value"))[:120] or "Tidak diketahui", "page": ii.get("descriptionurl")}
    for f in ch: st["info"].setdefault(f, None)
    json.dump(st, open(lf, "w"), ensure_ascii=False, indent=1); print("info batch", len(ch), flush=True)
for f, inf in st["info"].items():
    if not inf or not inf["ok"] or inf.get("local"): continue
    try:
        body = None
        for w in (960, 250, 500, 330):
            try:
                body = get(re.sub(r"/\d+px-", f"/{w}px-", inf["thumb"]), tries=1, pause=1.5); break
            except Exception as e:
                last = e
        if body is None: raise last
        im = Image.open(io.BytesIO(body)).convert("RGBA"); im.thumbnail((600, 600))
        bg = Image.new("RGBA", im.size, (255, 255, 255, 255)); bg.alpha_composite(im)
        p = os.path.join(out, re.sub(r"[^A-Za-z0-9]+", "_", f)[:80] + ".jpg"); bg.convert("RGB").save(p, quality=85)
        inf["local"] = p; json.dump(st, open(lf, "w"), ensure_ascii=False, indent=1); print("dl", f, flush=True)
    except Exception as e:
        print("dl fail", f, e, flush=True)
print("selesai", flush=True)
