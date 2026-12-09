"""Cari kandidat foto di Wikimedia Commons (berlisensi bebas) untuk item yang belum punya foto.
Pakai: python3 scripts/fetch_commons.py OUTDIR   -> simpan kandidat + candidates.json untuk direview.
Lalu: python3 scripts/fetch_commons.py --apply picks.json  -> salin pilihan ke images/ dan manifest.js
Satu permintaan API per item (generator=search + imageinfo), jeda beberapa detik agar tidak kena batas."""
import html, io, json, os, re, sys, time, urllib.error, urllib.parse, urllib.request
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = {"User-Agent": "TimelinePersonalProject/1.0 (https://keeganryo.github.io/timeline/)"}
FREE = ("public domain", "cc0", "cc by", "cc-by", "pd", "attribution")

def get(url, tries=6, pause=4):
    for i in range(tries):
        time.sleep(pause)
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
                body = r.read()
            if body[:40].startswith(b"You are making too many"): raise urllib.error.HTTPError(url, 429, "rate", None, None)
            return body
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == tries - 1: raise
            time.sleep(45 * (i + 1))

strip = lambda s: html.unescape(re.sub(r"<[^>]+>", "", s or "")).strip()

def search(q, n=4):
    u = ("https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6"
         f"&gsrlimit={n}&gsrsearch=" + urllib.parse.quote(q + " filetype:bitmap") +
         "&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=330")
    pages = json.loads(get(u, tries=8, pause=12)).get("query", {}).get("pages", {})
    out = []
    for pg in sorted(pages.values(), key=lambda p: p.get("index", 99)):
        ii = (pg.get("imageinfo") or [{}])[0]; m = ii.get("extmetadata", {})
        lic = strip(m.get("LicenseShortName", {}).get("value"))
        if not any(k in lic.lower() for k in FREE): continue
        th = re.sub(r"\?.*$", "", (ii.get("thumburl") or "").replace("//thumb.wikimedia.org/", "//upload.wikimedia.org/"))
        out.append({"file": pg["title"][5:], "thumb": th, "license": lic,
                    "artist": strip(m.get("Artist", {}).get("value"))[:120] or "Tidak diketahui",
                    "page": ii.get("descriptionurl"), "desc": strip(m.get("ImageDescription", {}).get("value"))[:160]})
    return out

def slug(k): return re.sub(r"[^a-z0-9]+", "-", k.lower()).strip("-")

def collect(outdir):
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from photo_queries import Q
    os.makedirs(outdir, exist_ok=True)
    cf = os.path.join(outdir, "candidates.json")
    cands = json.load(open(cf)) if os.path.exists(cf) else {}
    for key, q in [kv for _ in range(3) for kv in Q.items()]:
        if key in cands: continue
        try:
            res = search(q)
        except Exception as e:
            print("error", key, e, flush=True); continue
        keep = []
        for i, c in enumerate(res[:3]):
            try:
                im = Image.open(io.BytesIO(get(c["thumb"], pause=1.5))).convert("RGBA")
                bg = Image.new("RGBA", im.size, (255, 255, 255, 255)); bg.alpha_composite(im)
                p = os.path.join(outdir, f"{slug(key)}__{i}.jpg"); bg.convert("RGB").save(p, quality=85)
                c["local"] = p; keep.append(c)
            except Exception as e:
                print("dl fail", key, e, flush=True)
        cands[key] = keep
        json.dump(cands, open(cf, "w"), ensure_ascii=False, indent=1)
        print("ok", key, len(keep), flush=True)

def apply(picks_file, outdir):
    cands = json.load(open(os.path.join(outdir, "candidates.json")))
    picks = json.load(open(picks_file))
    mf = os.path.join(ROOT, "images", "manifest.js"); txt = open(mf).read()
    man = json.loads(txt[txt.index("{"):txt.rindex("}") + 1])
    for key, idx in picks.items():
        c = cands[key][idx]
        im = Image.open(c["local"]); im.thumbnail((480, 600))
        name = slug(key) + ".jpg"; im.save(os.path.join(ROOT, "images", name), "JPEG", quality=82, optimize=True)
        man[key] = {"src": "images/" + name, "artist": c["artist"], "license": c["license"], "page": c["page"]}
    open(mf, "w").write("// Dibuat oleh scripts/fetch_images.py. Foto dari Wikimedia Commons.\nwindow.IMAGES = " + json.dumps(man, ensure_ascii=False, indent=1) + ";\n")
    print(len(picks), "dipasang;", len(man), "total")

if __name__ == "__main__":
    if sys.argv[1] == "--apply": apply(sys.argv[2], sys.argv[3])
    else: collect(sys.argv[1])
