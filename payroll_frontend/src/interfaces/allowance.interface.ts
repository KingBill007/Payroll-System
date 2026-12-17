import type { SalaryGrade, SalaryNotch } from '../types/common.types'

export interface Allowance {
  name: string
  code: string
  amount: number
}

/** How a configured allowance is calculated. */
export type AllowanceCalculationMethod = 'Fixed' | '% of Salary'

/** A reusable allowance type configured for the organisation. */
export interface AllowanceType {
  id: string
  name: string
  code: string
  method: AllowanceCalculationMethod
  durationMonths: number
  minAmount: number
  maxAmount: number
}

/** A monetary allowance assigned to a grade and notch. */
export interface AllowanceAssignment {
  id: string
  grade: SalaryGrade
  notch: SalaryNotch
  allowanceTypeId: string
  amount: number
}

/** Payload collected by the add-allowance-type form. */
export interface CreateAllowanceTypeInput {
  name: string
  code: string
  method: AllowanceCalculationMethod
  durationMonths: number
  minAmount: number
  maxAmount: number
}

/** Payload collected by the assign-allowance form. */
export interface CreateAllowanceAssignmentInput {
  grade: SalaryGrade
  notch: SalaryNotch
  allowanceTypeId: string
  amount: number
}
