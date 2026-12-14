import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PayslipAssignmentCell, PayslipAssignmentDialog } from './PayslipAssignment';

const employee = { id: 'employee-1', first_name: 'Ion', last_name: 'Popescu' };
const slip = {
  id: 'slip-1', name_detected: 'POPESCU ION', marca_detected: '123', match_status: 'matched',
  employee_epd_id: employee.id,
};

afterEach(cleanup);

describe('payslip employee assignment', () => {
  it('renders 263 editable rows without mounting 263 employee selectors', () => {
    render(<div>{Array.from({ length: 263 }, (_, index) => (
      <PayslipAssignmentCell
        key={index}
        slip={{ ...slip, id: `slip-${index}` }}
        employee={employee}
        busy={false}
        onEdit={vi.fn()}
      />
    ))}</div>);

    expect(screen.getAllByRole('button', { name: 'Schimbă' })).toHaveLength(263);
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
  });

  it('mounts one employee selector only when the assignment dialog is open', () => {
    const { rerender } = render(
      <PayslipAssignmentDialog slip={null} employees={[employee]} busy={false} onAssign={vi.fn()} onClose={vi.fn()} />,
    );
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument();

    rerender(
      <PayslipAssignmentDialog slip={slip} employees={[employee]} busy={false} onAssign={vi.fn()} onClose={vi.fn()} />,
    );
    expect(screen.getByRole('combobox', { name: 'Angajat asociat' })).toBeInTheDocument();
    expect(screen.getAllByRole('combobox')).toHaveLength(1);
  });
});
