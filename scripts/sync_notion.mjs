// Ambil isi dua database Notion "Random Timeline" lalu tulis notion-data.js untuk webapp.
// Pakai: NOTION_TOKEN=secret_xxx node scripts/sync_notion.mjs
import { writeFileSync } from "node:fs";

const TOKEN = process.env.NOTION_TOKEN;

const DBS = [
  { id: "72e14e23a2044f01a17f49365aefa6ba", ancient: true },  // Ancient Timeline (BCE/BC/SM)
  { id: "88e898b4dbd045bba2d795e110d2dd87", ancient: false }  // Timeline (AD, CE, M)
];

const text = p => (p?.title || p?.rich_text || []).map(t => t.plain_text).join("").trim();
const sel = p => p?.select?.name || "";

// "356 BC" -> "-356"; "1250 - 1180 BC" -> ["-1250", "-1180"]; "44 AD" -> "44"
export const parseYear = raw => {
  const s = String(raw || "").replace(/\s+/g, " ").trim();
  const bc = /\b(bc|bce|sm)\b/i.test(s);
  const nums = (s.match(/\d+/g) || []).map(Number);
  if (!nums.length) return null;
  const f = n => String(bc ? -n : n);
  return { date: f(nums[0]), end: nums[1] ? f(nums[1]) : null, approx: /c\.|ca\.|sekitar|~|±/i.test(s) || !!nums[1] };
};

async function query(id) {
  const rows = [];
  let cursor;
  do {
    const r = await fetch(`https://api.notion.com/v1/databases/${id}/query`, {
      method: "POST",
      headers: { Authorization: `Bearer ${TOKEN}`, "Notion-Version": "2022-06-28", "Content-Type": "application/json" },
      body: JSON.stringify(cursor ? { start_cursor: cursor, page_size: 100 } : { page_size: 100 })
    });
    if (!r.ok) throw new Error(`Notion ${r.status}: ${await r.text()}`);
    const j = await r.json();
    rows.push(...j.results);
    cursor = j.has_more ? j.next_cursor : null;
  } while (cursor);
  return rows;
}

const PRIVATE = /^(mum|mom|mama|ibu|nyokap|bokap|papa|dad|ayah)\b/i;

export function toRow(page, ancient) {
  const p = page.properties;
  const title = text(p.Event);
  if (!title) return null;
  let date, end = null, approx = false;
  if (ancient) {
    const y = parseYear(text(p.Year));
    if (!y) return null;
    ({ date, end, approx } = y);
  } else {
    const d = p.Date?.date;
    if (!d?.start) return null;
    date = d.start.slice(0, 10);
    end = d.end ? d.end.slice(0, 10) : null;
  }
  return {
    id: page.id.replace(/-/g, ""),
    title, date, end, approx,
    facts: text(p.Fakta).split("\n").map(s => s.trim()).filter(Boolean),
    region: sel(p.Wilayah), field: sel(p.Bidang), note: text(p.Catatan),
    personal: !!p.Pribadi?.checkbox,
    sources: [p.Sumber?.url || "", text(p.Sumber)].join(" ").match(/https?:\/\/\S+/g)?.filter((u, i, a) => a.indexOf(u) === i) || []
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  if (!TOKEN) { console.error("NOTION_TOKEN belum diisi"); process.exit(1); }
  const out = [];
  for (const db of DBS) for (const page of await query(db.id)) {
    const row = toRow(page, db.ancient);
    // situs ini publik: baris pribadi (centang Pribadi, bidang Pribadi, atau keluarga sendiri) tidak ikut diunggah
    if (row && !row.personal && row.field !== "Pribadi" && !PRIVATE.test(row.title)) out.push(row);
  }
  out.sort((a, b) => a.id.localeCompare(b.id));
  writeFileSync(new URL("../notion-data.js", import.meta.url),
    "// Dibuat otomatis oleh scripts/sync_notion.mjs dari database Notion. Jangan diedit manual.\nwindow.NOTION_ROWS = " + JSON.stringify(out, null, 1) + ";\n");
  console.log(`${out.length} baris dari Notion`);
}
