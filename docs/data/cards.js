import { docg } from "./docg.js";
import { doc } from "./doc.js";
import { igt } from "./igt.js";
import { europa } from "./europa.js";
import { teoria } from "./teoria.js";
import { note, noteCarte, glossario } from "./note.js";

export const DECKS = { docg: "DOCG italiane", doc: "DOC italiane", igt: "IGT italiane", europa: "Denominazioni europee", teoria: "Classificazioni e norme" };
export const schede = [
  ...docg.map(s => ({ ...s, deck: "docg" })),
  ...doc.map(s => ({ ...s, deck: "doc" })),
  ...igt.map(s => ({ ...s, deck: "igt" })),
  ...europa.map(s => ({ ...s, deck: "europa" })),
];

// Gli id delle carte sono la chiave dei progressi salvati: non vanno cambiati.
function carteDi(s) {
  const c = (k, tema, q, a, aiuto = "") => ({ id: `${s.id}:${k}`, scheda: s.id, deck: s.deck, gruppo: s.gruppo, titolo: s.nome, tema, q, a, aiuto });
  const out = [];
  // Per "Puglia" o "Veneto" la domanda sulla zona sarebbe ovvia: si chiedono le altre IGT della regione.
  if (s.deck === "igt" && s.nome.split(" / ")[0] === s.gruppo) {
    const altre = igt.filter(x => x !== s && x.nome !== s.nome && x.gruppo.split(" / ").includes(s.gruppo)).map(x => x.nome.split(" / ")[0]);
    out.push(c("altre", "IGT della regione", "Quali altre IGT si producono in questa regione?", altre.join(", ") || "Nessuna: è l'unica IGT della regione"));
  } else out.push(c("zona", "Zona", `In quale ${s.deck === "europa" ? "Paese" : "regione"} e zona si produce?`, `${s.gruppo}\n${s.zona}`));
  if (!s.liberi) out.push(c("vitigni", "Vitigni", "Quali vitigni?", s.vitigni));
  if (s.tipologie) out.push(
    s.deck !== "europa"
      ? c("tipi", "Versioni", "Quali vini si possono produrre con questo nome?", s.tipologie, "Pensa a colore, dolcezza, bollicine e menzioni come Riserva o Superiore.")
      : c("tipi", "Tipo di vino", "Che tipo di vino è?", s.tipologie, "Pensa a colore, dolcezza e metodo: tranquillo, spumante, fortificato."));
  if (s.affinamento) out.push(c("affinamento", "Affinamento", "Qual è l'affinamento minimo?", s.affinamento));
  s.extra.forEach(([q, a], i) => out.push({ ...c("x" + i, "Approfondimento", q, a), titolo: null }));
  return out;
}

export const carte = [
  ...schede.flatMap(carteDi),
  ...teoria.map(t => ({ id: t.id, scheda: null, deck: "teoria", gruppo: "Teoria", titolo: null, tema: "Teoria", q: t.q, a: t.a })),
];

/** Testo del pulsante "Approfondisci": spiegazione, termini tecnici, resto della scheda. */
export function approfondimento(carta) {
  const s = schede.find(x => x.id === carta.scheda), tipo = carta.id.split(":")[1];
  if (!s) return { testi: [noteCarte[carta.id]].filter(Boolean), termini: [], altro: [] };
  const [zona, vino] = note[s.id] ?? [];
  const testi = { zona: s.liberi ? [zona, vino] : [zona], vitigni: [vino], tipi: [], affinamento: [vino] }[tipo] ?? [noteCarte[carta.id] ?? (zona && `${zona} ${vino}`)];
  const termini = tipo === "tipi" || tipo === "affinamento" ? glossario.filter(([re]) => re.test(carta.a)).map(([, n, d]) => [n, d]) : [];
  if (tipo === "tipi" && !termini.length) testi.push(vino);
  const altro = [["zona", "Zona", `${s.gruppo}: ${s.zona}`], ["vitigni", "Vitigni", s.vitigni], ["tipi", "Versioni", s.tipologie], ["affinamento", "Affinamento minimo", s.affinamento]]
    .filter(([k, , v]) => v && k !== tipo).map(([, n, v]) => [n, v]);
  return { testi: testi.filter(Boolean), termini, altro };
}
