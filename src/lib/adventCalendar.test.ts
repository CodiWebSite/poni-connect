import { describe, it, expect } from 'vitest';
import { adventState, canOpenAdventDay } from './adventCalendar';

describe('calendar de Advent', () => {
  it('nu se poate deschide o zi viitoare', () => {
    const s = adventState(new Date('2026-12-04T08:00:00Z'));
    expect(canOpenAdventDay(4, s)).toBe(true);
    expect(canOpenAdventDay(5, s)).toBe(false);
  });
  it('folosește ora României la miezul nopții', () => {
    const s = adventState(new Date('2026-12-04T22:30:00Z')); // 00:30 pe 5 dec în România
    expect(canOpenAdventDay(5, s)).toBe(true);
  });
  it('în ianuarie, până pe 7, toate cele 24 rămân de recitit', () => {
    const s = adventState(new Date('2027-01-05T10:00:00Z'));
    expect(s.year).toBe(2026);
    expect(canOpenAdventDay(24, s)).toBe(true);
  });
  it('în afara sezonului nu apare', () => {
    expect(adventState(new Date('2027-01-10T10:00:00Z')).visible).toBe(false);
  });
});
