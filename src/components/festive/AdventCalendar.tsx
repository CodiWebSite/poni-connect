import { useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Lock, Check, Gift } from 'lucide-react';
import { toast } from 'sonner';
import { adventState, canOpenAdventDay } from '@/lib/adventCalendar';

interface Opening { day: number; body: string; opened_at: string }

const ICONS = ['🎁', '⭐', '🔔', '🕯️', '❄️', '🎄', '🍪', '🧦'];

const AdventCalendar = ({ recipientName = '' }: { recipientName?: string }) => {
  const { user } = useAuth();
  const qc = useQueryClient();
  const state = useMemo(() => adventState(), []);
  const [letter, setLetter] = useState<Opening | null>(null);
  const [opening, setOpening] = useState<number | null>(null);

  const { data: openings = [] } = useQuery({
    queryKey: ['advent', user?.id, state.year],
    enabled: !!user && state.visible,
    queryFn: async (): Promise<Opening[]> => {
      const { data, error } = await supabase.from('advent_openings')
        .select('day, opened_at, advent_messages(body)').eq('year', state.year);
      if (error) throw error;
      return (data ?? []).map((r: any) => ({ day: r.day, opened_at: r.opened_at, body: r.advent_messages?.body ?? '' }));
    },
  });

  if (!state.visible || !user) return null;
  const byDay = new Map(openings.map(o => [o.day, o]));

  const open = async (day: number) => {
    const existing = byDay.get(day);
    if (existing) return setLetter(existing);
    if (!canOpenAdventDay(day, state)) {
      toast(`Fereastra se deschide pe ${day} decembrie 🎄`);
      return;
    }
    setOpening(day);
    const { data, error } = await supabase.rpc('open_advent_day', { _day: day });
    const row = Array.isArray(data) ? data[0] : null;
    setTimeout(() => setOpening(null), 600);
    if (error || !row) { toast.error('Nu am putut deschide fereastra. Încearcă din nou.'); return; }
    const o = { day: row.advent_day, body: row.message, opened_at: row.opened_on };
    qc.setQueryData(['advent', user.id, state.year], [...openings.filter(x => x.day !== day), o]);
    setTimeout(() => setLetter(o), 450);
  };

  return (
    <section className="advent-board mt-4" aria-label="Calendar de Advent">
      <div className="advent-head">
        <h3 className="advent-title">Calendar de Advent</h3>
        <p className="advent-sub">O fereastră nouă în fiecare zi, până în Ajun · {openings.length}/24 deschise</p>
      </div>
      <div className="advent-grid">
        {Array.from({ length: 24 }, (_, i) => i + 1).map(day => {
          const done = byDay.has(day);
          const locked = !done && !canOpenAdventDay(day, state);
          const today = day === state.openUpTo && !done && !locked;
          return (
            <button
              key={day}
              type="button"
              onClick={() => open(day)}
              aria-label={`Ziua ${day}${done ? ', deschisă' : locked ? ', încuiată' : ''}`}
              className={`advent-door ${done ? 'is-open' : ''} ${locked ? 'is-locked' : ''} ${today ? 'is-today' : ''} ${opening === day ? 'is-opening' : ''} ${day === 24 ? 'is-eve' : ''}`}
            >
              <span className="advent-door-inner">
                <span className="advent-num">{day}</span>
                <span className="advent-icon" aria-hidden>
                  {done ? <Check className="h-3.5 w-3.5" /> : locked ? <Lock className="h-3 w-3" /> : day === 24 ? '🎄' : ICONS[day % ICONS.length]}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <Dialog open={!!letter} onOpenChange={o => !o && setLetter(null)}>
        <DialogContent className="advent-dialog w-[92vw] max-w-4xl border-0 bg-transparent p-0 shadow-none">
          {letter && (
            <article className="advent-letter mb-10" key={letter.day}>
              <span className="advent-holly advent-holly-tl" aria-hidden>🌿</span>
              <span className="advent-holly advent-holly-br" aria-hidden>🌿</span>
              <DialogTitle className="advent-letter-date">{letter.day} decembrie</DialogTitle>
              <DialogDescription asChild>
                <p className="advent-letter-body">
                  {recipientName.trim() && (
                    <span className="mb-3 block break-words">Pentru {recipientName.trim()}, cu drag,</span>
                  )}
                  {letter.body}
                </p>
              </DialogDescription>
              <p className="advent-letter-sign">Cu drag, familia ICMPP</p>
              <span className="advent-seal" aria-hidden><Gift className="h-5 w-5" /></span>
            </article>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default AdventCalendar;
