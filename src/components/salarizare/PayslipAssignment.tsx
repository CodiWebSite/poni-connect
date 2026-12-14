import { useEffect, useState } from 'react';
import { Loader2, UserCheck, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export interface PayslipEmployee {
  id: string;
  first_name: string;
  last_name: string;
}

export interface PayslipAssignmentSlip {
  id: string;
  name_detected: string;
  marca_detected: string | null;
  match_status: string;
  employee_epd_id: string | null;
}

interface CellProps {
  slip: PayslipAssignmentSlip;
  employee?: PayslipEmployee;
  busy: boolean;
  onEdit: (slipId: string) => void;
}

export function PayslipAssignmentCell({ slip, employee, busy, onEdit }: CellProps) {
  const employeeName = employee ? `${employee.last_name} ${employee.first_name}` : null;

  if (slip.match_status === 'distributed') {
    return <span className="text-xs text-muted-foreground">{employeeName ?? '—'}</span>;
  }

  return (
    <div className="flex min-w-44 max-w-64 items-center gap-2">
      <span className="min-w-0 flex-1 truncate text-xs text-muted-foreground" title={employeeName ?? 'Neasociat'}>
        {employeeName ?? 'Neasociat'}
      </span>
      <Button size="sm" variant="outline" className="h-8 shrink-0 px-2 text-xs" disabled={busy} onClick={() => onEdit(slip.id)}>
        {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <UserCheck className="h-3.5 w-3.5" />}
        {employee ? 'Schimbă' : 'Asociază'}
      </Button>
    </div>
  );
}

interface DialogProps {
  slip: PayslipAssignmentSlip | null;
  employees: PayslipEmployee[];
  busy: boolean;
  onAssign: (slipId: string, employeeId: string) => Promise<boolean>;
  onClose: () => void;
}

export function PayslipAssignmentDialog({ slip, employees, busy, onAssign, onClose }: DialogProps) {
  const [employeeId, setEmployeeId] = useState('');

  useEffect(() => {
    setEmployeeId(slip?.employee_epd_id ?? '');
  }, [slip?.id, slip?.employee_epd_id]);

  const save = async () => {
    if (!slip || !employeeId) return;
    if (await onAssign(slip.id, employeeId)) onClose();
  };

  return (
    <Dialog open={!!slip} onOpenChange={(open) => { if (!open && !busy) onClose(); }}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Asociere fluturaș</DialogTitle>
          <DialogDescription>
            {slip?.name_detected} {slip?.marca_detected ? `· marcă ${slip.marca_detected}` : ''}
          </DialogDescription>
        </DialogHeader>
        <Select value={employeeId} onValueChange={setEmployeeId} disabled={busy}>
          <SelectTrigger aria-label="Angajat asociat">
            <SelectValue placeholder="Alege angajat…" />
          </SelectTrigger>
          <SelectContent>
            {employees.map((employee) => (
              <SelectItem key={employee.id} value={employee.id}>
                {employee.last_name} {employee.first_name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <DialogFooter>
          <Button variant="outline" disabled={busy} onClick={onClose}>Renunță</Button>
          <Button disabled={!employeeId || busy || employeeId === slip?.employee_epd_id} onClick={save}>
            {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Users className="mr-2 h-4 w-4" />}
            Salvează asocierea
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
