import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { useDemoMode } from '@/contexts/DemoModeContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { SignaturePad } from '@/components/shared/SignaturePad';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Link } from 'react-router-dom';
import { leaveBalanceGate } from '@/utils/leaveBalanceGate';
import { Calendar as CalendarIcon, Loader2, Send, AlertTriangle, UserCheck } from 'lucide-react';
import { format, eachDayOfInterval, parseISO, isWeekend, addDays } from 'date-fns';

function formatDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-');
  return `${d}.${m}.${y}`;
}
import { ro } from 'date-fns/locale';
import { isPublicHoliday, isDayOff } from '@/utils/romanianHolidays';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { fetchOwnPeriodConflicts, formatConflict, TRAVEL_LEAVE_TYPE, type PeriodConflict } from '@/utils/leaveTravelConflicts';
import { canActOnLeaveRequest } from '@/utils/leaveSelfApproval';
import { formatReplacementConflict, type ReplacementConflict } from '@/utils/leaveReplacementRules';
import { useFormDraft } from '@/hooks/useFormDraft';
import { DraftRestoreBanner } from '@/components/shared/DraftRestoreBanner';

interface EmployeeData {
  id: string;
  first_name: string;
  last_name: string;
  department: string | null;
  position: string | null;
  total_leave_days: number;
  used_leave_days: number;
  employee_record_id: string | null;
}

interface ColleagueOption {
  id: string;
  name: string;
  position: string | null;
}

interface LeaveRequestFormProps {
  onSubmitted: () => void;
}

export function LeaveRequestForm({ onSubmitted }: LeaveRequestFormProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const { isDemo } = useDemoMode();

  const [employeeData, setEmployeeData] = useState<EmployeeData | null>(null);
  const [colleagues, setColleagues] = useState<ColleagueOption[]>([]);
  const [customHolidayDates, setCustomHolidayDates] = useState<string[]>([]);
  const [carryoverDays, setCarryoverDays] = useState(0);
  const [carryoverLabel, setCarryoverLabel] = useState(String(new Date().getFullYear() - 1));
  const [bonusDays, setBonusDays] = useState(0);
  const [reservedDays, setReservedDays] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [replacementId, setReplacementId] = useState('');
  const [signature, setSignature] = useState<string | null>(null);
  const [workingDays, setWorkingDays] = useState(0);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [delegateReminderOpen, setDelegateReminderOpen] = useState(false);
  const [delegatePeriod, setDelegatePeriod] = useState<{ start: string; end: string } | null>(null);
  const [travelConflicts, setTravelConflicts] = useState<PeriodConflict[]>([]);
  const [replacementConflicts, setReplacementConflicts] = useState<ReplacementConflict[]>([]);
  const [checkingReplacement, setCheckingReplacement] = useState(false);
  const [incomingDelegationCount, setIncomingDelegationCount] = useState(0);

  // Salvare automată a completării (draft local, 7 zile)
  const draft = useFormDraft('leave-request', { startDate, endDate, replacementId });
  const restoreDraft = (d: { startDate: string; endDate: string; replacementId: string }) => {
    if (d.startDate) setStartDate(d.startDate);
    if (d.endDate) setEndDate(d.endDate);
    if (d.replacementId) setReplacementId(d.replacementId);
    draft.clear();
  };


  // Avertizare live dacă perioada se suprapune cu o deplasare înregistrată de HR
  useEffect(() => {
    if (!startDate || !endDate || !user || !employeeData) { setTravelConflicts([]); return; }
    let active = true;
    fetchOwnPeriodConflicts({ userId: user.id, epdId: employeeData.id, startDate, endDate })
      .then((list) => { if (active) setTravelConflicts(list); })
      .catch(() => { if (active) setTravelConflicts([]); });
    return () => { active = false; };
  }, [startDate, endDate, user, employeeData]);

  // Înlocuitorul trebuie să fie disponibil pe toată perioada cererii.
  useEffect(() => {
    setReplacementConflicts([]);
    if (!replacementId || !startDate || !endDate) return;
    let active = true;
    setCheckingReplacement(true);
    const timer = window.setTimeout(() => {
      void supabase.functions.invoke('manage-leave-replacements', {
        body: { action: 'check-replacement', replacement_epd_id: replacementId, start_date: startDate, end_date: endDate },
      }).then(({ data, error }) => {
        if (!active) return;
        if (error) console.warn('Verificarea înlocuitorului nu a reușit', error);
        else setReplacementConflicts((data?.conflicts || []) as ReplacementConflict[]);
      }).finally(() => { if (active) setCheckingReplacement(false); });
    }, 250);
    return () => { active = false; window.clearTimeout(timer); };
  }, [replacementId, startDate, endDate]);

  // Dacă solicitantul are deja o delegare primită, îi oferim calea directă pentru transferul ștafetei.
  useEffect(() => {
    if (!user || !startDate || !endDate) { setIncomingDelegationCount(0); return; }
    let active = true;
    void supabase.from('leave_approval_delegates').select('id')
      .eq('delegate_user_id', user.id).eq('is_active', true)
      .lte('start_date', endDate).gte('end_date', startDate)
      .then(({ data }) => { if (active) setIncomingDelegationCount((data || []).length); });
    return () => { active = false; };
  }, [user, startDate, endDate]);


  useEffect(() => {
    if (user) {
      fetchEmployeeData();
      fetchCustomHolidays();
    }
  }, [user]);

  useEffect(() => {
    if (startDate && endDate) {
      calculateWorkingDays();
    } else {
      setWorkingDays(0);
      setWarnings([]);
    }
  }, [startDate, endDate, customHolidayDates]);

  const fetchEmployeeData = async () => {
    if (!user) return;
    setLoading(true);

    // Get employee record
    const { data: record } = await supabase
      .from('employee_records')
      .select('id, total_leave_days, used_leave_days')
      .eq('user_id', user.id)
      .maybeSingle();

    if (!record) {
      setLoading(false);
      return;
    }

    // Get personal data
    const { data: pd } = await supabase
      .from('employee_personal_data')
      .select('id, first_name, last_name, department, position, total_leave_days, used_leave_days, employee_record_id')
      .eq('employee_record_id', record.id)
      .maybeSingle();

    if (pd) {
      setEmployeeData({
        ...pd,
        total_leave_days: record.total_leave_days ?? pd.total_leave_days ?? 21,
        used_leave_days: record.used_leave_days ?? pd.used_leave_days ?? 0,
      });

      // Fetch colleagues from same department
      if (pd.department) {
        const { data: deptColleagues } = await supabase
          .from('employee_personal_data')
          .select('id, first_name, last_name, position')
          .eq('department', pd.department)
          .eq('is_archived', false)
          .neq('id', pd.id);

        // Fetch cross-department replacement overrides through a secure RPC,
        // because direct EPD reads are intentionally restricted by department.
        const { data: overrides } = await supabase.rpc('get_leave_replacement_options' as never, {
          _employee_epd_id: pd.id,
        } as never);

        const overrideColleagues = ((overrides || []) as Array<{
          id: string;
          first_name: string;
          last_name: string;
          job_position: string | null;
        }>).map(c => ({
          id: c.id,
          first_name: c.first_name,
          last_name: c.last_name,
          position: c.job_position,
        }));

        const merged = [...(deptColleagues || []), ...overrideColleagues];
        const seen = new Set<string>();
        const unique = merged.filter(c => {
          if (seen.has(c.id)) return false;
          seen.add(c.id);
          return true;
        });

        setColleagues(
          unique.map(c => ({
            id: c.id,
            name: `${c.last_name} ${c.first_name}`,
            position: c.position,
          }))
        );
      }


      // Fetch carryover & bonus
      const currentYear = new Date().getFullYear();
      const { data: carryovers } = await supabase
        .from('leave_carryover')
        .select('remaining_days, from_year')
        .eq('employee_personal_data_id', pd.id)
        .eq('to_year', currentYear).is('closed_at', null);

      const { data: bonuses } = await supabase
        .from('leave_bonus')
        .select('bonus_days')
        .eq('employee_personal_data_id', pd.id)
        .eq('year', currentYear);

      setCarryoverDays((carryovers || []).reduce((s, c) => s + c.remaining_days, 0));
      const yrs = [...new Set((carryovers || []).filter(c => c.remaining_days > 0).map(c => c.from_year))].sort();
      setCarryoverLabel(yrs.length ? yrs.join(', ') : String(currentYear - 1));
      setBonusDays((bonuses || []).reduce((s, b) => s + b.bonus_days, 0));

      // Zilele din cererile care așteaptă aprobarea sunt deja rezervate
      const { data: pendingOwn } = await supabase
        .from('leave_requests')
        .select('working_days')
        .eq('epd_id', pd.id)
        .eq('is_demo', false)
        .in('status', ['pending_director', 'pending_department_head', 'pending_srus'] as any);
      setReservedDays((pendingOwn || []).reduce((s, r) => s + (r.working_days || 0), 0));
    }

    setLoading(false);
  };

  const fetchCustomHolidays = async () => {
    const { data } = await supabase.from('custom_holidays').select('holiday_date');
    setCustomHolidayDates((data || []).map(h => h.holiday_date));
  };

  const calculateWorkingDays = () => {
    if (!startDate || !endDate) return;

    try {
      const start = parseISO(startDate);
      const end = parseISO(endDate);
      if (end < start) {
        setWorkingDays(0);
        setWarnings(['Data de sfârșit trebuie să fie după data de început.']);
        return;
      }

      const allDays = eachDayOfInterval({ start, end });
      const w: string[] = [];
      let count = 0;

      allDays.forEach(day => {
        if (!isDayOff(day, customHolidayDates)) {
          count++;
        } else if (isPublicHoliday(day)) {
          w.push(`${format(day, 'dd.MM.yyyy')} este sărbătoare legală`);
        }
      });

      if (count === 0) {
        w.push('Perioada selectată nu conține zile lucrătoare.');
      }

      setWorkingDays(count);
      setWarnings(w);
    } catch {
      setWorkingDays(0);
    }
  };

  const requestYear = startDate ? parseInt(startDate.slice(0, 4), 10) : new Date().getFullYear();
  // Soldurile afișate sunt cele ale anului în curs, indiferent de anul cererii
  const balanceYear = new Date().getFullYear();
  const currentYearBalance = Math.max(0, (employeeData?.total_leave_days ?? 0) - (employeeData?.used_leave_days ?? 0));
  const totalOpenDays = currentYearBalance + carryoverDays + bonusDays;
  const balanceGate = leaveBalanceGate({ available: totalOpenDays, reserved: isDemo ? 0 : reservedDays, requested: workingDays });
  const availableDays = balanceGate.free;

  // Calculate how days would be deducted: 2025 carryover first, then 2026
  const deductionBreakdown = (() => {
    if (workingDays <= 0) return { from2025: 0, from2026: 0 };
    const from2025 = Math.min(workingDays, carryoverDays);
    const from2026 = workingDays - from2025;
    return { from2025, from2026 };
  })();

  const handleSubmit = async () => {
    if (!user || !employeeData || !signature || !startDate || !endDate) {
      toast({ title: 'Eroare', description: 'Completați toate câmpurile și semnați cererea.', variant: 'destructive' });
      return;
    }

    // Validate minimum start date is today (no past dates allowed)
    const today = format(new Date(), 'yyyy-MM-dd');
    if (startDate < today) {
      toast({ title: 'Eroare', description: 'Data de început trebuie să fie cel puțin ziua de azi. Nu puteți depune concediu pentru o dată trecută.', variant: 'destructive' });
      return;
    }

    if (workingDays <= 0) {
      toast({ title: 'Eroare', description: 'Perioada selectată nu conține zile lucrătoare.', variant: 'destructive' });
      return;
    }

    if (workingDays > availableDays) {
      toast({ title: 'Sold insuficient', description: `Nu aveți suficiente zile disponibile (${availableDays} zile). Zilele din ${balanceYear + 1} pot fi folosite doar după deschiderea anului. Pentru o cerere pe ${balanceYear + 1}, mergeți la Resurse Umane cu o cerere în format fizic (modelul este în Formulare → Model cerere de concediu).`, variant: 'destructive' });
      return;
    }

    // Ref-based guard against rapid double-clicks
    if (submittingRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);

    // Blocare: orice suprapunere cu o cerere/concediu/deplasare existentă
    const periodConflicts = await fetchOwnPeriodConflicts({
      userId: user.id,
      epdId: employeeData.id,
      startDate,
      endDate,
    });
    if (periodConflicts.length > 0) {
      const c = periodConflicts[0];
      const isTravel = c.leaveType === TRAVEL_LEAVE_TYPE;
      toast({
        title: isTravel ? 'Suprapunere cu deplasare' : 'Perioadă deja solicitată',
        description: `Aveți deja ${formatConflict(c)}. Nu puteți depune o nouă cerere pentru aceeași perioadă. Dacă perioada inițială e greșită, contactați SRUS pentru anulare.`,
        variant: 'destructive',
      });
      setSubmitting(false);
      submittingRef.current = false;
      return;
    }

    if (replacementId) {
      const { data: availability, error: availabilityError } = await supabase.functions.invoke('manage-leave-replacements', {
        body: { action: 'check-replacement', replacement_epd_id: replacementId, start_date: startDate, end_date: endDate },
      });
      const conflicts = (availability?.conflicts || []) as ReplacementConflict[];
      if (availabilityError || availability?.error || conflicts.length > 0) {
        setReplacementConflicts(conflicts);
        toast({
          title: 'Înlocuitor indisponibil',
          description: conflicts.length > 0 ? 'Colegul are un concediu aprobat sau în așteptare în această perioadă. Selectați alt înlocuitor.' : 'Disponibilitatea înlocuitorului nu a putut fi verificată. Încercați din nou.',
          variant: 'destructive',
        });
        setSubmitting(false);
        submittingRef.current = false;
        return;
      }
    }

    const selectedColleague = colleagues.find(c => c.id === replacementId);

    // Lookup designated approver: per-employee first, then per-department fallback
    let designatedApproverId: string | null = null;
    const { data: approverMapping } = await supabase
      .from('leave_approvers')
      .select('approver_user_id')
      .eq('employee_user_id', user.id)
      .maybeSingle();

    if (canActOnLeaveRequest(user.id, approverMapping?.approver_user_id)) {
      designatedApproverId = approverMapping!.approver_user_id;
    }
    if (!designatedApproverId && employeeData.department) {
      // Fallback: check department-level approver; a self-assignment is ignored.
      const { data: deptApprover } = await supabase
        .from('leave_department_approvers')
        .select('approver_user_id')
        .eq('department', employeeData.department)
        .maybeSingle();
      if (canActOnLeaveRequest(user.id, deptApprover?.approver_user_id)) {
        designatedApproverId = deptApprover!.approver_user_id;
      }
    }

    const { data: insertedRequest, error } = await supabase.from('leave_requests').insert({
      user_id: user.id,
      epd_id: employeeData.id,
      start_date: startDate,
      end_date: endDate,
      working_days: workingDays,
      year: requestYear,
      replacement_name: selectedColleague?.name || '',
      replacement_position: selectedColleague?.position || '',
      replacement_epd_id: replacementId || null,
      status: 'pending_department_head' as any,
      employee_signature: signature,
      employee_signed_at: new Date().toISOString(),
      director_approved_at: new Date().toISOString(),
      approver_id: designatedApproverId,
      is_demo: isDemo,
    } as any).select('id, request_number').single();

    if (error) {
      console.error('Error creating leave request:', error);
      const isDuplicate = error.code === '23505' || error.code === '23P01';
      const isReplacementConflict = error.message?.includes('Înlocuitorul selectat');
      const isNoBalance = error.message?.includes('Sold de concediu insuficient');
      toast({
        title: isNoBalance ? 'Sold insuficient' : isDuplicate ? 'Cerere duplicat' : isReplacementConflict ? 'Înlocuitor indisponibil' : 'Eroare',
        description: isNoBalance
          ? `Nu aveți suficiente zile disponibile. Zilele din ${balanceYear + 1} pot fi folosite doar după deschiderea anului. Pentru o cerere pe ${balanceYear + 1}, mergeți la Resurse Umane cu o cerere în format fizic (modelul este în Formulare → Model cerere de concediu).`
          : isDuplicate
          ? 'Există deja o cerere activă pentru aceeași perioadă. Nu se poate trimite din nou.'
          : isReplacementConflict
            ? 'Colegul are un concediu aprobat sau în așteptare în această perioadă. Selectați alt înlocuitor.'
            : 'Nu s-a putut trimite cererea.',
        variant: 'destructive',
      });
    } else {
      // Skip notifications and emails in demo mode
      if (!isDemo && insertedRequest) {
        const employeeName = `${employeeData.last_name} ${employeeData.first_name}`;
        const notifMsg = `${employeeName} a depus cererea ${insertedRequest.request_number} (${workingDays} zile, ${formatDate(startDate)} - ${formatDate(endDate)}). Verifică și aprobă cererea.`;
        
        if (designatedApproverId) {
          // Notify the designated approver directly
          await supabase.from('notifications').insert({
            user_id: designatedApproverId,
            title: 'Cerere nouă de concediu',
            message: notifMsg,
            type: 'warning',
            related_type: 'leave_request',
            related_id: insertedRequest.id,
          });

          // Also notify active delegate if the approver has one
          const today = new Date().toISOString().split('T')[0];
          const { data: activeDelegates } = await supabase
            .from('leave_approval_delegates' as any)
            .select('delegate_user_id')
            .eq('delegator_user_id', designatedApproverId)
            .eq('is_active', true)
            .lte('start_date', today)
            .gte('end_date', today);

          if (activeDelegates && activeDelegates.length > 0) {
            for (const del of activeDelegates) {
              if (!canActOnLeaveRequest(user.id, (del as any).delegate_user_id)) continue;
              await supabase.from('notifications').insert({
                user_id: (del as any).delegate_user_id,
                title: 'Cerere nouă de concediu (înlocuitor)',
                message: `[Ca înlocuitor] ${notifMsg}`,
                type: 'warning',
                related_type: 'leave_request',
                related_id: insertedRequest.id,
              });
            }
          }
        } else if (employeeData.department) {
          // Fallback: notify all dept heads in same department
          const { data: deptHeadProfiles } = await supabase
            .from('profiles')
            .select('user_id, department')
            .eq('department', employeeData.department);

          if (deptHeadProfiles) {
            for (const profile of deptHeadProfiles) {
              if (!canActOnLeaveRequest(user.id, profile.user_id)) continue;
              const { data: roleData } = await supabase
                .from('user_roles')
                .select('role')
                .eq('user_id', profile.user_id)
                .in('role', ['sef', 'sef_srus'])
                .maybeSingle();

              if (roleData) {
                await supabase.from('notifications').insert({
                  user_id: profile.user_id,
                  title: 'Cerere nouă de concediu',
                  message: notifMsg,
                  type: 'warning',
                  related_type: 'leave_request',
                  related_id: insertedRequest.id,
                });
              }
            }
          }
        }
      }

      toast({ title: isDemo ? '[DEMO] Cerere trimisă' : 'Cerere trimisă', description: isDemo ? 'Cererea demo a fost creată cu succes. Nu afectează datele reale.' : 'Cererea de concediu a fost trimisă la șeful de compartiment pentru aprobare.' });

      // Trimite email doar în modul real (non-demo)
      if (!isDemo) {
        const selectedColleagueForEmail = colleagues.find(c => c.id === replacementId);
        let delegateUserIds: string[] = [];
        if (designatedApproverId) {
          const today = new Date().toISOString().split('T')[0];
          const { data: activeDels } = await supabase
            .from('leave_approval_delegates' as any)
            .select('delegate_user_id')
            .eq('delegator_user_id', designatedApproverId)
            .eq('is_active', true)
            .lte('start_date', today)
            .gte('end_date', today);
          delegateUserIds = (activeDels || [])
            .map((d: any) => d.delegate_user_id)
            .filter((delegateId: string) => canActOnLeaveRequest(user.id, delegateId));
        }

        supabase.functions.invoke('notify-leave-email', {
          body: {
            employee_name: `${employeeData.last_name} ${employeeData.first_name}`,
            department: employeeData.department,
            request_number: insertedRequest!.request_number,
            start_date: formatDate(startDate),
            end_date: formatDate(endDate),
            working_days: workingDays,
            replacement_name: selectedColleagueForEmail?.name || '',
            approver_user_id: designatedApproverId || null,
            delegate_user_ids: delegateUserIds,
            request_id: insertedRequest!.id,
            app_origin: window.location.origin,
          },
        }).then(res => {
          if (res.error) console.warn('Email notification failed:', res.error);
          else console.log('Email notification sent successfully');
        }).catch(err => console.warn('Email notification error:', err));
      }

      draft.clear();
      onSubmitted();

      // Reminder for approvers (department heads / designated approvers) to set a delegate
      try {
        const [{ data: deptAppr }, { data: empAppr }] = await Promise.all([
          supabase.from('leave_department_approvers').select('id').eq('approver_user_id', user.id).limit(1),
          supabase.from('leave_approvers').select('id').eq('approver_user_id', user.id).limit(1),
        ]);
        const isApprover = (deptAppr?.length || 0) > 0 || (empAppr?.length || 0) > 0;
        if (isApprover) {
          const { data: existingDelegates } = await supabase
            .from('leave_approval_delegates' as any)
            .select('id, start_date, end_date, is_active')
            .eq('delegator_user_id', user.id)
            .eq('is_active', true)
            .lte('start_date', endDate)
            .gte('end_date', startDate);

          if (!existingDelegates || existingDelegates.length === 0) {
            setDelegatePeriod({ start: startDate, end: endDate });
            setDelegateReminderOpen(true);
          }
        }
      } catch (e) {
        console.warn('Delegate reminder check failed:', e);
      }
    }

    setSubmitting(false);
    submittingRef.current = false;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!employeeData) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          Nu s-au găsit datele angajatului. Contactați departamentul HR.
        </CardContent>
      </Card>
    );
  }

  return (
    <>
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarIcon className="w-5 h-5" />
          Cerere Concediu de Odihnă
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <DraftRestoreBanner draft={draft} onRestore={restoreDraft} label="Ai o cerere începută, salvată automat" />
        {isDemo && (
          <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-sm flex items-center gap-2">
            <CalendarIcon className="w-4 h-4 flex-shrink-0" />
            Această cerere este de exercițiu (Mod Demo). Nu va afecta soldul real de concediu.
          </div>
        )}
        {/* Auto-filled info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg bg-muted/50 border border-border">
          <div>
            <Label className="text-xs text-muted-foreground">Nume și prenume</Label>
            <p className="font-medium">{employeeData.last_name} {employeeData.first_name}</p>
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Funcția</Label>
            <p className="font-medium">{employeeData.position || 'N/A'}</p>
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Compartimentul</Label>
            <p className="font-medium">{employeeData.department || 'N/A'}</p>
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Sold concediu disponibil</Label>
            <p className="font-medium text-primary">
              {availableDays} zile
            </p>
            <div className="text-xs text-muted-foreground space-y-0.5 mt-1">
              <p>• {employeeData.total_leave_days} cuvenite {balanceYear} − {employeeData.used_leave_days} utilizate = <strong>{currentYearBalance}</strong></p>
              {carryoverDays > 0 && <p>• {carryoverDays} zile report {carryoverLabel}</p>}
              {bonusDays > 0 && <p>• {bonusDays} zile Sold+ (suplimentar)</p>}
              {!isDemo && reservedDays > 0 && <p>• − {reservedDays} zile în cereri care așteaptă aprobarea</p>}
            </div>
            {carryoverDays > 0 && (
              <p className="text-xs text-amber-600 dark:text-amber-400 mt-1">
                ⚠ Se consumă mai întâi soldul din {carryoverLabel} ({carryoverDays} zile disponibile)
              </p>
            )}
          </div>
        </div>

        {balanceGate.blocked && (
          <div role="alert" className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
            <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <p>
              <strong>Nu mai aveți zile de concediu disponibile.</strong> Nu puteți depune o cerere nouă, nici pentru {balanceYear + 1}: zilele din {balanceYear + 1} pot fi folosite doar după deschiderea anului, la 1 ianuarie. Dacă doriți totuși o cerere pentru {balanceYear + 1}, mergeți la Resurse Umane cu o cerere în format fizic. Modelul îl găsiți în <Link to="/formulare" className="font-semibold underline underline-offset-2">Formulare → Model cerere de concediu</Link>.
            </p>
          </div>
        )}
        {!balanceGate.blocked && balanceGate.exceeds && (
          <div role="alert" className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
            <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <p>Ați selectat {workingDays} zile lucrătoare, dar aveți doar {availableDays} zile disponibile. Zilele din {balanceYear + 1} nu pot fi folosite în avans. Dacă doriți totuși o cerere pentru {balanceYear + 1}, mergeți la Resurse Umane cu o cerere în format fizic. Modelul îl găsiți în <Link to="/formulare" className="font-semibold underline underline-offset-2">Formulare → Model cerere de concediu</Link>.</p>
          </div>
        )}

        {/* Period selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="start_date">Data început *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="start_date"
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !startDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {startDate ? format(parseISO(startDate), 'dd.MM.yyyy') : <span>Selectați data</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-1" align="start">
                <Calendar
                  mode="single"
                  selected={startDate ? parseISO(startDate) : undefined}
                  onSelect={(date) => {
                    if (date) {
                      const v = format(date, 'yyyy-MM-dd');
                      if (isWeekend(date)) {
                        toast({ title: 'Zi nelucrătoare', description: 'Sâmbăta și duminica nu pot fi selectate.', variant: 'destructive' });
                        setStartDate('');
                        return;
                      }
                      setStartDate(v);
                    } else {
                      setStartDate('');
                    }
                  }}
                  disabled={(date) => {
                    const now = new Date();
                    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                    return date < today || isWeekend(date);
                  }}
                  locale={ro}
                  weekStartsOn={1}
                  initialFocus
                  className={cn("p-3 pointer-events-auto")}
                />
              </PopoverContent>
            </Popover>
            <p className="text-xs text-muted-foreground">Sâmbăta și duminica sunt nelucrătoare.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="end_date">Data sfârșit *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="end_date"
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !endDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {endDate ? format(parseISO(endDate), 'dd.MM.yyyy') : <span>Selectați data</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-1" align="start">
                <Calendar
                  mode="single"
                  selected={endDate ? parseISO(endDate) : undefined}
                  onSelect={(date) => {
                    if (date) {
                      const v = format(date, 'yyyy-MM-dd');
                      if (isWeekend(date)) {
                        toast({ title: 'Zi nelucrătoare', description: 'Sâmbăta și duminica nu pot fi selectate.', variant: 'destructive' });
                        setEndDate('');
                        return;
                      }
                      setEndDate(v);
                    } else {
                      setEndDate('');
                    }
                  }}
                  disabled={(date) => {
                    const now = new Date();
                    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                    const minDate = startDate ? parseISO(startDate) : today;
                    return date < minDate || isWeekend(date);
                  }}
                  locale={ro}
                  weekStartsOn={1}
                  initialFocus
                  className={cn("p-3 pointer-events-auto")}
                />
              </PopoverContent>
            </Popover>
            <p className="text-xs text-muted-foreground">Sâmbăta și duminica sunt nelucrătoare.</p>
          </div>
        </div>

        {/* Working days display */}
        {workingDays > 0 && (
          <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 space-y-1">
            <p className="font-medium text-primary">
              Zile lucrătoare solicitate: <strong>{workingDays}</strong>
            </p>
            {carryoverDays > 0 && workingDays > 0 && (
              <p className="text-xs text-muted-foreground">
                Se vor consuma: <strong>{deductionBreakdown.from2025} zile din report {carryoverLabel}</strong>
                {deductionBreakdown.from2026 > 0 && <> și <strong>{deductionBreakdown.from2026} zile din soldul {balanceYear}</strong></>}
              </p>
            )}
          </div>
        )}

        {/* Warnings */}
        {warnings.length > 0 && (
          <div className="p-3 rounded-lg bg-warning/10 border border-warning/20 space-y-1">
            {warnings.map((w, i) => (
              <p key={i} className="text-sm flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0" />
                {w}
              </p>
            ))}
          </div>
        )}

        {/* Conflict cu deplasare înregistrată de HR */}
        {travelConflicts.length > 0 && (
          <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30 space-y-1">
            <p className="text-sm font-medium text-destructive flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
              Aveți deja o cerere sau o absență în această perioadă
            </p>
            {travelConflicts.map((c, i) => (
              <p key={i} className="text-xs text-destructive/90 ml-6">• {formatConflict(c)}</p>
            ))}
            <p className="text-xs text-muted-foreground ml-6">
              Nu puteți depune o nouă cerere peste o perioadă deja solicitată. Alegeți altă perioadă sau contactați SRUS.
            </p>
          </div>
        )}

        {incomingDelegationCount > 0 && (
          <div className="rounded-lg border border-warning/30 bg-warning/10 p-3 text-sm space-y-2">
            <p className="flex items-center gap-2 font-medium"><AlertTriangle className="h-4 w-4 text-warning" /> Aveți o înlocuire pentru aprobări în această perioadă</p>
            <p className="text-xs text-muted-foreground">Dacă plecați în concediu, transferați ștafeta altui coleg ca cererile să nu rămână fără aprobator.</p>
            <Button type="button" variant="outline" size="sm" onClick={() => {
              const sp = new URLSearchParams(window.location.search);
              sp.set('tab', 'delegate');
              window.history.pushState({}, '', `${window.location.pathname}?${sp.toString()}`);
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}>Deschide transferul ștafetei</Button>
          </div>
        )}

        {/* Replacement */}
        <div className="space-y-2">
          <Label>Înlocuitor pe perioada concediului</Label>
          <Select value={replacementId} onValueChange={setReplacementId}>
            <SelectTrigger>
              <SelectValue placeholder="Selectați înlocuitorul" />
            </SelectTrigger>
            <SelectContent>
              {colleagues.map(c => (
                <SelectItem key={c.id} value={c.id}>
                  {c.name} {c.position ? `- ${c.position}` : ''}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {colleagues.length === 0 && (
            <p className="text-xs text-muted-foreground">
              Nu s-au găsit colegi în același departament.
            </p>
          )}
          {checkingReplacement && <p className="flex items-center gap-2 text-xs text-muted-foreground"><Loader2 className="h-3 w-3 animate-spin" /> Verificăm disponibilitatea înlocuitorului…</p>}
          {replacementConflicts.length > 0 && (
            <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              <p className="flex items-center gap-2 font-medium"><AlertTriangle className="h-4 w-4" /> Înlocuitorul nu poate fi ales</p>
              {replacementConflicts.map((conflict, index) => <p key={index} className="ml-6 mt-1 text-xs">• {formatReplacementConflict(conflict)}</p>)}
              <p className="ml-6 mt-1 text-xs">Selectați alt coleg sau modificați perioada.</p>
            </div>
          )}
        </div>

        {/* Signature */}
        <SignaturePad
          onSave={setSignature}
          existingSignature={signature}
          label="Semnătura angajat"
        />

        {/* Submit */}
        <div className="flex justify-end">
          <Button
            onClick={handleSubmit}
            disabled={submitting || checkingReplacement || replacementConflicts.length > 0 || !signature || !startDate || !endDate || workingDays <= 0 || travelConflicts.length > 0 || balanceGate.blocked || balanceGate.exceeds}
            className="gap-2"
          >
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            Trimite Cererea
          </Button>
        </div>
      </CardContent>
    </Card>

    <Dialog open={delegateReminderOpen} onOpenChange={setDelegateReminderOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-primary" />
            Desemnați un înlocuitor pentru aprobări?
          </DialogTitle>
          <DialogDescription className="pt-2 space-y-2">
            <span className="block">
              Întrucât aveți atribuții de aprobare a cererilor de concediu, vă recomandăm să desemnați un coleg care să preia temporar aceste responsabilități pe perioada absenței dumneavoastră
              {delegatePeriod && (
                <> (<strong>{formatDate(delegatePeriod.start)} – {formatDate(delegatePeriod.end)}</strong>)</>
              )}.
            </span>
            <span className="block text-xs text-muted-foreground">
              Această setare este opțională și poate fi configurată oricând din tab-ul <strong>Înlocuitor</strong>.
            </span>
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2 sm:gap-2">
          <Button
            variant="outline"
            onClick={() => {
              setDelegateReminderOpen(false);
              toast({
                title: 'Reminder',
                description: 'Puteți desemna un înlocuitor oricând din tab-ul „Înlocuitor".',
              });
            }}
          >
            Mai târziu
          </Button>
          <Button
            onClick={() => {
              setDelegateReminderOpen(false);
              const sp = new URLSearchParams(window.location.search);
              sp.set('tab', 'delegate');
              if (delegatePeriod) {
                sp.set('from', delegatePeriod.start);
                sp.set('to', delegatePeriod.end);
              }
              window.history.pushState({}, '', `${window.location.pathname}?${sp.toString()}`);
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
            className="gap-2"
          >
            <UserCheck className="w-4 h-4" />
            Setează acum
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
    </>
  );
}
