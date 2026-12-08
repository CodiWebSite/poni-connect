export type CarryoverRow = {
  id: string;
  from_year: number;
  used_days: number;
  remaining_days: number;
};

export type CarryoverUpdate = { id: string; used_days: number; remaining_days: number };

/**
 * Shared carryover rule for every leave write path: days are taken from the
 * oldest open carryover first (e.g. 2025, then 2026) and given back to the
 * newest one first, so it mirrors the order in which they were consumed.
 * `delta` > 0 consumes days, < 0 returns days. `applied` is the signed number
 * of days actually moved to/from carryovers; the rest belongs to the current year.
 */
export function planCarryoverChange(rows: CarryoverRow[], delta: number): { updates: CarryoverUpdate[]; applied: number } {
  const updates: CarryoverUpdate[] = [];
  let left = Math.abs(delta);
  if (!delta || !rows.length) return { updates, applied: 0 };
  const ordered = [...rows].sort((a, b) => (delta > 0 ? a.from_year - b.from_year : b.from_year - a.from_year));
  for (const row of ordered) {
    if (left <= 0) break;
    const room = delta > 0 ? Math.max(0, row.remaining_days || 0) : Math.max(0, row.used_days || 0);
    const move = Math.min(left, room);
    if (move <= 0) continue;
    const signed = delta > 0 ? move : -move;
    updates.push({ id: row.id, used_days: (row.used_days || 0) + signed, remaining_days: (row.remaining_days || 0) - signed });
    left -= move;
  }
  const moved = Math.abs(delta) - left;
  return { updates, applied: delta > 0 ? moved : -moved };
}

export function carryoverTotal(rows: CarryoverRow[]): number {
  return rows.reduce((s, r) => s + Math.max(0, r.remaining_days || 0), 0);
}

export function carryoverYearsLabel(rows: CarryoverRow[]): string {
  const years = [...new Set(rows.filter((r) => (r.remaining_days || 0) > 0 || (r.used_days || 0) > 0).map((r) => r.from_year))].sort();
  return years.length ? years.join(', ') : String(new Date().getFullYear() - 1);
}
