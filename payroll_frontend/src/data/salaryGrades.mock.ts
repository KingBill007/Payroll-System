import { GRADE_NOTCH_SALARY, GRADE_TITLES } from '../constants'
import type { SalaryGradeConfig } from '../interfaces'
import type { SalaryGrade, SalaryNotch } from '../types/common.types'

const NOTCH_ORDER: SalaryNotch[] = ['N1', 'N2', 'N3', 'N4']

/**
 * Seed salary structure for the basic-salary workspace.
 * Values come from the same grade/notch table used by employee creation.
 */
export const salaryGradeSeed: SalaryGradeConfig[] = (
  Object.keys(GRADE_NOTCH_SALARY) as SalaryGrade[]
).map((code) => ({
  code,
  title: GRADE_TITLES[code],
  notches: NOTCH_ORDER.map((name) => ({
    name,
    value: GRADE_NOTCH_SALARY[code][name],
  })),
}))
