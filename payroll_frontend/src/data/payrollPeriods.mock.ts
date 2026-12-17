import type { PayrollPeriod } from '../interfaces'

/**
 * Seed payroll periods for the payroll-runs workspace.
 * Replace this module with an API/service call when the backend endpoints are ready.
 */
export const payrollPeriodSeed: PayrollPeriod[] = [
  {
    id: 'dec-2026',
    name: 'December 2026',
    year: 2026,
    startMonth: 'December',
    endMonth: 'December',
    status: 'Processed',
  },
  {
    id: 'nov-2026',
    name: 'November 2026',
    year: 2026,
    startMonth: 'November',
    endMonth: 'November',
    status: 'Processed',
  },
  {
    id: 'oct-2026',
    name: 'October 2026',
    year: 2026,
    startMonth: 'October',
    endMonth: 'October',
    status: 'Processed',
  },
  {
    id: 'q4-bonus-2026',
    name: 'Q4 Bonus Cycle',
    year: 2026,
    startMonth: 'October',
    endMonth: 'December',
    status: 'Pending',
  },
]
