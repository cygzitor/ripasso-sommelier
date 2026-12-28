import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { review, streak, addDays, isDue } from "../docs/srs.js";
import { note, noteCarte } from "../docs/data/note.js";
import { toni } from "../docs/data/toni.js";
import { normalize } from "../docs/store.js";
import { carte, schede, approfondimento } from "../docs/data/cards.js";
import { produttori, avvisi } from "../docs/data/produttori.js";
import { premi } from "../docs/data/premi.js";

test("gli intervalli crescono quando la carta viene ricordata", () => {
  let s, day = "2026-01-01"; const iv = [];
  for (let i = 0; i < 6; i++) { s = review(s, "bene", day); iv.push(s.interval); day = s.due; }
  assert.deepEqual(iv, [1, 4, 10, 25, 63, 158]);
});
test("una carta dimenticata torna oggi e riparte", () => {
  let s = review(review(undefined, "bene", "2026-01-01"), "bene", "2026-01-02");
  s = review(s, "no", "2026-01-06");
  assert.equal(s.lapses, 1); assert.ok(isDue(s, "2026-01-06"));
  assert.equal(review(s, "bene", "2026-01-06").interval, 1);
});
test("date a cavallo di anno e ora legale", () => {
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(addDays("2026-03-28", 2), "2026-03-30");
});
test("la serie vale anche se oggi non si è ancora studiato", () => {
  assert.equal(streak({ "2026-01-01": {}, "2026-01-02": {} }, "2026-01-03"), 2);
  assert.equal(streak({ "2026-01-01": {} }, "2026-01-03"), 0);
});
test("il backup scarta dati estranei", () => {
  assert.throws(() => normalize({ a: 1 }));
  assert.deepEqual(normalize({ v: 1, cards: { x: { due: "<b>" } } }).cards, {});
});
test("dati completi e id univoci", () => {
  assert.equal(new Set(carte.map(c => c.id)).size, carte.length);
  for (const c of carte) assert.ok(c.q && c.a, c.id);
  assert.equal(schede.filter(s => s.deck === "docg").length, 79);
  assert.equal(schede.filter(s => s.deck === "doc").length, 332);
  assert.equal(schede.filter(s => s.deck === "igt").length, 111);
  for (const s of schede) assert.ok(carte.some(c => c.scheda === s.id), s.id);
});
test("ogni carta ha un approfondimento", () => {
  for (const c of carte) { const f = approfondimento(c); assert.ok(f.testi.length || f.termini.length || f.altro.length, c.id); assert.ok(f.testi.every(Boolean), c.id); }
});
test("le note si riferiscono a carte esistenti", () => {
  const ids = new Set(carte.map(c => c.id)), s = new Set(schede.map(x => x.id));
  for (const id in noteCarte) assert.ok(ids.has(id), id);
  for (const id in note) assert.ok(s.has(id), id);
});
test("i colori si riferiscono a schede esistenti", () => {
  const s = new Set(schede.map(x => x.id));
  for (const id in toni) { assert.ok(s.has(id), id); assert.match(toni[id], /^[rkbsa]+$/); }
});
test("i mazzi nuovi sono spenti per chi aggiorna e non toccano le altre scelte", () => {
  const { decks } = normalize({ v: 1, cards: {}, settings: { decks: { docg: true, europa: false, teoria: true } } }).settings;
  assert.deepEqual(decks, { docg: true, doc: false, igt: false, europa: false, teoria: true });
});
test("note, produttori e premi appartengono a schede esistenti e restano fuori dalle carte", () => {
  const ids = new Set(schede.map(s => s.id));
  for (const id of [...Object.keys(note), ...Object.keys(produttori), ...Object.keys(avvisi), ...Object.keys(premi)]) assert.ok(ids.has(id), id);
  for (const s of schede) assert.equal(note[s.id]?.length, 2, s.id);
  for (const c of carte) { const a = approfondimento(c); assert.ok(a.testi.length || a.termini.length, c.id); }
  for (const id of ids) if (id.startsWith("docg-")) assert.ok(produttori[id], `${id} senza produttori`);
  for (const p of Object.values(produttori)) assert.ok(p.length && p.every(Boolean));
  for (const p of Object.values(premi).flat()) assert.ok(p.length === 2 && p.every(Boolean), p);
  assert.equal(carte.length, 1971);
});
test("DOC e IGT hanno regioni e colori validi", () => {
  const regioni = new Set(schede.filter(s => s.deck === "docg").flatMap(s => s.gruppo.split(" / ")).concat("Liguria", "Molise", "Trentino-Alto Adige", "Valle d'Aosta"));
  for (const s of schede.filter(s => s.colori)) {
    assert.ok(s.gruppo.split(" / ").every(g => regioni.has(g)), s.id);
    assert.match(s.colori, /^[rkbsa]+$/);
  }
});
test("il service worker salva tutti i file dell'app", () => {
  const sw = readFileSync("docs/sw.js", "utf8");
  for (const f of readdirSync("docs", { recursive: true }))
    if (/\.(js|css|html|png|webmanifest|woff2)$/.test(f) && f !== "sw.js") assert.ok(sw.includes(`"${f}"`), f);
});
