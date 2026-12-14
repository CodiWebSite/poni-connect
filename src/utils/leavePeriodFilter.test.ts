import { describe, it, expect } from 'vitest';
import {
  emptyPeriodFilter,
  isPeriodFilterActive,
  periodPreset,
  requestMatchesPeriod,
} from './leavePeriodFilter';

const cerere = (start: string, end: string, created = '2026-12-01T08:00:00Z') => ({
  start_date: start,
  end_date: end,
  created_at: created,
});

describe('filtrul pe perioade din Centralizarea HR', () => {
  it('nu filtrează nimic când intervalul e gol', () => {
    expect(requestMatchesPeriod(cerere('2026-12-20', '2027-01-05'), emptyPeriodFilter)).toBe(true);
    expect(isPeriodFilterActive(emptyPeriodFilter)).toBe(false);
  });

  it('prinde o cerere care se suprapune cu intervalul', () => {
    const ianuarie = { ...emptyPeriodFilter, from: '2027-01-01', to: '2027-01-10' };
    expect(requestMatchesPeriod(cerere('2026-12-20', '2027-01-05'), ianuarie)).toBe(true);
    expect(requestMatchesPeriod(cerere('2027-01-05', '2027-01-05'), ianuarie)).toBe(true);
  });

  it('scoate o cerere care se termină înaintea intervalului', () => {
    const ianuarie = { ...emptyPeriodFilter, from: '2027-01-01', to: '2027-01-10' };
    expect(requestMatchesPeriod(cerere('2026-12-20', '2026-12-31'), ianuarie)).toBe(false);
  });

  it('scoate o cerere care începe după interval', () => {
    const ianuarie = { ...emptyPeriodFilter, from: '2027-01-01', to: '2027-01-10' };
    expect(requestMatchesPeriod(cerere('2027-01-11', '2027-01-20'), ianuarie)).toBe(false);
  });

  it('filtra după data depunerii în ora României', () => {
    // 23:30 UTC = 01:30 a doua zi în București
    const r = cerere('2026-12-20', '2026-12-22', '2026-12-14T23:30:00Z');
    const depunere = { from: '2026-12-15', to: '2026-12-15', field: 'submission' as const };
    expect(requestMatchesPeriod(r, depunere)).toBe(true);
    expect(requestMatchesPeriod(r, { ...depunere, from: '2026-12-14', to: '2026-12-14' })).toBe(false);
  });

  it('calculează corect scurtăturile de perioadă', () => {
    expect(periodPreset('thisMonth', '2026-12-14')).toEqual({ from: '2026-12-01', to: '2026-12-31', field: 'leave' });
    expect(periodPreset('lastMonth', '2026-12-14')).toEqual({ from: '2026-11-01', to: '2026-11-30', field: 'leave' });
    expect(periodPreset('thisYear', '2026-12-14')).toEqual({ from: '2026-01-01', to: '2026-12-31', field: 'leave' });
    expect(periodPreset('last7', '2026-12-14')).toEqual({ from: '2026-12-08', to: '2026-12-14', field: 'leave' });
  });

  it('trece la luna precedentă la început de an', () => {
    expect(periodPreset('lastMonth', '2027-01-03')).toEqual({ from: '2026-12-01', to: '2026-12-31', field: 'leave' });
  });
});
