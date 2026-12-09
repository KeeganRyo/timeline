import json, sys, os, re, importlib
from PIL import Image
sys.path.insert(0, "/home/user/timeline/scripts")
A = importlib.import_module(sys.argv[1]).A
reject = set(json.loads(sys.argv[2]))
st = json.load(open("/tmp/claude-0/s/822972302289/scratchpad/leads/leads.json"))
mf = "/home/user/timeline/images/manifest.js"; txt = open(mf).read()
man = json.loads(txt[txt.index("{"):txt.rindex("}") + 1])
n = 0
for k, t in A.items():
    if k in reject or k in man: continue
    f = st["lead"].get(t); inf = st["info"].get(f) if f else None
    if not inf or not inf.get("local"): continue
    im = Image.open(inf["local"]); im.thumbnail((480, 600))
    name = re.sub(r"[^a-z0-9]+", "-", k.lower()).strip("-") + ".jpg"
    im.save(os.path.join("/home/user/timeline/images", name), "JPEG", quality=82, optimize=True)
    man[k] = {"src": "images/" + name, "artist": inf["artist"], "license": inf["license"], "page": inf["page"]}; n += 1
open(mf, "w").write("// Dibuat oleh scripts/fetch_images.py. Foto dari Wikimedia Commons.\nwindow.IMAGES = " + json.dumps(man, ensure_ascii=False, indent=1) + ";\n")
print(n, "dipasang;", len(man), "total")
