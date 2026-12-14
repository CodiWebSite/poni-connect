import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import FestiveDecorHint from './FestiveDecorHint';

const { state, toggle } = vi.hoisted(() => ({
  state: { season: true, decorOff: false },
  toggle: vi.fn(),
}));

vi.mock('@/hooks/useAuth', () => ({ useAuth: () => ({ user: { id: 'user-1' } }) }));
vi.mock('@/hooks/useFestiveDecor', () => ({
  useFestiveDecor: () => ({ season: state.season, decorOff: state.decorOff, toggle }),
}));

beforeEach(() => {
  localStorage.clear();
  state.season = true;
  state.decorOff = false;
  toggle.mockClear();
});

afterEach(cleanup);

describe('festive decor hint on the dashboard', () => {
  it('says where the snowflake button is and can switch the decor off', () => {
    render(<FestiveDecorHint />);

    expect(screen.getByText(/bara de sus/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Oprește-l' }));
    expect(toggle).toHaveBeenCalledTimes(1);
  });

  it('offers to turn the decor back on when it is already off', () => {
    state.decorOff = true;
    render(<FestiveDecorHint />);

    expect(screen.getByRole('button', { name: 'Pornește-l' })).toBeInTheDocument();
  });

  it('stays hidden for the account that closed it', () => {
    render(<FestiveDecorHint />);
    fireEvent.click(screen.getByRole('button', { name: 'Ascunde acest mesaj' }));

    expect(screen.queryByText(/bara de sus/)).not.toBeInTheDocument();
    expect(localStorage.getItem('icmpp-festive-decor-hint-dismissed-user-1')).toBe('true');

    cleanup();
    render(<FestiveDecorHint />);
    expect(screen.queryByText(/bara de sus/)).not.toBeInTheDocument();
  });

  it('does not show outside the holiday season', () => {
    state.season = false;
    render(<FestiveDecorHint />);

    expect(screen.queryByText(/bara de sus/)).not.toBeInTheDocument();
  });
});
