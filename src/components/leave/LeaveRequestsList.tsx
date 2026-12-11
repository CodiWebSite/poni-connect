import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Loader2, FileText, Trash2, Download } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { ro } from 'date-fns/locale';
import { useToast } from '@/hooks/use-toast';
import { generateLeaveDocx } from '@/utils/generateLeaveDocx';
import { useDemoMode } from '@/contexts/DemoModeContext';
import { isLeaveRequestOwnedByUser } from '@/utils/leaveOwnership';

const statusLabels: Record<string, string> = {
  draft: 'Ciornă',
  pending_department_head: 'Așteptare Șef Comp.',
  pending_srus: 'Așteptare SRUS',
  approved: 'Aprobată',
  rejected: 'Respinsă',
};

const statusColors: Record<string, string> = {
  draft: 'bg-muted text-muted-foreground',
  pending_department_head: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  pending_srus: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
  approved: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  rejected: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
};

interface LeaveRequestsListProps {
  refreshTrigger: number;
}

export function LeaveRequestsList({ refreshTrigger }: LeaveRequestsListProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const { isDemo } = useDemoMode();
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) fetchMyRequests();
  }, [user, refreshTrigger, isDemo]);

  const fetchMyRequests = async () => {
    if (!user) return;
    setLoading(true);

    const query = supabase
      .from('leave_requests')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    const [{ data }, { data: recordData }] = await Promise.all([
      isDemo ? (query as any).eq('is_demo', true) : (query as any).or('is_demo.eq.false,is_demo.is.null'),
      supabase.from('employee_records').select('id').eq('user_id', user.id).maybeSingle(),
    ]);

    let ownEpdId: string | null = null;
    if (recordData?.id) {
      const { data: epdData } = await supabase
        .from('employee_personal_data')
        .select('id')
        .eq('employee_record_id', recordData.id)
        .maybeSingle();
      ownEpdId = epdData?.id ?? null;
    }

    const filteredRequests = (data || []).filter((request: any) =>
      isLeaveRequestOwnedByUser({ requestEpdId: request.epd_id, ownerEpdId: ownEpdId })
    );

    setRequests(filteredRequests);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Sigur doriți să ștergeți această cerere?')) return;

    const { error } = await supabase.from('leave_requests').delete().eq('id', id);
    if (error) {
      toast({ title: 'Eroare', description: 'Nu s-a putut șterge cererea.', variant: 'destructive' });
    } else {
      toast({ title: 'Șters', description: 'Cererea a fost ștearsă.' });
      fetchMyRequests();
    }
  };

  const handleDownload = async (request: any) => {
    // Get employee data for the docx
    const { data: epd } = await supabase
      .from('employee_personal_data')
      .select('first_name, last_name, department, position, grade, total_leave_days, used_leave_days')
      .eq('id', request.epd_id)
      .maybeSingle();

    // Get carryover data, including consumed report. The DOCX needs the year of the report
    // even when remaining_days is already 0, so it can reconstruct the balance before the request.
    let carryoverDays = 0;
    let carryoverInitialDays = 0;
    let carryoverFromYear: number | undefined;
    if (request.epd_id) {
      const { data: carryoverData } = await supabase
        .from('leave_carryover')
        .select('remaining_days, initial_days, from_year, to_year')
        .eq('employee_personal_data_id', request.epd_id)
        .eq('to_year', Math.min(request.year, new Date().getFullYear()))
        .order('from_year', { ascending: true });
      const relevantCarryovers = (carryoverData || []).filter((c: any) =>
        Math.max(0, c.initial_days || 0) > 0 || Math.max(0, c.remaining_days || 0) > 0
      );
      if (relevantCarryovers.length > 0) {
        carryoverDays = relevantCarryovers.reduce((sum: number, c: any) => sum + Math.max(0, c.remaining_days || 0), 0);
        carryoverInitialDays = relevantCarryovers.reduce((sum: number, c: any) => sum + Math.max(0, c.initial_days || 0), 0);
        carryoverFromYear = relevantCarryovers[0].from_year;
      }
    }

    // Fetch full leave request data (signatures, approver info)
    const { data: lrData } = await supabase
      .from('leave_requests')
      .select('srus_officer_name, srus_signature, srus_signed_at, dept_head_signature, dept_head_id, director_id, dept_head_approved_at, updated_at')
      .eq('id', request.id)
      .maybeSingle();

    const toTimestamp = (value: string | null | undefined) => {
      if (!value) return 0;
      const parsed = new Date(value).getTime();
      return Number.isFinite(parsed) ? parsed : 0;
    };

    const restoreBalance = (currentLive: number, carryLive: number, totalCurrentYear: number, daysToRestore: number) => {
      let currentBefore = currentLive;
      let carryBefore = carryLive;
      let restore = Math.max(0, daysToRestore);
      const roomInCurrentYear = Math.max(0, totalCurrentYear - currentBefore);
      const restoreToCurrent = Math.min(restore, roomInCurrentYear);
      currentBefore += restoreToCurrent;
      restore -= restoreToCurrent;
      if (restore > 0) carryBefore += restore;
      return { currentBefore, carryBefore };
    };

    let currentYearRemainingAtRequest: number | undefined;
    let carryoverRemainingAtRequest: number | undefined;
    const totalCurrentYear = epd?.total_leave_days ?? 0;
    const currentYearRemainingLive = Math.max(0, totalCurrentYear - (epd?.used_leave_days ?? 0));
    const requestDeductedAt = toTimestamp((lrData as any)?.srus_signed_at || (lrData as any)?.updated_at || request.updated_at || request.created_at);

    if (request.status === 'approved' && request.epd_id) {
      const { data: approvedRequests } = await supabase
        .from('leave_requests')
        .select('id, working_days, year, status, srus_signed_at, updated_at, created_at')
        .eq('epd_id', request.epd_id)
        .eq('year', request.year)
        .eq('status', 'approved' as any);

      const daysToRestore = (approvedRequests || [])
        .filter((r: any) => toTimestamp(r.srus_signed_at || r.updated_at || r.created_at) >= requestDeductedAt)
        .reduce((sum: number, r: any) => sum + Math.max(0, Number(r.working_days) || 0), 0);

      const restored = restoreBalance(currentYearRemainingLive, carryoverDays, totalCurrentYear, daysToRestore);
      currentYearRemainingAtRequest = restored.currentBefore;
      carryoverRemainingAtRequest = restored.carryBefore;
    }

    // Get dept head and director names
    let deptHeadName: string | undefined;
    let directorName: string | undefined;
    const approverIds = [lrData?.dept_head_id, lrData?.director_id].filter(Boolean);
    if (approverIds.length > 0) {
      const { data: approverProfiles } = await supabase
        .from('profiles')
        .select('user_id, full_name')
        .in('user_id', approverIds);
      (approverProfiles || []).forEach(p => {
        if (p.user_id === lrData?.dept_head_id) deptHeadName = p.full_name;
        if (p.user_id === lrData?.director_id) directorName = p.full_name;
      });
    }

    await generateLeaveDocx({
      employeeName: epd ? `${epd.last_name} ${epd.first_name}` : '',
      employeePosition: epd?.position || '',
      employeeGrade: epd?.grade || undefined,
      department: epd?.department || '',
      workingDays: request.working_days,
      year: request.year,
      startDate: request.start_date,
      endDate: request.end_date,
      replacementName: request.replacement_name,
      replacementPosition: request.replacement_position || '',
      requestDate: format(parseISO(request.created_at), 'dd.MM.yyyy'),
      requestNumber: request.request_number,
      isApproved: request.status === 'approved',
      alreadyDeducted: currentYearRemainingAtRequest === undefined && request.status === 'approved',

      employeeSignature: request.employee_signature,
      totalLeaveDays: epd?.total_leave_days ?? 0,
      usedLeaveDays: epd?.used_leave_days ?? 0,
      carryoverDays,
      carryoverInitialDays,
      carryoverFromYear,
      currentYearRemainingAtRequest,
      carryoverRemainingAtRequest,
      srusOfficerName: (lrData as any)?.srus_officer_name || undefined,
      srusSignature: (lrData as any)?.srus_signature || undefined,
      approvalDate: lrData?.dept_head_approved_at ? format(parseISO(lrData.dept_head_approved_at), 'dd.MM.yyyy') : undefined,
      deptHeadSignature: (lrData as any)?.dept_head_signature || undefined,
      deptHeadName,
      directorName,
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  if (requests.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          Nu aveți cereri de concediu depuse.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {requests.map(r => (
        <Card key={r.id} data-request-id={r.id}>
          <CardContent className="pt-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  <span className="font-mono text-sm">{r.request_number}</span>
                   <Badge className={`text-xs ${statusColors[r.status] || ''}`}>
                     {statusLabels[r.status] || r.status}
                   </Badge>
                   {(r as any).is_demo && (
                     <Badge className="text-xs bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">DEMO</Badge>
                   )}
                </div>
                <p className="text-sm">
                  <strong>{r.working_days} zile</strong> • {format(parseISO(r.start_date), 'dd MMM yyyy', { locale: ro })} – {format(parseISO(r.end_date), 'dd MMM yyyy', { locale: ro })}
                </p>
                <p className="text-xs text-muted-foreground">
                  Înlocuitor: {r.replacement_name} • Depusă: {format(parseISO(r.created_at), 'dd.MM.yyyy HH:mm', { locale: ro })}
                </p>
                {r.status === 'rejected' && r.rejection_reason && (
                  <p className="text-xs text-destructive mt-1">
                    Motiv respingere: {r.rejection_reason}
                  </p>
                )}
              </div>

              <div className="flex gap-2 flex-shrink-0">
                <Button variant="ghost" size="sm" onClick={() => handleDownload(r)}>
                  <Download className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => handleDelete(r.id)} className="text-destructive hover:text-destructive">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
