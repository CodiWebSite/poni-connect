import { useMemo } from 'react';
import { isChristmasSeason } from '@/lib/christmasSeason';
import { useAuth } from '@/hooks/useAuth';

// Users who asked not to see falling snowflakes.
const NO_SNOW_USERS = new Set(['543f1946-8668-4bcb-9022-17a47f151993']); // Ana-Loredana Negru
// Users on slow computers: no animated decor layer at all (saves CPU/RAM).
export const LITE_DECOR_USERS = new Set([
  '4319ec19-d4bb-4d22-8194-2584dee9cb03', // Marius Gabriel Isache
  'd36e9878-4f59-409a-b206-7a4d40831e6a', // Codrin Ioan Condrea
]);

const BALL_COLORS = ['hsl(var(--xmas-red))', 'hsl(var(--xmas-gold))', 'hsl(var(--xmas-red))', 'hsl(var(--xmas-green-light))'];

const BULB_COLORS = ['354 85% 55%', '43 95% 60%', '145 65% 45%', '205 90% 60%'];
const HANGING = [
  { left: 4, len: 46, color: 'hsl(var(--xmas-red))' }, { left: 14, len: 30, color: 'hsl(var(--xmas-gold))', star: true },
  { left: 86, len: 34, color: 'hsl(var(--xmas-gold))', star: true }, { left: 95, len: 52, color: 'hsl(var(--xmas-red))' },
];

const ChristmasDecor = () => {
  const active = isChristmasSeason();
  const { user } = useAuth();
  const hideSnow = !!user && NO_SNOW_USERS.has(user.id);
  const flakes = useMemo(
    () => Array.from({ length: 42 }, (_, i) => ({
      left: (i * 37) % 100, delay: -(i * 1.7) % 14, dur: 11 + (i % 6) * 2, size: 4 + (i % 5) * 2, glyph: i % 3 === 0,
    })),
    []
  );
  if (!active || (!!user && LITE_DECOR_USERS.has(user.id))) return null;
  return (
    <div aria-hidden="true" className="xmas-layer pointer-events-none">
      <div className="xmas-garland">
        {Array.from({ length: 40 }, (_, i) => (
          <span key={i} className="xmas-bough" style={{ ['--i' as string]: i }}>
            {i % 3 === 1 && <i className="xmas-ball" style={{ background: BALL_COLORS[i % 4] }} />}
            {i % 7 === 4 && <i className="xmas-berry" />}
          </span>
        ))}
      </div>
      <div className="xmas-lights">
        {Array.from({ length: 34 }, (_, i) => (
          <i key={i} className="xmas-bulb" style={{ ['--c' as string]: BULB_COLORS[i % 4], animationDelay: `${(i % 5) * 0.35}s` }} />
        ))}
      </div>
      {HANGING.map((h, i) => (
        <span key={i} className="xmas-hang" style={{ left: `${h.left}%`, height: h.len, animationDelay: `${-i * 0.9}s` }}>
          <i className={h.star ? 'xmas-hang-star' : 'xmas-hang-ball'} style={{ ['--c' as string]: h.color }} />
        </span>
      ))}
      <div className="xmas-sleigh">🦌🦌🛷🎅</div>
      <div className="xmas-tree">🎄<i>⭐</i></div>
      <div className="xmas-gifts">🎁🎁</div>
      <div className="xmas-drift" />
      {!hideSnow && flakes.map((f, i) => (
        <span key={i} className={f.glyph ? 'xmas-flake xmas-flake-glyph' : 'xmas-flake'}
          style={{ left: `${(i * 61.8 + 3) % 100}%`, width: f.size, height: f.size, fontSize: f.size * 2.2, animationDelay: `${f.delay}s`, animationDuration: `${f.dur}s` }}>{f.glyph ? "❄" : null}</span>
      ))}
    </div>
  );
};

export default ChristmasDecor;
