import { beforeEach, describe, expect, it, vi } from 'vitest';
const mocks = vi.hoisted(() => ({ signIn: vi.fn(), create: vi.fn(), aal: vi.fn(), factors: vi.fn(), verify: vi.fn() }));
vi.mock('@supabase/supabase-js', () => ({ createClient: mocks.create }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { auth: { mfa: {
  getAuthenticatorAssuranceLevel: mocks.aal, listFactors: mocks.factors, challengeAndVerify: mocks.verify,
} } } }));
import { ensurePasswordMfa, PasswordMfaRequired, verifyCurrentPassword, getPasswordResetError } from './passwordSecurity';

beforeEach(() => {
  vi.resetAllMocks();
  mocks.create.mockReturnValue({ auth: { signInWithPassword: mocks.signIn } });
  mocks.signIn.mockResolvedValue({ error: null });
  mocks.factors.mockResolvedValue({ data: { totp: [{ id: 'totp-1', status: 'verified' }] }, error: null });
  mocks.verify.mockResolvedValue({ error: null });
});
describe('Password security', () => {
  it('checks the current password without persisting or replacing the AAL2 session', async () => {
    await verifyCurrentPassword('test@example.com', 'test-password');
    expect(mocks.create.mock.calls[0][2].auth).toEqual({ persistSession: false, autoRefreshToken: false, detectSessionInUrl: false });
    expect(mocks.signIn).toHaveBeenCalledWith({ email: 'test@example.com', password: 'test-password' });
  });
  it('refuses an incorrect current password', async () => {
    mocks.signIn.mockResolvedValue({ error: new Error('invalid') });
    await expect(verifyCurrentPassword('test@example.com','wrong')).rejects.toThrow('incorectă');
  });
  it('requires a six-digit code when a recovery session is AAL1 and an enrolled factor requires AAL2', async () => {
    mocks.aal.mockResolvedValue({ data: { currentLevel:'aal1', nextLevel:'aal2' }, error: null });
    await expect(ensurePasswordMfa()).rejects.toBeInstanceOf(PasswordMfaRequired);
    await expect(ensurePasswordMfa('12345')).rejects.toBeInstanceOf(PasswordMfaRequired);
    expect(mocks.verify).not.toHaveBeenCalled();
  });
  it('verifies the enrolled factor before the password can be updated', async () => {
    mocks.aal.mockResolvedValue({ data: { currentLevel:'aal1', nextLevel:'aal2' }, error: null });
    await ensurePasswordMfa('123456');
    expect(mocks.verify).toHaveBeenCalledWith({ factorId:'totp-1', code:'123456' });
  });
  it('does not challenge an already verified AAL2 session again', async () => {
    mocks.aal.mockResolvedValue({ data: { currentLevel:'aal2', nextLevel:'aal2' }, error: null });
    await ensurePasswordMfa(); expect(mocks.verify).not.toHaveBeenCalled();
  });
  it('blocks password changes when the factor code is wrong', async () => {
    mocks.aal.mockResolvedValue({ data: { currentLevel:'aal1', nextLevel:'aal2' }, error: null });
    mocks.verify.mockResolvedValue({ error:new Error('wrong') });
    await expect(ensurePasswordMfa('123456')).rejects.toThrow('incorect');
  });
  it('does not misidentify insufficient AAL as an expired recovery link', () => {
    expect(getPasswordResetError('AAL2 session is required')).not.toContain('expirat');
    expect(getPasswordResetError('insufficient_aal')).toContain('codul');
  });
  it('fails closed when assurance cannot be checked', async () => {
    mocks.aal.mockResolvedValue({ data:null,error:new Error('offline') });
    await expect(ensurePasswordMfa()).rejects.toThrow('offline');
  });
});