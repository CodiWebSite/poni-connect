import { describe, expect, it, vi } from 'vitest';

const { getUser, updateUser } = vi.hoisted(() => ({ getUser: vi.fn(), updateUser: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { auth: { getUser, updateUser } } }));
import { acknowledgeDoctoralWelcome, hasSeenDoctoralWelcome, shouldShowDoctoralWelcome } from './doctoralWelcome';

describe('Bun venit doctoral la prima intrare', () => {
  it('appears for the active student viewing their own profile for the first time', () => {
    expect(shouldShowDoctoralWelcome('active', 'student', 'student', undefined)).toBe(true);
    expect(shouldShowDoctoralWelcome('active', 'student', 'student', true)).toBe(false);
  });
  it('does not appear for another profile or before access is approved', () => {
    expect(shouldShowDoctoralWelcome('active', 'student', 'manager', false)).toBe(false);
    for (const status of ['pending', 'suspended', 'rejected', 'withdrawn', 'completed']) {
      expect(shouldShowDoctoralWelcome(status, 'student', 'student', false)).toBe(false);
    }
  });
  it('reads the saved acknowledgement from the account, independently of the device', async () => {
    getUser.mockResolvedValueOnce({ data: { user: { user_metadata: { doctoral_welcome_seen: true } } }, error: null });
    expect(await hasSeenDoctoralWelcome()).toBe(true);
  });
  it('persists acknowledgement without modifying access or other profile fields', async () => {
    updateUser.mockResolvedValueOnce({ error: null });
    await acknowledgeDoctoralWelcome();
    expect(updateUser).toHaveBeenCalledWith({ data: { doctoral_welcome_seen: true } });
  });
  it('does not report success when acknowledgement cannot be saved', async () => {
    updateUser.mockResolvedValueOnce({ error: new Error('offline') });
    await expect(acknowledgeDoctoralWelcome()).rejects.toThrow('offline');
  });
});