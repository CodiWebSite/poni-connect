import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { isChristmasSeason } from '@/lib/christmasSeason';

// Accounts switched to light mode by admin request (auth user ids).
export const LITE_DECOR_USERS = new Set([
  '4319ec19-d4bb-4d22-8194-2584dee9cb03', // Marius Gabriel Isache
  'd36e9878-4f59-409a-b206-7a4d40831e6a', // Codrin Ioan Condrea
]);

const EVT = 'festive-decor-change';

/** Per-account festive decor preference, stored in user metadata (follows the user across devices). */
export function useFestiveDecor() {
  const { user } = useAuth();
  const meta = (user?.user_metadata?.festive_decor_off as boolean | undefined);
  const [override, setOverride] = useState<boolean | null>(null);
  useEffect(() => {
    const h = (e: Event) => setOverride((e as CustomEvent<boolean>).detail);
    window.addEventListener(EVT, h);
    return () => window.removeEventListener(EVT, h);
  }, []);
  const off = override ?? (meta ?? (!!user && LITE_DECOR_USERS.has(user.id)));
  const toggle = useCallback(async () => {
    const next = !off;
    window.dispatchEvent(new CustomEvent(EVT, { detail: next }));
    await supabase.auth.updateUser({ data: { festive_decor_off: next } });
  }, [off]);
  return { season: isChristmasSeason(), decorOff: off, toggle };
}
