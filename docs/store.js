const KEY = "ripasso-sommelier";
const vuoto = () => ({ v: 1, cards: {}, log: {}, notes: {}, settings: { newPerDay: 15, decks: { docg: true, doc: false, igt: false, europa: true, teoria: true } } });
const isObj = x => !!x && typeof x === "object" && !Array.isArray(x);
const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** Ricostruisce uno stato valido; lancia un errore se il contenuto non è un backup dell'app. */
export function normalize(raw) {
  if (!isObj(raw) || raw.v !== 1 || !isObj(raw.cards)) throw new Error("Il file non è un backup di Ripasso Sommelier.");
  const s = vuoto();
  for (const [id, c] of Object.entries(raw.cards))
    if (isObj(c) && DAY.test(c.due) && [c.ease, c.interval, c.reps].every(Number.isFinite))
      s.cards[id] = { ease: c.ease, interval: c.interval, reps: c.reps, lapses: Number(c.lapses) || 0, due: c.due, last: DAY.test(c.last) ? c.last : c.due };
  if (isObj(raw.log)) for (const [d, l] of Object.entries(raw.log))
    if (DAY.test(d) && isObj(l)) s.log[d] = { n: Number(l.n) || 0, ok: Number(l.ok) || 0, nuove: Number(l.nuove) || 0 };
  if (isObj(raw.notes)) for (const [id, t] of Object.entries(raw.notes)) if (typeof t === "string") s.notes[id] = t;
  const st = isObj(raw.settings) ? raw.settings : {};
  if (Number.isFinite(st.newPerDay)) s.settings.newPerDay = Math.min(200, Math.max(0, Math.round(st.newPerDay)));
  if (isObj(st.decks)) for (const d in s.settings.decks) if (typeof st.decks[d] === "boolean") s.settings.decks[d] = st.decks[d];
  return s;
}

export function load() {
  const t = localStorage.getItem(KEY);
  if (!t) return vuoto();
  try { return normalize(JSON.parse(t)); }
  catch {
    // Conserva i dati illeggibili invece di sovrascriverli al prossimo salvataggio.
    localStorage.setItem(`${KEY}-illeggibile-${Date.now()}`, t);
    return vuoto();
  }
}
export function save(s) { localStorage.setItem(KEY, JSON.stringify(s)); }
