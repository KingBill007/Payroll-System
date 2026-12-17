import type { PayrollMonth, SalaryGrade, SalaryNotch } from '../types/common.types'
import type {
  AllowanceCalculationMethod,
  DeductionCalculationMethod,
  TaxReliefOption,
} from '../interfaces'

/** Number of employees shown per page in the users table. */
export const PAGE_SIZE = 6

/** Number of allowance types and grade assignments shown per page. */
export const ALLOWANCE_PAGE_SIZE = 5

/** Number of payroll periods shown per page. */
export const PAYROLL_PERIOD_PAGE_SIZE = 5

/** Number of rows shown per page across the deductions and tax tables. */
export const DEDUCTION_PAGE_SIZE = 5
export const PF_PAGE_SIZE = 5
export const TAX_RELIEF_PAGE_SIZE = 5
export const PAYE_BRACKET_PAGE_SIZE = 5

/** Months selectable when defining a payroll period. */
export const PAYROLL_MONTHS: PayrollMonth[] = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

/** Year pre-filled in the add-payroll-period form. */
export const PAYROLL_PERIOD_DEFAULT_YEAR = 2027

/** Calculation methods offered when defining an allowance type. */
export const ALLOWANCE_METHOD_OPTIONS: {
  value: AllowanceCalculationMethod
  label: string
}[] = [
  { value: 'Fixed', label: 'Fixed Amount (GHS)' },
  { value: '% of Salary', label: '% of Salary' },
]

/** Defaults applied when opening the add-allowance-type form. */
export const ALLOWANCE_DEFAULT_DURATION = 12
export const ALLOWANCE_DEFAULT_MIN = 200
export const ALLOWANCE_DEFAULT_MAX = 2500

/** Calculation methods offered when defining a statutory deduction. */
export const DEDUCTION_METHOD_OPTIONS: {
  value: DeductionCalculationMethod
  label: string
}[] = [
  { value: '% of Salary', label: '% of Salary' },
  { value: 'Fixed', label: 'Fixed Amount' },
]

/** Defaults applied when opening the add-deduction-type form. */
export const DEDUCTION_DEFAULT_DURATION = 12

/** Allowed provident fund contribution range (percent of basic salary). */
export const PF_MIN_RATE = 0
export const PF_MAX_RATE = 25

/** Country pre-filled when adding a tax relief category. */
export const TAX_RELIEF_DEFAULT_COUNTRY = 'GH'

/** Highest payable PAYE rate, expressed as a percentage. */
export const PAYE_MAX_RATE = 100

/** Statutory employee SSNIT contribution (Tier 1 & 2). */
export const SSNIT_RATE = 0.055

/** Simplified PAYE calculation used when a new employee is created. */
export const PAYE_RELIEF_BASE = 490
export const PAYE_RATE = 0.175

/** Default provident fund contribution percentage applied on enrolment. */
export const DEFAULT_PF_PERCENT = 5

/** Current payroll tax year. */
export const TAX_YEAR = 2026

export const GRADE_NOTCH_SALARY: Record<SalaryGrade, Record<SalaryNotch, number>> = {
  G1: { N1: 2500, N2: 2700, N3: 2900, N4: 3100 },
  G2: { N1: 3200, N2: 3400, N3: 3600, N4: 3850 },
  G3: { N1: 4500, N2: 4800, N3: 5100, N4: 5400 },
  G4: { N1: 6200, N2: 6800, N3: 7200, N4: 7600 },
  G5: { N1: 9200, N2: 9550, N3: 9900, N4: 10300 },
  G6: { N1: 11200, N2: 11800, N3: 12400, N4: 13000 },
}

export const GRADE_OPTIONS: { value: SalaryGrade; label: string }[] = [
  { value: 'G1', label: 'Grade 1 (G1)' },
  { value: 'G2', label: 'Grade 2 (G2)' },
  { value: 'G3', label: 'Grade 3 (G3)' },
  { value: 'G4', label: 'Grade 4 (G4)' },
  { value: 'G5', label: 'Grade 5 (G5)' },
  { value: 'G6', label: 'Grade 6 (G6)' },
]

/** Human-readable grade titles shared by salary and allowance configuration. */
export const GRADE_TITLES: Record<SalaryGrade, string> = {
  G1: 'Junior Support',
  G2: 'Associate',
  G3: 'Officer',
  G4: 'Senior Officer',
  G5: 'Manager',
  G6: 'Director',
}

/** Grade options that include the grade title, e.g. `G4 — Senior Officer`. */
export const GRADE_TITLED_OPTIONS: { value: SalaryGrade; label: string }[] = (
  Object.keys(GRADE_TITLES) as SalaryGrade[]
).map((grade) => ({
  value: grade,
  label: `${grade} — ${GRADE_TITLES[grade]}`,
}))

export const NOTCH_OPTIONS: { value: SalaryNotch; label: string }[] = [
  { value: 'N1', label: 'Notch 1 (N1)' },
  { value: 'N2', label: 'Notch 2 (N2)' },
  { value: 'N3', label: 'Notch 3 (N3)' },
  { value: 'N4', label: 'Notch 4 (N4)' },
]

export const TAX_RELIEF_OPTIONS: TaxReliefOption[] = [
  { code: 'MRG-01', category: 'Marriage / Responsibility', annualAmount: 1200 },
  { code: 'EDU-02', category: 'Child Education', annualAmount: 1800 },
  { code: 'DEP-03', category: 'Aged Dependant', annualAmount: 1000 },
  { code: 'AGE-04', category: 'Old Age', annualAmount: 1500 },
]

export const PF_ENROLMENT_OPTIONS = [
  { value: 'false', label: 'Not Enrolled' },
  { value: 'true', label: 'Enrolled (5.0% Employee / 5.0% Employer)' },
]

/** Provident fund tiers offered when creating an employee. */
export const PF_TIER_OPTIONS: { value: number; label: string }[] = [
  { value: 0, label: 'Not enrolled' },
  { value: 5, label: 'Enrolled — Standard (5% Employee / 5% Employer)' },
  { value: 7.5, label: 'Enrolled — Enhanced (7.5% Employee / 7.5% Employer)' },
  { value: 10, label: 'Enrolled — Executive (10% Employee / 10% Employer)' },
]
