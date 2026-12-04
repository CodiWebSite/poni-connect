/** Calendar de Advent: activ 1–24 dec (deschideri) și vizibil până pe 7 ian (recitire). Ora României. */
export interface AdventState { visible: boolean; year: number; openUpTo: number }

const bucharestParts = (d: Date) => {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest', year: 'numeric', month: 'numeric', day: 'numeric' })
    .formatToParts(d);
  const get = (t: string) => Number(p.find(x => x.type === t)?.value);
  return { y: get('year'), m: get('month'), d: get('day') };
};

export function adventState(now: Date = new Date()): AdventState {
  const { y, m, d } = bucharestParts(now);
  if (m === 12) return { visible: true, year: y, openUpTo: Math.min(d, 24) };
  if (m === 1 && d <= 7) return { visible: true, year: y - 1, openUpTo: 24 };
  return { visible: false, year: y, openUpTo: 0 };
}

export const canOpenAdventDay = (day: number, s: AdventState) => s.visible && day >= 1 && day <= s.openUpTo;
