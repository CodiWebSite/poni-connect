import { describe, it, expect } from 'vitest';
import { isCardVisible, isStillInside, isOverdue } from './afterHours';

// 11 Dec 2026, Bucharest = UTC+2
const at = (hhmm: string, day = '2026-12-11') => new Date(`${day}T${hhmm}:00+02:00`);

describe('after-hours presence', () => {
  it('shows the card only from 16:30 Bucharest time', () => {
    expect(isCardVisible(at('16:29'))).toBe(false);
    expect(isCardVisible(at('16:30'))).toBe(true);
    expect(isCardVisible(at('22:00'))).toBe(true);
  });
  it('closes records automatically at midnight', () => {
    const r = { presence_date: '2026-12-11', checked_out_at: null, expected_leave: '19:00' };
    expect(isStillInside(r, at('23:59'))).toBe(true);
    expect(isStillInside(r, at('00:01', '2026-12-12'))).toBe(false);
  });
  it('someone who checked out is no longer inside', () => {
    expect(isStillInside({ presence_date: '2026-12-11', checked_out_at: '2026-12-11T17:00:00Z' }, at('20:00'))).toBe(false);
  });
  it('flags people past their announced leave time', () => {
    const r = { presence_date: '2026-12-11', checked_out_at: null, expected_leave: '19:00' };
    expect(isOverdue(r, at('19:00'))).toBe(false);
    expect(isOverdue(r, at('19:01'))).toBe(true);
  });
});
