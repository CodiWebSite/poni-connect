import { supabase } from '@/integrations/supabase/client';

export function shouldShowDoctoralWelcome(status: string, ownerId: string, userId: string, seen: unknown) {
  return status === 'active' && ownerId === userId && seen !== true;
}

export async function hasSeenDoctoralWelcome() {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw error || new Error('Sesiune indisponibilă');
  return data.user.user_metadata.doctoral_welcome_seen === true;
}

export async function acknowledgeDoctoralWelcome() {
  const { error } = await supabase.auth.updateUser({ data: { doctoral_welcome_seen: true } });
  if (error) throw error;
}