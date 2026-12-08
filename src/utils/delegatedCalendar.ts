import { formatInTimeZone } from 'date-fns-tz';

export function delegationToday(now = new Date()): string {
  return formatInTimeZone(now, 'Europe/Bucharest', 'yyyy-MM-dd');
}

export interface DelegatedCalendarLeave {
  employee_id: string;
  employee_name: string;
  department: string;
  start_date: string;
  end_date: string;
  leave_type: string;
}

export function readDelegatedCalendar(value: unknown): { departments: string[]; leaves: DelegatedCalendarLeave[] } {
  if (!value || typeof value !== 'object') return { departments: [], leaves: [] };
  const data = value as Record<string, unknown>;
  return {
    departments: Array.isArray(data.departments) ? data.departments.filter((d): d is string => typeof d === 'string') : [],
    leaves: Array.isArray(data.leaves) ? data.leaves.filter((row): row is DelegatedCalendarLeave =>
      !!row && typeof row === 'object' && ['employee_id', 'employee_name', 'department', 'start_date', 'end_date', 'leave_type']
        .every(key => typeof (row as Record<string, unknown>)[key] === 'string')) : [],
  };
}