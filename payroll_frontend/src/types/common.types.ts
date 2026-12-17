/**
 * Shared primitive types used across the payroll application.
 * Keeping these aliases in one place makes domain code easier to evolve.
 */

export type SalaryGrade = 'G1' | 'G2' | 'G3' | 'G4' | 'G5' | 'G6'

export type SalaryNotch = 'N1' | 'N2' | 'N3' | 'N4'

/** Visual tone used by metric cards and amount rows. */
export type MetricTone = 'default' | 'primary' | 'inverse'

export type AmountTone = 'default' | 'primary' | 'danger'

export type DetailPanelVariant = 'muted' | 'plain'

export type StatusTone = 'success' | 'warning' | 'neutral'

/** Calendar months used when configuring payroll periods. */
export type PayrollMonth =
  | 'January'
  | 'February'
  | 'March'
  | 'April'
  | 'May'
  | 'June'
  | 'July'
  | 'August'
  | 'September'
  | 'October'
  | 'November'
  | 'December'

export type PayrollPeriodStatus = 'Processed' | 'Pending'
