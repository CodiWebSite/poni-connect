// Regula de filtrare pe perioade din Centralizarea HR.
// Separată de componentă ca să poată fi testată fără ecran.

export type PeriodField = 'leave' | 'submission';

export interface LeavePeriodFilter {
  /** 'YYYY-MM-DD' sau gol */
  from: string;
  /** 'YYYY-MM-DD' sau gol */
  to: string;
  /** la ce dată se aplică intervalul */
  field: PeriodField;
}

export const emptyPeriodFilter: LeavePeriodFilter = { from: '', to: '', field: 'leave' };

export type PeriodPresetKey = 'last7' | 'thisMonth' | 'lastMonth' | 'thisYear';

export const PERIOD_PRESETS: { key: PeriodPresetKey; label: string }[] = [
  { key: 'last7', label: 'Ultimele 7 zile' },
  { key: 'thisMonth', label: 'Luna aceasta' },
  { key: 'lastMonth', label: 'Luna trecută' },
  { key: 'thisYear', label: 'Anul acesta' },
];

const pad = (n: number) => String(n).padStart(2, '0');

/** Data calendaristică în Europa/Bucharest, ca 'YYYY-MM-DD'. */
export function bucharestDatePart(value: string | Date): string {
  const date = typeof value === 'string' ? new Date(value) : value;
  if (!date || Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Bucharest',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

const daysInMonth = (year: number, month0: number) => new Date(Date.UTC(year, month0 + 1, 0)).getUTCDate();

const iso = (year: number, month0: number, day: number) => `${year}-${pad(month0 + 1)}-${pad(day)}`;

/** Intervalul complet pentru o scurtătură de filtrare. */
export function periodPreset(key: PeriodPresetKey, today: string = bucharestDatePart(new Date())): LeavePeriodFilter {
  const [year, month, day] = today.split('-').map(Number);

  if (key === 'thisYear') {
    return { ...emptyPeriodFilter, from: iso(year, 0, 1), to: iso(year, 11, 31) };
  }

  if (key === 'thisMonth') {
    return { ...emptyPeriodFilter, from: iso(year, month - 1, 1), to: iso(year, month - 1, daysInMonth(year, month - 1)) };
  }

  if (key === 'lastMonth') {
    const lastYear = month === 1 ? year - 1 : year;
    const lastMonth0 = month === 1 ? 11 : month - 2;
    return { ...emptyPeriodFilter, from: iso(lastYear, lastMonth0, 1), to: iso(lastYear, lastMonth0, daysInMonth(lastYear, lastMonth0)) };
  }

  // Ultimele 7 zile, inclusiv azi.
  const end = new Date(Date.UTC(year, month - 1, day));
  const start = new Date(end.getTime() - 6 * 86400000);
  return { ...emptyPeriodFilter, from: start.toISOString().slice(0, 10), to: today };
}

export function isPeriodFilterActive(filter: LeavePeriodFilter): boolean {
  return Boolean(filter.from || filter.to);
}

/**
 * O cerere intră în filtru dacă perioada ei se suprapune cu intervalul ales.
 * La „Data depunerii" se compară ziua depunerii în ora României.
 */
export function requestMatchesPeriod(
  request: { start_date: string; end_date: string; created_at: string },
  filter: LeavePeriodFilter,
): boolean {
  if (!filter.from && !filter.to) return true;

  const [lo, hi] = filter.from && filter.to && filter.from > filter.to
    ? [filter.to, filter.from]
    : [filter.from, filter.to];

  if (filter.field === 'submission') {
    const day = bucharestDatePart(request.created_at);
    if (!day) return false;
    if (lo && day < lo) return false;
    if (hi && day > hi) return false;
    return true;
  }

  const start = (request.start_date || '').slice(0, 10);
  const end = (request.end_date || '').slice(0, 10);
  if (!start || !end) return false;
  if (lo && end < lo) return false;
  if (hi && start > hi) return false;
  return true;
}
