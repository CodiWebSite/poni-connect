import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Moon, LogOut, Loader2 } from 'lucide-react';
import { bucharestParts, isCardVisible } from '@/utils/afterHours';

export default function AfterHoursCard() {
  const { user } = useAuth();
  const { toast } = useToast();
  const qc = useQueryClient();
  const [visible, setVisible] = useState(isCardVisible());
  const [open, setOpen] = useState(false);
  const [leave, setLeave] = useState('19:00');
  const [location, setLocation] = useState('');
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => { const t = setInterval(() => setVisible(isCardVisible()), 60_000); return () => clearInterval(t); }, []);

  const today = bucharestParts().date;
  const { data: rec } = useQuery({
    queryKey: ['after-hours-mine', user?.id, today],
    enabled: !!user && visible,
    queryFn: async () => (await supabase.from('after_hours_presence').select('*')
      .eq('user_id', user!.id).eq('presence_date', today).maybeSingle()).data,
  });
  if (!user || !visible) return null;
  const refresh = () => qc.invalidateQueries({ queryKey: ['after-hours-mine'] });

  const checkIn = async () => {
    setBusy(true);
    const name = (user.user_metadata as any)?.full_name || user.email || 'Coleg';
    const { error } = await supabase.from('after_hours_presence').insert({
      user_id: user.id, full_name: name, expected_leave: leave, location: location || null, reason: reason || null,
    });
    setBusy(false);
    if (error) return toast({ title: 'Nu am putut salva', description: 'Încearcă din nou.', variant: 'destructive' });
    toast({ title: 'Notat', description: `Portarul vede că rămâi până la ${leave}.` });
    setOpen(false); refresh();
  };
  const checkOut = async () => {
    setBusy(true);
    await supabase.from('after_hours_presence').update({ checked_out_at: new Date().toISOString() }).eq('id', rec!.id);
    setBusy(false); toast({ title: 'Drum bun acasă!' }); refresh();
  };

  return (
    <Card className="mt-4 border-primary/30 bg-gradient-to-r from-primary/10 to-transparent">
      <CardContent className="p-4">
        {rec && !rec.checked_out_at ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3"><Moon className="w-5 h-5 text-primary" />
              <div><p className="font-medium">Ești notat în institut până la {rec.expected_leave.slice(0, 5)}</p>
                <p className="text-sm text-muted-foreground">Apasă când pleci, ca portarul să știe.</p></div></div>
            <Button onClick={checkOut} disabled={busy}>{busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogOut className="w-4 h-4 mr-2" />}Am plecat</Button>
          </div>
        ) : rec ? (
          <p className="text-sm text-muted-foreground">Ai plecat din institut azi. Drum bun!</p>
        ) : !open ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3"><Moon className="w-5 h-5 text-primary" />
              <div><p className="font-medium">Rămâi în institut după 17:00?</p>
                <p className="text-sm text-muted-foreground">Anunță portarul, pentru siguranța ta.</p></div></div>
            <Button onClick={() => setOpen(true)}>Da, rămân</Button>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-4 items-end">
            <label className="text-sm">Plec în jur de<Input type="time" value={leave} onChange={e => setLeave(e.target.value)} /></label>
            <label className="text-sm">Clădire / cameră<Input value={location} onChange={e => setLocation(e.target.value)} placeholder="ex. Corp A, 205" /></label>
            <label className="text-sm">Motiv (opțional)<Input value={reason} onChange={e => setReason(e.target.value)} placeholder="ex. experiment" /></label>
            <div className="flex gap-2"><Button onClick={checkIn} disabled={busy || !leave}>Confirm</Button><Button variant="ghost" onClick={() => setOpen(false)}>Renunță</Button></div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
