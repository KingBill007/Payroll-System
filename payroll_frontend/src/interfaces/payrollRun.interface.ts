import type { PayrollMonth, PayrollPeriodStatus } from '../types/common.types'

/** A payroll cycle that employee runs are processed against. */
export interface PayrollPeriod {
  id: string
  name: string
  year: number
  startMonth: PayrollMonth
  endMonth: PayrollMonth
  status: PayrollPeriodStatus
}

/** A single employee row inside a payroll run. */
export interface PayrollEntry {
  employeeId: number
  name: string
  basic: number
  allowances: number
  taxable: number
  statutory: number
  pfEmployee: number
  pfEmployer: number
  netPay: number
}

/** Aggregate totals displayed in the run summary KPI cards. */
export interface PayrollRunTotals {
  employees: number
  totalEarnings: number
  totalGross: number
  totalNet: number
  totalAllowances: number
  totalTaxable: number
  pfEmployeeTotal: number
  pfEmployerTotal: number
}

/** Payload collected by the add-payroll-period form. */
export interface CreatePayrollPeriodInput {
  name: string
  year: number
  startMonth: PayrollMonth
  endMonth: PayrollMonth
}
