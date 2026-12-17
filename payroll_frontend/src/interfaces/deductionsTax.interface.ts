import type { SalaryGrade } from '../types/common.types'

/** How a configured statutory deduction is calculated. */
export type DeductionCalculationMethod = 'Fixed' | '% of Salary'

/** A statutory deduction amount applied to a specific salary grade. */
export interface DeductionGradeAssignment {
  grade: SalaryGrade
  amount: number
}

/** A reusable statutory deduction configured for the organisation. */
export interface DeductionType {
  id: string
  name: string
  code: string
  method: DeductionCalculationMethod
  durationMonths: number
  assignments: DeductionGradeAssignment[]
}

/** Payload collected by the add-deduction-type form. */
export interface CreateDeductionTypeInput {
  name: string
  code: string
  method: DeductionCalculationMethod
  durationMonths: number
}

/** Payload collected by the assign-deduction-to-grade form. */
export interface AssignDeductionInput {
  deductionTypeId: string
  grade: SalaryGrade
  amount: number
}

/** Organisation-wide provident fund contribution rates. */
export interface ProvidentFundRates {
  employeePct: number
  employerPct: number
}

/** An employee enrolled in the provident fund. */
export interface ProvidentFundMember {
  id: string
  name: string
  grade: SalaryGrade
  employeePct: number
  employerPct: number
}

/** Employee who is eligible to be enrolled in the provident fund. */
export interface ProvidentFundCandidate {
  id: number
  name: string
  grade: SalaryGrade
}

/** A tax relief category employees can claim against PAYE. */
export interface TaxReliefCategory {
  id: string
  name: string
  code: string
  country: string
  maxAmount: number
}

/** Payload collected by the add-tax-relief-category form. */
export interface CreateTaxReliefCategoryInput {
  name: string
  code: string
  country: string
  maxAmount: number
}

/** Payload collected by the assign-tax-relief-to-user form. */
export interface AssignTaxReliefInput {
  employeeName: string
  categoryId: string
  annualAmount: number
  year: number
}

/** A tax relief claim assigned to an employee for a tax year. */
export interface TaxReliefAssignment {
  id: string
  employeeName: string
  categoryId: string
  annualAmount: number
  year: number
}

/** Employee option offered by the tax relief assignment form. */
export interface TaxReliefEmployeeOption {
  id: number
  name: string
}

/** A single PAYE income tax band. */
export interface PayeBracket {
  id: string
  lower: number
  upper: number
  rate: number
}

/** Payload collected by the create-PAYE-bracket form. */
export interface CreatePayeBracketInput {
  lower: number
  upper: number
  rate: number
}
