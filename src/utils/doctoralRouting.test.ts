import { describe, expect, it } from 'vitest';
import { isDoctoralPublicAuthPath } from './doctoralRouting';
describe('Doctoral recovery access', () => {
  it('keeps password recovery reachable for both active and pending doctoral accounts', () => {
    expect(isDoctoralPublicAuthPath('/auth/reset-password')).toBe(true);
  });
  it('does not exempt employee or lookalike routes', () => {
    expect(isDoctoralPublicAuthPath('/salarizare')).toBe(false);
    expect(isDoctoralPublicAuthPath('/auth/reset-password-other')).toBe(false);
  });
});