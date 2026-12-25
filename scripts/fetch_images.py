"""Ambil foto dari Wikimedia Commons untuk tokoh & kejadian, simpan ke images/ dan tulis images/manifest.js.
Pakai: python3 scripts/fetch_images.py   (hanya gambar Commons berlisensi bebas yang diambil)"""
import html, json, re, sys, time, urllib.error, urllib.parse, urllib.request, io, os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "images")
UA = {"User-Agent": "random-timeline/1.0 (https://github.com/KeeganRyo/timeline)"}

# key (nama di data.js) -> judul artikel Wikipedia (en, lalu id)
WIKI = {
  "Alexander Agung": "Alexander the Great", "Julius Caesar": "Julius Caesar", "Genghis Khan": "Genghis Khan",
  "Napoleon Bonaparte": "Napoleon", "John D. Rockefeller Sr.": "John D. Rockefeller",
  "John D. Rockefeller Jr.": "John D. Rockefeller Jr.", "Adolf Hitler": "Adolf Hitler", "Mao Zedong": "Mao Zedong",
  "Sudono Salim": "Sudono Salim", "Eka Tjipta Widjaja": "Eka Tjipta Widjaja", "Soeharto": "Suharto",
  "Lee Kuan Yew": "Lee Kuan Yew", "Michael Hartono": "Michael Bambang Hartono", "Budi Hartono": "Robert Budi Hartono",
  "Prajogo Pangestu": "Prajogo Pangestu", "Putera Sampoerna": "Putera Sampoerna", "Low Tuck Kwong": "Low Tuck Kwong",
  "Anthony Salim": "Anthony Salim", "Aguan": "Sugianto Kusuma", "Prabowo Subianto": "Prabowo Subianto",
  "Hashim Djojohadikusumo": "Hashim Djojohadikusumo", "Tomy Winata": "Tomy Winata",
  "Achilles dan Perang Troya": "Trojan War", "Berdirinya Majapahit": "Majapahit",
  "Singapura merdeka": "Proclamation of Singapore", "Gerakan 30 September (G30S/PKI)": "30 September Movement",
  "Supersemar": "Supersemar", "Soeharto dilantik sebagai Pejabat Presiden": "Transition to the New Order",
  "Soeharto lengser": "Fall of Suharto",
  "Achmad Bakrie": "Achmad Bakrie", "William Soeryadjaya": "William Soeryadjaya", "Surya Wonowidjojo": "Surya Wonowidjojo",
  "Mochtar Riady": "Mochtar Riady", "Bob Hasan": "Bob Hasan", "Ciputra": "Ciputra", "Aburizal Bakrie": "Aburizal Bakrie",
  "Rachman Halim": "Rachman Halim", "Edwin Soeryadjaya": "Edwin Soeryadjaya", "Sukanto Tanoto": "Sukanto Tanoto",
  "Dato Sri Tahir": "Dato Sri Tahir", "Susilo Wonowidjojo": "Susilo Wonowidjojo", "James Riady": "James Riady",
  "Chairul Tanjung": "Chairul Tanjung", "Garibaldi Thohir": "Garibaldi Thohir", "Hary Tanoesoedibjo": "Hary Tanoesoedibjo",
  "HM Sampoerna didirikan": "Sampoerna", "Djarum didirikan": "Djarum", "Astra didirikan": "Astra International",
  "BCA berdiri": "Bank Central Asia", "Gudang Garam didirikan": "Gudang Garam", "Semburan lumpur Lapindo": "Sidoarjo mud flow",
  "Kerusuhan Mei 1998 dan BCA diambil alih negara": "May 1998 riots of Indonesia", "Asia Pulp & Paper berhenti membayar utang": "Asia Pulp & Paper",
  "Bogasari didirikan": "Bogasari",
  "Oei Tiong Ham": "Oei Tiong Ham", "VOC didirikan": "Dutch East India Company", 
  "Kian Gwan didirikan": "Kian Gwan", "Krisis utang Pertamina": "Ibnu Sutowo", "Toko Indomaret pertama dibuka": "Indomaret",
  "Mobil nasional Timor": "Timor (car)", "Indonesia ambil alih 51% saham Freeport": "Grasberg mine",
  "Gojek dan Tokopedia merger menjadi GoTo": "GoTo (Indonesian company)", "IPO Bukalapak": "Bukalapak", "IPO GoTo": "Gojek",
  "Sritex dinyatakan pailit": "Sritex", "Bank Century diselamatkan": "Bank Century", "Indomie pertama diproduksi": "Indomie Mi goreng",
  "Djoko Tjandra ditangkap": "Djoko Tjandra", "Raja Garuda Mas didirikan": "Royal Golden Eagle", "Barito Pacific didirikan": "Barito Pacific",
  "Para Group didirikan": "CT Corp", "Bank Mayapada didirikan": "Mayapada", "Bhakti Investama didirikan": "MNC Asia Holding",
  "CT Corp mengambil alih Carrefour Indonesia": "Transmart", "Bakrie & Brothers didirikan": "Bakrie Group",
  "Djoko Susanto": "Djoko Susanto", "Arifin Panigoro": "Arifin Panigoro", "Kartini Muljadi": "Kartini Muljadi",
  "Boenjamin Setiawan": "Boenjamin Setiawan", "Kalbe Farma didirikan": "Kalbe Farma", "RCTI, TV swasta pertama, diresmikan": "RCTI",
  "Alfa Toko Gudang Rabat berdiri": "Alfamart", "Wilmar didirikan": "Wilmar International", "Indosat dijual ke STT Singapura": "Indosat",
  "Tokopedia didirikan": "Tokopedia", "Gojek didirikan": "Gojek", "Bukalapak didirikan": "Bukalapak", "Traveloka didirikan": "Traveloka",
  "Danantara diluncurkan": "Danantara", "Bursa Efek Jakarta diaktifkan kembali": "Indonesia Stock Exchange",
   "Indocement didirikan": "Indocement",
  "First Pacific didirikan di Hong Kong": "First Pacific", "Lippo Bank lahir": "Lippo Group", "Cycle & Carriage menguasai Astra": "Jardine Cycle & Carriage",
  "Trans TV mengudara resmi": "Trans TV", "Bakrie membeli Kaltim Prima Coal": "Kaltim Prima Coal", "Blibli didirikan": "Blibli",
  "CT Corp membeli detik.com": "Detik.com", "Djarum membeli Como 1907": "Como 1907", "Indofood membeli Pinehill": "Indofood",
  "IPO Barito Renewables (BREN)": "Barito Renewables Energy", "Keluarga Soeryadjaya melepas Astra": "William Soeryadjaya",
  "Mochtar Riady memimpin BCA": "Mochtar Riady",
  "Eddy Kusnadi Sariaatmadja": "Eddy Kusnadi Sariaatmadja", "Jogi Hendra Atmadja": "Jogi Hendra Atmadja", "Murdaya Poo": "Murdaya Poo",
  "Peter Sondakh": "Peter Sondakh", "Theodore Rachmat": "Theodore Permadi Rachmat", "Sjamsul Nursalim": "Sjamsul Nursalim",
  "Wings didirikan di Surabaya": "Wings (Indonesian company)", "Mayora didirikan": "Mayora Indah", "Gajah Tunggal didirikan": "Gajah Tunggal",
  "Emtek didirikan": "Emtek", "Rajawali didirikan": "Rajawali Corpora", "Bentoel dijual ke British American Tobacco": "Bentoel Group",
  "Cosimo de' Medici": "Cosimo de' Medici", "Lorenzo de' Medici": "Lorenzo de' Medici", "Jakob Fugger": "Jakob Fugger",
  "Cornelius Vanderbilt": "Cornelius Vanderbilt", "Éleuthère Irénée du Pont": "Éleuthère Irénée du Pont", "Alfred Krupp": "Alfred Krupp",
  "André Oscar Wallenberg": "André Oscar Wallenberg", "Jamsetji Tata": "Jamsetji Tata", "Henry Ford": "Henry Ford", "Andrew Mellon": "Andrew Mellon",
  "Konspirasi Pazzi": "Pazzi conspiracy", "Fuggerei, perumahan sosial tertua, didirikan": "Fuggerei", "Grand Central Depot dibuka": "Grand Central Depot",
  "Hotel Taj Mahal dibuka di Bombay": "Taj Mahal Palace Hotel", "Ban berjalan pertama di pabrik Ford": "Highland Park Ford Plant", "Model T diluncurkan": "Ford Model T",
  "Luther menulis 95 Dalil": "Ninety-five Theses", "Du Pont membangun pabrik mesiu di Brandywine": "Eleutherian Mills",
}

def get(url, tries=5):
    for i in range(tries):
        time.sleep(2.5)
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == tries - 1: raise
            time.sleep(5 * (i + 1))

def summary(lang, title):
    try:
        return json.loads(get(f"https://{lang}.wikipedia.org/api/rest_v1/page/summary/" + urllib.parse.quote(title.replace(" ", "_"))))
    except Exception:
        return {}

def credit(fname):
    q = "https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=extmetadata&titles=" + urllib.parse.quote("File:" + fname)
    pages = json.loads(get(q))["query"]["pages"]
    info = next(iter(pages.values())).get("imageinfo")
    if not info: return None
    m = info[0]["extmetadata"]
    strip = lambda s: html.unescape(re.sub(r"<[^>]+>", "", s or "")).strip()
    lic = strip(m.get("LicenseShortName", {}).get("value"))
    ok = any(k in lic.lower() for k in ["public domain", "cc0", "cc by", "cc-by", "pd"])
    return {"artist": strip(m.get("Artist", {}).get("value"))[:120] or "Tidak diketahui", "license": lic, "ok": ok}

def fetch_one(key, title):
    src = None
    for lang in ("en",):
        s = summary(lang, title)
        u = (s.get("originalimage") or s.get("thumbnail") or {}).get("source", "")
        if "/wikipedia/commons/" in u:
            if "/thumb/" in u:
                src = re.sub(r"//thumb\.wikimedia\.org/", "//upload.wikimedia.org/", re.sub(r"/(\d+)px-", "/330px-", u))
            else:  # original file: ask for a standard 330px thumbnail instead
                m = re.match(r"(https://upload\.wikimedia\.org/wikipedia/commons/)([0-9a-f]/[0-9a-f]{2}/)([^/?]+)$", u)
                src = f"{m.group(1)}thumb/{m.group(2)}{m.group(3)}/330px-{m.group(3)}" + (".png" if m.group(3).lower().endswith(".svg") else "") if m else u
            break
    if not src:
        print("skip (tidak ada gambar Commons):", key); return
    fname = urllib.parse.unquote(re.search(r"/commons/(?:thumb/)?[0-9a-f]/[0-9a-f]{2}/([^/?]+)", src).group(1))
    c = credit(fname)
    if not c or not c["ok"]:
        print("skip (lisensi):", key, c and c["license"]); return
    try:
        im = Image.open(io.BytesIO(get(src))).convert("RGBA")
        bg = Image.new("RGBA", im.size, (255, 255, 255, 255)); bg.alpha_composite(im); im = bg.convert("RGB")
    except Exception as e:
        print("skip (unduh gagal):", key, e); return
    im.thumbnail((480, 600))
    slug = re.sub(r"[^a-z0-9]+", "-", key.lower()).strip("-")
    im.save(os.path.join(OUT, slug + ".jpg"), "JPEG", quality=82, optimize=True)
    manifest[key] = {"src": f"images/{slug}.jpg", "artist": c["artist"], "license": c["license"],
                     "page": "https://commons.wikimedia.org/wiki/File:" + urllib.parse.quote(fname.replace(" ", "_"))}
    print("ok:", key, "|", c["license"], flush=True)
    save()


def save():
  with open(os.path.join(OUT, "manifest.js"), "w") as f:
    f.write("// Dibuat oleh scripts/fetch_images.py. Foto dari Wikimedia Commons.\nwindow.IMAGES = " + json.dumps(manifest, ensure_ascii=False, indent=1) + ";\n")

manifest = {}
mf = os.path.join(OUT, "manifest.js")
if os.path.exists(mf):
    txt = open(mf).read()
    manifest = json.loads(txt[txt.index("{"):txt.rindex("}") + 1])
for key, title in WIKI.items():
    if key in manifest and os.path.exists(os.path.join(ROOT, manifest[key]["src"])):
        continue
    try:
        fetch_one(key, title)
    except Exception as e:
        print("skip (error):", key, e)

save()
print(len(manifest), "gambar")
