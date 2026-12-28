import { doc } from "./doc.js";
import { igt } from "./igt.js";
// Colore del vino per scheda: r rosso (predefinito), k rosato, b bianco, s spumante, a dolce o ossidativo.
const T = {
docg:"alta-langa:sk asti:s canelli:b erbaluce:bsa gavi:bs roero:rbs terre-alfieri:br franciacorta:sk oltrepo-mc:sk recioto-soave:a soave-superiore:b asolo:s conegliano:s colli-conegliano:bra fior-arancio:bsa recioto-gambellara:as lison:b ramandolo:a picolit:a rosazzo:b albana:ba pignoletto:bs chianti:rk vernaccia-sg:b jesi:b matelica:b offida:br cannellino:a frascati:b tullum:br fiano:bs greco-tufo:bs taburno:rk bombino-nero:k gallura:bsa",
eu:"champagne:sk chablis:b corton:rb corton-charlemagne:b montrachet:b meursault:b pouilly-fuisse:b bouzeron:b pessac:rb sauternes:a jurancon:ab condrieu:b hermitage:rb cdp:rb tavel:k bandol:rkb muscadet:b savennieres:b vouvray:bsa sancerre:brk pouilly-fume:b alsace-gc:b chateau-chalon:a rioja:rbk ribera:rkb rueda:b bierzo:rb rias-baixas:b valdeorras:br cava:sk jerez:ba manzanilla:b montilla:ba txakoli:b porto:ra douro:rbk vinho-verde:b dao:rb bairrada:rbs madeira:a setubal:a colares:rb mosel:ba rheingau:b rheinhessen:br pfalz:br nahe:b franken:b baden:rb wachau:b kamptal:b weinviertel:b ruster:a sudsteiermark:b wiener-gs:b tokaj:ba santorini:ba samos:a lavaux:b brda:br cotnari:a",
};
export const toni = Object.fromEntries(Object.entries(T).flatMap(([d, v]) => v.split(" ").map(x => { const [id, t] = x.split(":"); return [`${d}-${id}`, t]; })));
const altri = new Map([...doc, ...igt].map(s => [s.id, s.colori]));
export const tonoDi = id => toni[id] ?? altri.get(id) ?? "r";
