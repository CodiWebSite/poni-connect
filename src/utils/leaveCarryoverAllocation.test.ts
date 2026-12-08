import { describe, it, expect } from 'vitest';
import { planCarryoverChange } from './leaveCarryoverAllocation';

const rows = [
  { id: 'r2026', from_year: 2026, used_days: 0, remaining_days: 10 },
  { id: 'r2025', from_year: 2025, used_days: 2, remaining_days: 3 },
];

describe('carryover allocation', () => {
  it('consumă întâi reportul cel mai vechi (2025), apoi 2026', () => {
    const r = planCarryoverChange(rows, 5);
    expect(r.updates).toEqual([
      { id: 'r2025', used_days: 5, remaining_days: 0 },
      { id: 'r2026', used_days: 2, remaining_days: 8 },
    ]);
    expect(r.applied).toBe(5);
  });
  it('ce depășește reporturile rămâne pentru anul curent', () => {
    expect(planCarryoverChange(rows, 20).applied).toBe(13);
  });
  it('la micșorare returnează întâi în reportul cel mai nou', () => {
    const used = [
      { id: 'r2025', from_year: 2025, used_days: 5, remaining_days: 0 },
      { id: 'r2026', from_year: 2026, used_days: 2, remaining_days: 8 },
    ];
    const r = planCarryoverChange(used, -3);
    expect(r.updates).toEqual([
      { id: 'r2026', used_days: 0, remaining_days: 10 },
      { id: 'r2025', used_days: 4, remaining_days: 1 },
    ]);
    expect(r.applied).toBe(-3);
  });
});
