import type { SalaryGrade, SalaryNotch } from '../types/common.types'
import type { Allowance } from './allowance.interface'
import type { Deduction } from './deduction.interface'
import type { TaxRelief } from './taxRelief.interface'

export interface Employee {
  id: number
  employeeId?: string
  name: string
  email: string
  grade: SalaryGrade | null
  notch: SalaryNotch | null
  basic: number
  allowances: Allowance[]
  deductions: Deduction[]
  pfEnrolled: boolean
  pfEmployeePct: number
  pfEmployerPct: number
  taxRelief: TaxRelief | null
}

export interface EmployeeTotals {
  allowancesTotal: number
  totalEarnings: number
  pfEmployeeAmount: number
  pfEmployerAmount: number
  deductionsTotal: number
  netPay: number
}

export interface EmployeeMetrics {
  totalEmployees: number
  totalBasic: number
  pfEnrolledCount: number
  taxReliefCount: number
}

/** Payload accepted by the add-user form and the employees hook. */
export interface CreateEmployeeInput {
  firstName: string
  lastName: string
  email: string
  employeeId?: string
  grade?: SalaryGrade
  notch?: SalaryNotch
  pfPercent?: number | null
  taxReliefCode?: string
  taxReliefAmount?: number | null
  taxReliefYear?: number | null
}

/** Values collected by the inline edit form in the detail modal. */
export interface EditEmployeeFormValues {
  name: string
  email: string
  grade: SalaryGrade
  notch: SalaryNotch
  pfEnrolled: 'true' | 'false'
  taxReliefCode?: string
}

/** Normalised payload consumed by `updateEmployee`. */
export interface UpdateEmployeeInput {
  name: string
  email: string
  grade: SalaryGrade | null
  notch: SalaryNotch | null
  pfEnrolled: boolean
  taxReliefCode?: string
}
