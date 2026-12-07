import { createClient } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

export class PasswordMfaRequired extends Error {
  constructor() { super('Introdu codul de 6 cifre din aplicația de autentificare.'); }
}

// Checking a password must never replace the user's existing AAL2 session.
export async function verifyCurrentPassword(email: string, password: string) {
  const isolated = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  const { error } = await isolated.auth.signInWithPassword({ email, password });
  if (error) throw new Error('Parola actuală este incorectă sau verificarea nu este disponibilă.');
}

export async function ensurePasswordMfa(code = '') {
  const { data, error } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (error) throw error;
  if (data?.currentLevel === 'aal2' || data?.nextLevel !== 'aal2') return;
  if (!/^\d{6}$/.test(code)) throw new PasswordMfaRequired();
  const { data: factors, error: factorError } = await supabase.auth.mfa.listFactors();
  if (factorError) throw factorError;
  const factor = factors?.totp.find((item) => item.status === 'verified');
  if (!factor) throw new Error('Nu a fost găsită metoda de autentificare. Contactează administratorul.');
  const { error: verifyError } = await supabase.auth.mfa.challengeAndVerify({ factorId: factor.id, code });
  if (verifyError) throw new Error('Codul de autentificare este incorect sau a expirat.');
}

export function getPasswordResetError(message: string) {
  const text = message.toLowerCase();
  if (text.includes('aal2') || text.includes('insufficient_aal')) return 'Confirmă codul din aplicația de autentificare înainte de schimbarea parolei.';
  if (text.includes('weak') || text.includes('easy to guess')) return 'Această parolă este compromisă sau prea ușor de ghicit. Alege o parolă unică, de minimum 10 caractere.';
  if (text.includes('same password')) return 'Parola nouă trebuie să fie diferită de parola folosită anterior.';
  if (text.includes('expired') || text.includes('session missing')) return 'Linkul de resetare a expirat. Solicită un email nou de resetare.';
  return 'Parola nu a putut fi schimbată. Încearcă din nou sau contactează administratorul.';
}