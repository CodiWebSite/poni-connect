/**
 * Rule for submitting a leave request: only days from balances that are open
 * right now count (current year + open carryovers + bonus), minus the days
 * already reserved by requests still awaiting approval. Days of a year that
 * has not been opened yet can never be requested in advance.
 * Mirrors the DB trigger enforce_leave_balance_on_request.
 */
export function leaveBalanceGate(input: { available: number; reserved: number; requested: number }) {
  const free = Math.max(0, (input.available || 0) - Math.max(0, input.reserved || 0));
  return { free, blocked: free <= 0, exceeds: (input.requested || 0) > free };
}
