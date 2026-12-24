// Foto untuk Today's Read: mencari kandidat berlisensi bebas di Wikimedia Commons, dan foto cadangan per topik.
// Pemilihan fotonya sendiri (Claude melihat gambarnya) ada di draft.mjs. File ini tidak memakai paket apa pun.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
// foto cadangan yang sudah dilihat dan dicek manusia: dipakai kalau pencarian gagal atau tidak ada yang cocok
export const LIBRARY = JSON.parse(readFileSync(join(HERE, "photos.json"), "utf8"));

const API = "https://commons.wikimedia.org/w/api.php";
// Wikimedia meminta program otomatis mencantumkan kontak dan bisa menolak (429) kalau tidak ada. Isi variabel repo WIKIMEDIA_CONTACT
// (misalnya alamat situs) kalau mau; tanpa itu script tetap jalan dan memakai foto cadangan saat ditolak.
const HEAD = { headers: { "User-Agent": `random-timeline/1.0 (${process.env.WIKIMEDIA_CONTACT || "personal project"})` } };
const wait = ms => new Promise(r => setTimeout(r, ms));
const strip = s => String(s || "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, " ").trim();
export const FREE = /^(CC0|CC BY(-SA)? \d|Public domain)/; // boleh dipakai ulang dan dipotong, dengan kredit

// satu permintaan pada satu waktu, dengan jeda: Wikimedia menolak permintaan yang terlalu rapat
async function get(url, tries = 4) {
  let last = "";
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { ...HEAD, signal: AbortSignal.timeout(20000) });
      if (r.ok) return r;
      last = `HTTP ${r.status}`;
      if (r.status !== 429 && r.status < 500) break;
      await wait(Math.min(Math.max(+r.headers.get("retry-after") || 0, 10), 60) * 1000);
    } catch (e) { last = e.message; await wait(5000); }
  }
  throw new Error(`${new URL(url).hostname}: ${last}`);
}

async function search(q) {
  const u = `${API}?${new URLSearchParams({ action: "query", format: "json", generator: "search", gsrnamespace: "6", gsrsearch: q, gsrlimit: "15", prop: "imageinfo", iiprop: "url|size|mime|extmetadata", iiurlwidth: "960" })}`;
  for (let i = 0; i < 4; i++) {
    const j = await (await get(u)).json();
    if (!j.error) return Object.values((j.query && j.query.pages) || {}).sort((a, b) => a.index - b.index);
    await wait(8000); // "Search is currently too busy"
  }
  return [];
}

// kandidat: foto JPEG mendatar, cukup besar, lisensi bebas. Maksimal n, bergiliran dari tiap kata kunci supaya beragam
export async function findCandidates(queries, n = 6) {
  const lists = [];
  for (const q of queries.slice(0, 4)) {
    try {
      lists.push((await search(q)).map(p => {
        const i = (p.imageinfo || [])[0]; if (!i || i.mime !== "image/jpeg" || i.width < 960) return null;
        const r = i.width / i.height, m = i.extmetadata || {}, license = strip(m.LicenseShortName && m.LicenseShortName.value);
        if (r < 1.2 || r > 2.2 || !FREE.test(license) || !/\/960px-/.test(i.thumburl || "")) return null;
        return {
          title: p.title.replace(/^File:/, ""), license, page: i.descriptionurl,
          artist: strip(m.Artist && m.Artist.value).slice(0, 60) || "Wikimedia Commons",
          about: strip(m.ImageDescription && m.ImageDescription.value).slice(0, 240), date: strip(m.DateTimeOriginal && m.DateTimeOriginal.value).slice(0, 30),
          url: i.thumburl.replace("//thumb.wikimedia.org/", "//upload.wikimedia.org/").split("?")[0],
        };
      }).filter(Boolean));
    } catch (e) { console.error(`Cari foto "${q}": ${e.message}`); }
    await wait(3000);
  }
  const out = [], seen = new Set();
  for (let i = 0; out.length < n && lists.some(l => l.length > i); i++) for (const l of lists) if (l[i] && !seen.has(l[i].title) && out.length < n) { seen.add(l[i].title); out.push(l[i]); }
  // ambil gambarnya (960px, juga yang nanti dipakai di app); yang gagal dilewati
  const got = []; let fails = 0;
  for (const c of out) {
    try { c.data = Buffer.from(await (await get(c.url, 2)).arrayBuffer()); if (c.data.length > 5000 && c.data.length < 1.5e6 && c.data[0] === 0xff && c.data[1] === 0xd8) got.push(c); }
    catch (e) { console.error(`Ambil foto "${c.title}": ${e.message}`); if (++fails >= 2) break; } // ditolak dua kali: berhenti, jangan memaksa
    await wait(4000);
  }
  return got;
}

// foto cadangan sesuai topik; kalau baru saja dipakai di berita sebelumnya, ambil foto lain dari topik yang sama atau topik umum
export function fromLibrary(topic, recentSrc = []) {
  const pool = [...LIBRARY.filter(p => p.topic === topic), ...LIBRARY.filter(p => p.topic === "umum"), ...LIBRARY].filter(p => existsSync(join(HERE, "..", "..", p.src)));
  const { src, alt, artist, license, page } = pool.find(p => !recentSrc.includes(p.src)) || pool[0];
  return { src, alt, artist, license, page };
}
