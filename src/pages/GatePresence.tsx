import { Navigate } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import ExcelJS from 'exceljs';
import { supabase } from '@/integrations/supabase/client';
import MainLayout from '@/components/layout/MainLayout';
import { useGatePresenceAccess } from '@/hooks/useGatePresenceAccess';
import { useUserRole } from '@/hooks/useUserRole';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download, Loader2, DoorOpen, Users } from 'lucide-react';
import { bucharestParts, isOverdue, isStillInside } from '@/utils/afterHours';
import { cn } from '@/lib/utils';

const hm = (iso: string) => new Date(iso).toLocaleTimeString('ro-RO', { timeZone: 'Europe/Bucharest', hour: '2-digit', minute: '2-digit' });

export default function GatePresence() {
  const { canAccess, loading } = useGatePresenceAccess();
  const { isSuperAdmin } = useUserRole();
  const qc = useQueryClient();
  const today = bucharestParts().date;
  const { data = [] } = useQuery({
    queryKey: ['gate-presence', today], enabled: canAccess, refetchInterval: 30_000,
    queryFn: async () => (await supabase.from('after_hours_presence').select('*').eq('presence_date', today).order('checked_in_at')).data || [],
  });
  if (loading) return <MainLayout title="Poarta"><Loader2 className="animate-spin" /></MainLayout>;
  if (!canAccess) return <Navigate to="/" replace />;

  const inside = data.filter(r => isStillInside(r));
  const left = data.filter(r => r.checked_out_at);
  const markOut = async (id: string) => {
    await supabase.from('after_hours_presence').update({ checked_out_at: new Date().toISOString() }).eq('id', id);
    qc.invalidateQueries({ queryKey: ['gate-presence'] });
  };
  const exportXlsx = async () => {
    const from = new Date(Date.now() - 90 * 864e5).toISOString().slice(0, 10);
    const { data: rows } = await supabase.from('after_hours_presence').select('*').gte('presence_date', from).order('presence_date', { ascending: false });
    const wb = new ExcelJS.Workbook(); const ws = wb.addWorksheet('Prezență după program');
    ws.columns = [{ header: 'Data', key: 'd', width: 12 }, { header: 'Nume', key: 'n', width: 30 }, { header: 'Locație', key: 'l', width: 20 },
      { header: 'Motiv', key: 'r', width: 25 }, { header: 'Anunțat la', key: 'i', width: 12 }, { header: 'Plecare estimată', key: 'e', width: 16 }, { header: 'Plecat la', key: 'o', width: 12 }];
    (rows || []).forEach(r => ws.addRow({ d: r.presence_date, n: r.full_name, l: r.location, r: r.reason, i: hm(r.checked_in_at), e: r.expected_leave.slice(0, 5), o: r.checked_out_at ? hm(r.checked_out_at) : '—' }));
    const buf = await wb.xlsx.writeBuffer(); const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([buf])); a.download = `prezenta-dupa-program-${today}.xlsx`; a.click();
  };

  return (
    <MainLayout title="Poarta — prezență după program" description="Cine a rămas în institut după ora 17:00">
      <div className="flex justify-end mb-4">{isSuperAdmin && <Button variant="outline" onClick={exportXlsx}><Download className="w-4 h-4 mr-2" />Istoric Excel (90 zile)</Button>}</div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="flex items-center gap-2 text-2xl"><Users className="w-6 h-6" />Încă în institut <Badge className="text-lg">{inside.length}</Badge></CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {inside.length === 0 && <p className="text-muted-foreground text-lg">Nu mai este nimeni anunțat în institut.</p>}
            {inside.map(r => {
              const late = isOverdue(r);
              return (
                <div key={r.id} className={cn('flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4', late && 'border-destructive bg-destructive/10')}>
                  <div><p className="text-xl font-semibold">{r.full_name}</p>
                    <p className="text-muted-foreground">{r.location || 'Locație nespecificată'}{r.reason ? ` · ${r.reason}` : ''}</p></div>
                  <div className="flex items-center gap-3">
                    <span className={cn('text-lg', late && 'text-destructive font-semibold')}>pleacă ~{r.expected_leave.slice(0, 5)}{late && ' (depășit)'}</span>
                    <Button variant="outline" onClick={() => markOut(r.id)}><DoorOpen className="w-4 h-4 mr-2" />A plecat</Button>
                  </div>
                </div>);
            })}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-xl">Au plecat azi ({left.length})</CardTitle></CardHeader>
          <CardContent className="space-y-1">
            {left.map(r => <div key={r.id} className="flex justify-between border-b py-2"><span>{r.full_name}</span><span className="text-muted-foreground">{hm(r.checked_out_at!)}</span></div>)}
          </CardContent>
        </Card>
      </div>
      <p className="text-sm text-muted-foreground mt-4">Lista se actualizează singură la 30 de secunde. Înregistrările se închid automat la miezul nopții.</p>
    </MainLayout>
  );
}
