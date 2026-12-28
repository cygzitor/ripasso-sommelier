// Ripetizione dilazionata, variante di SM-2. Le date sono giorni locali "AAAA-MM-GG".
export const GRADES = ["no", "difficile", "bene", "facile"];

export function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function addDays(key, n) {
  const [y, m, d] = key.split("-").map(Number);
  return dayKey(new Date(y, m - 1, d + n));
}

const MAX = 365;
export function review(prev, grade, today) {
  const s = prev ?? { ease: 2.5, interval: 0, reps: 0, lapses: 0 };
  let { ease, interval, reps, lapses } = s;
  if (grade === "no") {
    if (prev && reps > 0) lapses++;
    ease = Math.max(1.3, ease - 0.2);
    // Resta in scadenza oggi: la sessione la ripropone finché non viene ricordata.
    return { ease, interval: 0, reps: 0, lapses, due: today, last: today };
  }
  if (grade === "difficile") ease = Math.max(1.3, ease - 0.15);
  if (grade === "facile") ease = Math.min(3, ease + 0.15);
  if (reps === 0) interval = { difficile: 1, bene: 1, facile: 4 }[grade];
  else if (reps === 1) interval = { difficile: 2, bene: 4, facile: 7 }[grade];
  else {
    const f = { difficile: 1.2, bene: ease, facile: ease * 1.3 }[grade];
    interval = Math.max(interval + 1, Math.round(interval * f));
  }
  interval = Math.min(MAX, interval);
  return { ease, interval, reps: reps + 1, lapses, due: addDays(today, interval), last: today };
}

export const isDue = (s, today) => !!s && s.due <= today;
/** 0 mai vista, 1 in apprendimento, 2 consolidata (intervallo di almeno 21 giorni) */
export const level = s => !s ? 0 : s.interval >= 21 ? 2 : 1;

export function streak(log, today) {
  let day = log[today] ? today : addDays(today, -1), n = 0;
  while (log[day]) { n++; day = addDays(day, -1); }
  return n;
}
