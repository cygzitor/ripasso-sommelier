import { docg } from "./docg.js";
import { europa } from "./europa.js";
import { teoria } from "./teoria.js";

export const DECKS = { docg: "DOCG italiane", europa: "Denominazioni europee", teoria: "Classificazioni e norme" };
export const schede = [
  ...docg.map(s => ({ ...s, deck: "docg" })),
  ...europa.map(s => ({ ...s, deck: "europa" })),
];

// Gli id delle carte sono la chiave dei progressi salvati: non vanno cambiati.
function carteDi(s) {
  const c = (k, tema, q, a) => ({ id: `${s.id}:${k}`, scheda: s.id, deck: s.deck, gruppo: s.gruppo, titolo: s.nome, tema, q, a });
  const out = [
    s.deck === "docg"
      ? c("zona", "Zona", "In quale regione e zona si produce?", `${s.gruppo}\n${s.zona}`)
      : c("zona", "Zona", "In quale Paese e zona si produce?", `${s.gruppo}\n${s.zona}`),
    c("vitigni", "Vitigni", "Quali vitigni?", s.vitigni),
    c("tipi", "Tipologie", "Quali tipologie o quale stile?", s.tipologie),
  ];
  if (s.affinamento) out.push(c("affinamento", "Affinamento", "Qual è l'affinamento minimo?", s.affinamento));
  s.extra.forEach(([q, a], i) => out.push({ ...c("x" + i, "Approfondimento", q, a), titolo: null }));
  return out;
}

export const carte = [
  ...schede.flatMap(carteDi),
  ...teoria.map(t => ({ id: t.id, scheda: null, deck: "teoria", gruppo: "Teoria", titolo: null, tema: "Teoria", q: t.q, a: t.a })),
];
