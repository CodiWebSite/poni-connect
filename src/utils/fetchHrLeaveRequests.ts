import { supabase } from '@/integrations/supabase/client';
import type { LeavePeriodFilter } from './leavePeriodFilter';
import type { Tables } from '@/integrations/supabase/types';

// Keep each response below the Data API cap; order ties by id across pages.
export async function fetchHrLeaveRequests(filter: LeavePeriodFilter) {
  const pageSize = 500;
  const rows: Tables<'leave_requests'>[] = [];

  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await supabase.rpc('get_hr_leave_requests', {
      p_from: filter.from || null,
      p_to: filter.to || null,
      p_field: filter.field,
    })
      .order('created_at', { ascending: false })
      .order('id', { ascending: false })
      .range(offset, offset + pageSize - 1);

    // Never return a partial list as if it were complete.
    if (error) throw error;
    const page = data || [];
    rows.push(...page);
    if (page.length < pageSize) return rows;
  }
}