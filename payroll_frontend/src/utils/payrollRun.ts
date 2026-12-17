import type { Employee, PayrollEntry, PayrollRunTotals } from '../interfaces'
import { roundCurrency } from './currency'
import { calculateEmployeeTotals } from './employee'

/**
 * Convert an employee compensation profile into a payroll-run row.
 * Statutory deductions and provident fund amounts come from the same
 * helpers used by the users directory so both views always agree.
 */
export const buildPayrollEntry = (employee: Employee): PayrollEntry => {
  const totals = calculateEmployeeTotals(employee)
  const ssnit = employee.deductions.find((deduction) => deduction.code === 'SSNIT')?.amount ?? 0
  const statutory = roundCurrency(totals.deductionsTotal - totals.pfEmployeeAmount)
  const taxable = roundCurrency(totals.totalEarnings - ssnit)

  return {
    employeeId: employee.id,
    name: employee.name,
    basic: employee.basic,
    allowances: totals.allowancesTotal,
    taxable,
    statutory,
    pfEmployee: totals.pfEmployeeAmount,
    pfEmployer: totals.pfEmployerAmount,
    netPay: totals.netPay,
  }
}

/** Aggregate payroll entries into the totals shown above the run table. */
export const calculatePayrollRunTotals = (entries: PayrollEntry[]): PayrollRunTotals => {
  const sum = (pick: (entry: PayrollEntry) => number): number =>
    roundCurrency(entries.reduce((total, entry) => total + pick(entry), 0))

  const totalEarnings = sum((entry) => entry.basic + entry.allowances)

  return {
    employees: entries.length,
    totalEarnings,
    totalGross: totalEarnings,
    totalNet: sum((entry) => entry.netPay),
    totalAllowances: sum((entry) => entry.allowances),
    totalTaxable: sum((entry) => entry.taxable),
    pfEmployeeTotal: sum((entry) => entry.pfEmployee),
    pfEmployerTotal: sum((entry) => entry.pfEmployer),
  }
}
