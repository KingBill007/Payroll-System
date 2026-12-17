/** A single notch and its monthly basic salary value. */
export interface SalaryNotchConfig {
  name: string
  value: number
}

/** A salary grade with its configurable notches. */
export interface SalaryGradeConfig {
  code: string
  title: string
  notches: SalaryNotchConfig[]
}

/** Payload accepted by the add-grade form. */
export interface CreateSalaryGradeInput {
  code: string
  title: string
}

/** Payload accepted by the add-notch form. */
export interface CreateSalaryNotchInput {
  name: string
  value: number
}
