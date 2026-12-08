import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { delegationToday } from '@/utils/delegatedCalendar';

export function useIsApprover() {
  const { user } = useAuth();
  const [isDesignatedApprover, setIsDesignatedApprover] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isActiveDelegate, setIsActiveDelegate] = useState(false);

  useEffect(() => {
    if (!user) {
      setIsDesignatedApprover(false);
      setIsActiveDelegate(false);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    const refresh = () => Promise.all([
      supabase.from('leave_approvers').select('id').eq('approver_user_id', user.id).limit(1),
      supabase.from('leave_department_approvers').select('id').eq('approver_user_id', user.id).limit(1),
      supabase.from('leave_approval_delegates').select('id').eq('delegate_user_id', user.id)
        .eq('is_active', true).lte('start_date', delegationToday()).gte('end_date', delegationToday()).limit(1),
    ]).then(([empResult, deptResult, delegateResult]) => {
      if (cancelled) return;
      setIsActiveDelegate(!delegateResult.error && (delegateResult.data || []).length > 0);
      setIsDesignatedApprover(
        (empResult.data || []).length > 0 || (deptResult.data || []).length > 0
      );
      setLoading(false);
    });
    void refresh();
    const onFocus = () => { void refresh(); };
    const onVisible = () => { if (document.visibilityState === 'visible') onFocus(); };
    const timer = window.setInterval(onVisible, 60_000);
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [user]);

  return { isDesignatedApprover, isActiveDelegate, loading };
}
