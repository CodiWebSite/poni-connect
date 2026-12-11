// Rules for after-hours presence ("Rămân după 17:00"). Times are Europe/Bucharest.
const TZ = 'Europe/Bucharest';

export function bucharestParts(d: Date = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(d).map(x => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, minutes: Number(p.hour) * 60 + Number(p.minute) };
}

/** The dashboard card shows from 16:30 until midnight. */
export const CARD_FROM_MINUTES = 16 * 60 + 30;
export function isCardVisible(d: Date = new Date()) {
  return bucharestParts(d).minutes >= CARD_FROM_MINUTES;
}

const toMin = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

/** Still inside = today's record with no check-out (yesterday's records close at midnight). */
export function isStillInside(r: { presence_date: string; checked_out_at: string | null }, d: Date = new Date()) {
  return r.presence_date === bucharestParts(d).date && !r.checked_out_at;
}

/** Overdue = still inside and past the announced leave time. */
export function isOverdue(r: { presence_date: string; checked_out_at: string | null; expected_leave: string }, d: Date = new Date()) {
  return isStillInside(r, d) && bucharestParts(d).minutes > toMin(r.expected_leave);
}
