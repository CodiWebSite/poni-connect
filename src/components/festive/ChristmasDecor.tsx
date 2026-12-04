import { useMemo } from 'react';
import { isChristmasSeason } from '@/lib/christmasSeason';

const BALL_COLORS = ['hsl(var(--xmas-red))', 'hsl(var(--xmas-gold))', 'hsl(var(--xmas-red))', 'hsl(var(--xmas-green-light))'];

const ChristmasDecor = () => {
  const active = isChristmasSeason();
  const flakes = useMemo(
    () => Array.from({ length: 22 }, (_, i) => ({
      left: (i * 37) % 100, delay: -(i * 1.7) % 14, dur: 11 + (i % 6) * 2, size: 3 + (i % 4),
    })),
    []
  );
  if (!active) return null;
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
      {flakes.map((f, i) => (
        <span key={i} className="xmas-flake"
          style={{ left: `${f.left}%`, width: f.size, height: f.size, animationDelay: `${f.delay}s`, animationDuration: `${f.dur}s` }} />
      ))}
    </div>
  );
};

export default ChristmasDecor;
