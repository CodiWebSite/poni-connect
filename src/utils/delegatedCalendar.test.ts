import { describe, it, expect } from 'vitest';
import { delegationToday, readDelegatedCalendar } from './delegatedCalendar';

describe('delegated calendar', () => {
  it('uses the Romanian day at midnight, not the device UTC day', () => {
    expect(delegationToday(new Date('2026-12-08T22:01:00Z'))).toBe('2026-12-09');
    expect(delegationToday(new Date('2026-12-08T21:59:00Z'))).toBe('2026-12-08');
  });
  it('keeps both inherited teams separate and retains approved periods', () => {
    const leave = { employee_id: 'employee', employee_name: 'Colegul Test', department: 'Echipa preluată', start_date: '2026-12-08', end_date: '2026-12-10', leave_type: 'co' };
    expect(readDelegatedCalendar({ departments: ['Echipa preluată', 'A doua echipă'], leaves: [leave] })).toEqual({ departments: ['Echipa preluată', 'A doua echipă'], leaves: [leave] });
  });
});