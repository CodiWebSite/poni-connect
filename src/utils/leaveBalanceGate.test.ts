import { describe, it, expect } from 'vitest';
import { leaveBalanceGate } from './leaveBalanceGate';

describe('bariera de sold la cererea de concediu', () => {
  it('fără sold deloc, cererea este blocată (și pentru anul următor)', () => {
    const g = leaveBalanceGate({ available: 0, reserved: 0, requested: 3 });
    expect(g.blocked).toBe(true);
    expect(g.exceeds).toBe(true);
  });
  it('zilele din cererile în așteptare sunt deja rezervate', () => {
    const g = leaveBalanceGate({ available: 5, reserved: 5, requested: 1 });
    expect(g.free).toBe(0);
    expect(g.blocked).toBe(true);
  });
  it('permite cererea în limita zilelor libere', () => {
    expect(leaveBalanceGate({ available: 8, reserved: 3, requested: 5 })).toEqual({ free: 5, blocked: false, exceeds: false });
    expect(leaveBalanceGate({ available: 8, reserved: 3, requested: 6 }).exceeds).toBe(true);
  });
});
