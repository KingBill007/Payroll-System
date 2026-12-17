import { GRADE_NOTCH_SALARY } from '../constants'
import type { Employee, EmployeeMetrics, EmployeeTotals } from '../interfaces'
import type { SalaryGrade, SalaryNotch } from '../types/common.types'
import { roundCurrency } from './currency'

/** Derive every earnings/deduction total used by the users table and detail modal. */
export const calculateEmployeeTotals = (employee: Employee): EmployeeTotals => {
  const allowancesTotal = roundCurrency(
    employee.allowances.reduce((sum, allowance) => sum + allowance.amount, 0),
  )
  const totalEarnings = roundCurrency(employee.basic + allowancesTotal)
  const pfEmployeeAmount = employee.pfEnrolled
    ? roundCurrency(employee.basic * (employee.pfEmployeePct / 100))
    : 0
  const pfEmployerAmount = employee.pfEnrolled
    ? roundCurrency(employee.basic * (employee.pfEmployerPct / 100))
    : 0
  const statutoryDeductions = employee.deductions.reduce(
    (sum, deduction) => sum + deduction.amount,
    0,
  )
  const deductionsTotal = roundCurrency(statutoryDeductions + pfEmployeeAmount)
  const netPay = roundCurrency(totalEarnings - deductionsTotal)

  return {
    allowancesTotal,
    totalEarnings,
    pfEmployeeAmount,
    pfEmployerAmount,
    deductionsTotal,
    netPay,
  }
}

/** Aggregate headline metrics shown above the users table. */
export const calculateEmployeeMetrics = (employees: Employee[]): EmployeeMetrics => ({
  totalEmployees: employees.length,
  totalBasic: roundCurrency(employees.reduce((sum, employee) => sum + employee.basic, 0)),
  pfEnrolledCount: employees.filter((employee) => employee.pfEnrolled).length,
  taxReliefCount: employees.filter((employee) => employee.taxRelief !== null).length,
})

/** Build a two-letter avatar label from a full name. */
export const getInitials = (name: string): string =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

/** `G4 · N2` style label, falling back to an em dash when unassigned. */
export const formatGradeNotch = (
  grade: SalaryGrade | null,
  notch: SalaryNotch | null,
): string => `${grade ?? '—'} · ${notch ?? '—'}`

/** Look up the basic salary for a grade/notch pair, if one exists. */
export const getBasicSalary = (
  grade?: SalaryGrade | null,
  notch?: SalaryNotch | null,
): number | null => {
  if (!grade || !notch) return null
  return GRADE_NOTCH_SALARY[grade]?.[notch] ?? null
}
