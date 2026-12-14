import { beforeEach, describe, expect, it, vi } from 'vitest';
import { emptyPeriodFilter } from './leavePeriodFilter';
import { fetchHrLeaveRequests } from './fetchHrLeaveRequests';

const { rpc, range, order } = vi.hoisted(() => ({
  rpc: vi.fn(), range: vi.fn(), order: vi.fn(),
}));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { rpc } }));

beforeEach(() => {
  vi.resetAllMocks();
  const builder = { order, range };
  rpc.mockReturnValue(builder);
  order.mockReturnValue(builder);
});

describe('încărcarea completă a centralizatorului HR', () => {
  it('încarcă toate cele 1216 cereri fără filtru, inclusiv după limita de 1000', async () => {
    const rows = Array.from({ length: 1216 }, (_, i) => ({ id: String(i) }));
    range.mockImplementation(async (from, to) => ({ data: rows.slice(from, to + 1), error: null }));
    expect(await fetchHrLeaveRequests(emptyPeriodFilter)).toEqual(rows);
    expect(range.mock.calls).toEqual([[0, 499], [500, 999], [1000, 1499]]);
    expect(rpc).toHaveBeenCalledWith('get_hr_leave_requests', { p_from: null, p_to: null, p_field: 'leave' });
    expect(order.mock.calls).toEqual(Array.from({ length: 3 }, () => [
      ['created_at', { ascending: false }], ['id', { ascending: false }],
    ]).flat());
  });

  it('păstrează filtrul pe fiecare pagină, inclusiv data depunerii', async () => {
    const filter = { from: '2026-01-01', to: '2026-12-31', field: 'submission' as const };
    range.mockResolvedValueOnce({ data: Array.from({ length: 500 }, (_, i) => ({ id: String(i) })), error: null })
      .mockResolvedValueOnce({ data: [{ id: '500' }], error: null });
    expect(await fetchHrLeaveRequests(filter)).toHaveLength(501);
    expect(rpc.mock.calls).toEqual(Array.from({ length: 2 }, () => ['get_hr_leave_requests', {
      p_from: filter.from, p_to: filter.to, p_field: 'submission',
    }]));
  });

  it('verifică pagina următoare când totalul este multiplu exact al paginii', async () => {
    range.mockResolvedValueOnce({ data: Array.from({ length: 500 }, (_, i) => ({ id: String(i) })), error: null })
      .mockResolvedValueOnce({ data: [], error: null });
    expect(await fetchHrLeaveRequests(emptyPeriodFilter)).toHaveLength(500);
    expect(range).toHaveBeenCalledTimes(2);
  });

  it('nu prezintă lista incompletă dacă o pagină eșuează', async () => {
    const error = { message: 'Citire indisponibilă' };
    range.mockResolvedValueOnce({ data: Array.from({ length: 500 }, () => ({ id: 'a' })), error: null })
      .mockResolvedValueOnce({ data: null, error });
    await expect(fetchHrLeaveRequests(emptyPeriodFilter)).rejects.toEqual(error);
  });

  it('se oprește imediat pentru o listă goală', async () => {
    range.mockResolvedValue({ data: [], error: null });
    expect(await fetchHrLeaveRequests(emptyPeriodFilter)).toEqual([]);
    expect(range).toHaveBeenCalledTimes(1);
  });
});