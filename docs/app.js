import { carte, schede, DECKS, approfondimento } from "./data/cards.js";
import { review, isDue, level, streak, dayKey, addDays } from "./srs.js";
import { note } from "./data/note.js";
import { load, save, normalize } from "./store.js";

let state = load();
let sessione = null; // { coda, libera, viste, ok, girata, totale }
const app = document.getElementById("app");
const nav = document.getElementById("nav");
const perId = new Map(schede.map(s => [s.id, s]));
const filtro = { testo: "", deck: "docg", gruppo: "" };

const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const piega = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const conta = (n, uno, tanti) => `${n} ${n === 1 ? uno : tanti}`;

function avvisa(msg) {
  document.querySelector(".toast")?.remove();
  const d = document.createElement("div");
  d.className = "toast"; d.setAttribute("role", "status"); d.textContent = msg;
  document.body.append(d);
  setTimeout(() => d.remove(), 5000);
}
function salva() {
  try { save(state); return true; }
  catch { avvisa("Salvataggio non riuscito: memoria del telefono piena o bloccata. Esporta un backup."); return false; }
}
function mescola(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

const attive = () => carte.filter(c => state.settings.decks[c.deck]);
function programma() {
  const oggi = dayKey(), tutte = attive();
  const scadute = tutte.filter(c => isDue(state.cards[c.id], oggi));
  const restano = Math.max(0, state.settings.newPerDay - (state.log[oggi]?.nuove ?? 0));
  // Le nuove arrivano a caso tra tutte, così ogni giorno tocca zone diverse.
  const nuove = mescola(tutte.filter(c => !state.cards[c.id])).slice(0, restano);
  return { scadute, nuove };
}
function barra(cs) {
  const n = [0, 0, 0]; cs.forEach(c => n[level(state.cards[c.id])]++);
  const p = x => (100 * x / (cs.length || 1)).toFixed(1);
  return `<div class="bar" role="img" aria-label="${n[2]} consolidate, ${n[1]} in apprendimento, ${n[0]} da iniziare"><i style="width:${p(n[2])}%"></i><i style="width:${p(n[1])}%"></i></div>`;
}

function inizia(coda, libera = false) {
  if (!coda.length) return;
  sessione = { coda, libera, viste: 0, ok: 0, girata: false, totale: coda.length };
  location.hash = "studio";
}

const viste = {
  oggi() {
    const { scadute, nuove } = programma(), tot = scadute.length + nuove.length;
    const serie = streak(state.log, dayKey()), fatto = state.log[dayKey()];
    const prossima = attive().map(c => state.cards[c.id]?.due).filter(Boolean).sort()[0];
    app.innerHTML = `<h1>Ripasso di oggi</h1>
    <section class="panel">${tot ? `
      <div class="duo"><div><div class="big">${scadute.length}</div>da ripassare</div><div><div class="big">${nuove.length}</div>nuove</div></div>
      <button class="primary" id="via">Inizia il ripasso</button>` : `
      <p><b>Per oggi hai finito.</b></p><p class="mute">${prossima ? `Prossimo ripasso: ${dataIt(prossima)}.` : "Attiva un argomento qui sotto o aumenta le carte nuove al giorno nelle impostazioni."}</p>`}
    </section>
    <p class="mute" style="margin-top:14px">${fatto ? `Oggi: ${conta(fatto.n, "risposta", "risposte")}. ` : ""}${serie ? `Studi da ${conta(serie, "giorno", "giorni")} di fila.` : ""}</p>
    <h2>Argomenti</h2>
    ${Object.entries(DECKS).map(([d, nome]) => `<label class="row" style="border:0;padding-bottom:0"><span>${nome}</span><input type="checkbox" data-deck="${d}" ${state.settings.decks[d] ? "checked" : ""}></label>${barra(carte.filter(c => c.deck === d))}`).join("")}`;
    document.getElementById("via")?.addEventListener("click", () => inizia([...mescola(scadute), ...nuove]));
    app.querySelectorAll("[data-deck]").forEach(i => i.onchange = () => { state.settings.decks[i.dataset.deck] = i.checked; salva(); viste.oggi(); });
  },

  studio() {
    if (!sessione) { location.replace("#oggi"); return; }
    const s = sessione, c = s.coda[0];
    if (!c) {
      app.innerHTML = `<h1>Sessione conclusa</h1><section class="panel"><p>${conta(s.totale, "carta completata", "carte completate")}, ${s.ok} ricordate al primo colpo.</p><button class="primary" id="fine">Torna a oggi</button></section>`;
      document.getElementById("fine").onclick = esci; return;
    }
    const oggi = dayKey(), st = state.cards[c.id], fissa = s.libera && st && !isDue(st, oggi);
    const quando = g => {
      if (g === "no") return "a breve";
      if (fissa) return "invariata";
      return conta(review(st, g, oggi).interval, "giorno", "giorni");
    };
    app.innerHTML = `<div class="study"><div class="top"><span class="mute">${s.coda.length === 1 ? "Ultima carta" : `${s.coda.length} carte rimaste`}</span><button id="esci">Interrompi</button></div>
      <section class="panel flash"><span class="mute">${esc(c.tema)}</span>
      ${c.titolo ? `<h1>${esc(c.titolo)}</h1><p class="q">${esc(c.q)}</p>` : `<h1 style="font-size:1.4rem">${esc(c.q)}</h1>`}
      ${c.aiuto && !s.girata ? `<p class="mute">${esc(c.aiuto)}</p>` : ""}
      ${s.girata ? `<div class="answer" tabindex="-1">${esc(c.a)}</div>
        <button id="focus" aria-expanded="${!!s.focus}" aria-controls="dettagli">${s.focus ? "Chiudi" : "Approfondisci"}</button>
        ${s.focus ? `<div id="dettagli">${focusHtml(c)}</div>` : ""}` : ""}</section>
      ${s.girata ? `<div class="grades">${[["no", "Non la so"], ["difficile", "Difficile"], ["bene", "Bene"], ["facile", "Facile"]].map(([g, t]) => `<button data-g="${g}">${t}<small>${quando(g)}</small></button>`).join("")}</div>` : `<button class="primary" id="gira">Mostra la risposta</button>`}</div>`;
    document.getElementById("esci").onclick = esci;
    const gira = document.getElementById("gira");
    if (gira) { gira.onclick = () => { s.girata = true; viste.studio(); }; gira.focus({ preventScroll: true }); }
    else {
      const f = document.getElementById("focus");
      f.onclick = () => { s.focus = !s.focus; viste.studio(); document.getElementById("focus").focus({ preventScroll: true }); if (s.focus) document.getElementById("focus").scrollIntoView({ block: "start" }); };
      app.querySelector(".answer").focus({ preventScroll: true });
    }
    app.querySelectorAll("[data-g]").forEach(b => b.onclick = () => rispondi(b.dataset.g));
  },

  schede() {
    app.innerHTML = `<h1>Schede</h1><div class="filters">
      <input type="search" id="cerca" placeholder="Nome, zona o vitigno" aria-label="Cerca per nome, zona o vitigno" value="${esc(filtro.testo)}">
      <select id="deck" aria-label="Argomento"><option value="docg">DOCG italiane</option><option value="europa">Denominazioni europee</option></select>
      <select id="gruppo" aria-label="Regione o Paese"></select></div><div id="lista"></div>`;
    const deck = document.getElementById("deck"), gruppo = document.getElementById("gruppo");
    const gruppi = () => {
      const g = [...new Set(schede.filter(s => s.deck === filtro.deck).flatMap(s => s.gruppo.split(" / ")))];
      gruppo.innerHTML = `<option value="">${filtro.deck === "docg" ? "Tutte le regioni" : "Tutti i Paesi"}</option>` + g.map(x => `<option>${x}</option>`).join("");
      gruppo.value = filtro.gruppo;
    };
    const lista = () => {
      const t = piega(filtro.testo.trim());
      const r = schede.filter(s => s.deck === filtro.deck && (!filtro.gruppo || s.gruppo.split(" / ").includes(filtro.gruppo)) && piega(`${s.nome} ${s.gruppo} ${s.zona} ${s.vitigni}`).includes(t));
      const ids = new Set(r.map(s => s.id)), cs = carte.filter(c => ids.has(c.scheda));
      document.getElementById("lista").innerHTML = r.length
        ? `<button id="libera" style="width:100%">Ripassa queste ${conta(cs.length, "carta", "carte")}</button>${r.map(s => `<a class="row" href="#scheda/${s.id}"><span>${esc(s.nome)}</span><span>${esc(s.gruppo === "Veneto / Friuli-Venezia Giulia" ? "Veneto/FVG" : s.gruppo)}</span></a>`).join("")}`
        : `<p class="mute">Nessuna scheda corrisponde. Prova con un vitigno o cambia argomento.</p>`;
      document.getElementById("libera")?.addEventListener("click", () => inizia(mescola(cs), true));
    };
    deck.value = filtro.deck; gruppi(); lista();
    deck.onchange = () => { filtro.deck = deck.value; filtro.gruppo = ""; gruppi(); lista(); };
    gruppo.onchange = () => { filtro.gruppo = gruppo.value; lista(); };
    document.getElementById("cerca").oninput = e => { filtro.testo = e.target.value; lista(); };
  },

  scheda(id) {
    const s = perId.get(id);
    if (!s) { location.replace("#schede"); return; }
    const cs = carte.filter(c => c.scheda === id);
    const voci = [[s.deck === "docg" ? "Regione" : "Paese", s.gruppo], ["Zona", s.zona], ["Vitigni", s.vitigni], ["Tipologie", s.tipologie], ["Affinamento minimo", s.affinamento], ...s.extra].filter(v => v[1]);
    app.innerHTML = `<p><a class="btn" style="display:inline-block;text-decoration:none" href="#schede">Tutte le schede</a></p><h1>${esc(s.nome)}</h1>
      <dl>${voci.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl><h2>Da sapere</h2>${note[id].map(t => `<p>${esc(t)}</p>`).join("")}${barra(cs)}
      <button class="primary" id="libera">Ripassa questa scheda</button>
      <h2><label for="nota">I miei appunti</label></h2><textarea id="nota" rows="5" placeholder="Produttori, annate, assaggi, correzioni">${esc(state.notes[id] ?? "")}</textarea>`;
    document.getElementById("libera").onclick = () => inizia(mescola(cs), true);
    document.getElementById("nota").oninput = e => { if (e.target.value.trim()) state.notes[id] = e.target.value; else delete state.notes[id]; salva(); };
  },

  progressi() {
    const oggi = dayKey(), n = [0, 0, 0]; carte.forEach(c => n[level(state.cards[c.id])]++);
    let tot = 0, ok = 0; for (let i = 0; i < 30; i++) { const l = state.log[addDays(oggi, -i)]; if (l) { tot += l.n; ok += l.ok; } }
    const validi = new Set(attive().map(c => c.id));
    const sett = Array.from({ length: 7 }, (_, i) => { const g = addDays(oggi, i); return [g, Object.entries(state.cards).filter(([id, s]) => validi.has(id) && (i ? s.due === g : s.due <= g)).length]; });
    const deboli = carte.filter(c => (state.cards[c.id]?.lapses ?? 0) >= 2).sort((a, b) => state.cards[b.id].lapses - state.cards[a.id].lapses).slice(0, 30);
    const gruppi = [...new Set(carte.map(c => c.gruppo))];
    app.innerHTML = `<h1>Progressi</h1><section class="panel">${barra(carte)}
      <div class="row"><span>Consolidate</span><span>${n[2]}</span></div><div class="row"><span>In apprendimento</span><span>${n[1]}</span></div><div class="row" style="border:0"><span>Da iniziare</span><span>${n[0]}</span></div></section>
      <p class="mute" style="margin-top:12px">Una carta è consolidata quando torna dopo almeno 21 giorni.${tot ? ` Negli ultimi 30 giorni hai ricordato il ${Math.round(100 * ok / tot)}% delle risposte (${tot}).` : ""}</p>
      <h2>Ripassi dei prossimi 7 giorni</h2><div class="week">${sett.map(([g, x]) => `<div><small class="mute">${new Date(g + "T12:00").toLocaleDateString("it", { weekday: "short" })}</small><b>${x}</b></div>`).join("")}</div>
      ${deboli.length ? `<h2>Carte che dimentichi spesso</h2><button id="deboli" class="primary">Ripassa ${conta(deboli.length, "carta difficile", "carte difficili")}</button>` : ""}
      <h2>Per regione e Paese</h2>${gruppi.map(g => { const cs = carte.filter(c => c.gruppo === g); return `<div class="row" style="border:0;min-height:0;padding:0"><span>${esc(g)}</span><span>${cs.filter(c => state.cards[c.id]).length} studiate su ${cs.length}</span></div>${barra(cs)}`; }).join("")}`;
    document.getElementById("deboli")?.addEventListener("click", () => inizia(mescola(deboli), true));
  },

  impostazioni() {
    app.innerHTML = `<h1>Impostazioni</h1><label for="nuove">Carte nuove al giorno</label><input id="nuove" type="number" inputmode="numeric" min="0" max="200" value="${state.settings.newPerDay}">
      <h2>Backup</h2><p class="mute">I progressi stanno solo su questo telefono. Esportali ogni tanto, e sempre prima di cambiare telefono.</p>
      <div class="stack"><button id="esporta">Esporta i progressi</button><button id="importa">Importa un backup</button><input type="file" id="file" accept=".json,application/json" hidden></div>
      <h2>Uso offline</h2><p id="offline" class="mute">Verifica in corso…</p>
      <h2>Contenuti</h2><p class="mute">${schede.length} schede e ${carte.length} carte. Vitigni e affinamenti delle DOCG sono controllati sui disciplinari MASAF pubblicati a dicembre 2026. Le schede europee, le domande extra e i testi di Approfondisci non hanno avuto lo stesso controllo: verificale sui tuoi testi.</p>`;
    document.getElementById("nuove").onchange = e => { state.settings.newPerDay = Math.min(200, Math.max(0, Math.round(+e.target.value) || 0)); e.target.value = state.settings.newPerDay; if (salva()) avvisa("Salvato"); };
    document.getElementById("esporta").onclick = esporta;
    const file = document.getElementById("file");
    document.getElementById("importa").onclick = () => file.click();
    file.onchange = async () => {
      try {
        const nuovo = normalize(JSON.parse(await file.files[0].text()));
        if (Object.keys(state.cards).length && !confirm("Il backup sostituirà i progressi di questo telefono. Continuare?")) return;
        state = nuovo; if (salva()) avvisa("Backup importato"); viste.impostazioni();
      } catch (e) { avvisa(e instanceof SyntaxError ? "Il file non è un backup leggibile." : e.message); }
      finally { file.value = ""; }
    };
    const pronto = "serviceWorker" in navigator && navigator.serviceWorker.controller;
    document.getElementById("offline").textContent = pronto
      ? "Pronta: l'app funziona anche senza connessione."
      : "Non ancora pronta. Apri l'app da un indirizzo https con la connessione attiva, poi ricaricala.";
  },
};

function focusHtml(c) {
  const { testi, termini, altro } = approfondimento(c), mia = state.notes[c.scheda];
  const elenco = v => `<dl>${v.map(([k, x]) => `<dt>${esc(k)}</dt><dd>${esc(x)}</dd>`).join("")}</dl>`;
  return testi.map(t => `<p>${esc(t)}</p>`).join("") + (termini.length ? `<h2>I termini</h2>${elenco(termini)}` : "")
    + (altro.length ? `<h2>${c.titolo ? "Il resto della scheda" : esc(perId.get(c.scheda).nome)}</h2>${elenco(altro)}` : "")
    + (mia ? `<h2>I miei appunti</h2><p style="white-space:pre-line">${esc(mia)}</p>` : "");
}

function rispondi(g) {
  const s = sessione, c = s.coda.shift(), oggi = dayKey(), prev = state.cards[c.id];
  // Il ripasso libero di una carta non in scadenza non ne allunga l'intervallo.
  if (g === "no" || !(s.libera && prev && !isDue(prev, oggi))) state.cards[c.id] = review(prev, g, oggi);
  const l = state.log[oggi] ??= { n: 0, ok: 0, nuove: 0 };
  l.n++; if (g !== "no") l.ok++; if (!prev) l.nuove++;
  s.sbagliate ??= new Set();
  if (g === "no") { s.sbagliate.add(c.id); s.coda.splice(Math.min(5, s.coda.length), 0, c); }
  else if (!s.sbagliate.has(c.id)) s.ok++;
  s.girata = false; s.focus = false;
  salva(); viste.studio(); scrollTo(0, 0);
}
function esci() { sessione = null; location.hash = "oggi"; }
function dataIt(g) { return new Date(g + "T12:00").toLocaleDateString("it", { weekday: "long", day: "numeric", month: "long" }); }

async function esporta() {
  const nome = `ripasso-sommelier-${dayKey()}.json`;
  const f = new File([JSON.stringify(state)], nome, { type: "application/json" });
  // Su iPhone il foglio di condivisione è l'unico modo affidabile di salvare da un'app installata.
  if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [f] })) {
    try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === "AbortError") return; }
  }
  const a = document.createElement("a"), u = URL.createObjectURL(f);
  a.href = u; a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(u), 10000);
}

function mostra() {
  const [v, arg] = location.hash.slice(1).split("/"), nome = Object.hasOwn(viste, v) ? v : "oggi";
  if (nome !== "studio") sessione = null;
  document.body.classList.toggle("studio", nome === "studio");
  nav.querySelectorAll("a").forEach(a => a.hash === "#" + (nome === "scheda" ? "schede" : nome) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  viste[nome](arg); scrollTo(0, 0);
}
addEventListener("hashchange", mostra);
// Se l'app resta aperta oltre mezzanotte, "Oggi" si aggiorna quando torna in primo piano.
document.addEventListener("visibilitychange", () => { if (!document.hidden && ["", "#oggi"].includes(location.hash)) mostra(); });
mostra();

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
navigator.storage?.persist?.();
