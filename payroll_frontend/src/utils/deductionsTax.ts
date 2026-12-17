import type { DeductionCalculationMethod, DeductionType } from '../interfaces'
import { formatCurrency } from './currency'

/** Human-readable label for a deduction type, e.g. `SSNIT Tier 1 & 2 (SSNIT)`. */
export const formatDeductionLabel = (
  type: Pick<DeductionType, 'name' | 'code'>,
): string => `${type.name} (${type.code})`

/** Format a percentage with one decimal place, e.g. `5.5%`. */
export const formatPercentage = (value: number): string => `${value.toFixed(1)}%`

/**
 * Format a deduction amount according to its calculation method.
 * Percentage-based deductions render as `5.5%`; fixed deductions as `GHS 50.00`.
 */
export const formatDeductionAmount = (
  method: DeductionCalculationMethod,
  amount: number,
): string =>
  method === '% of Salary' ? formatPercentage(amount) : formatCurrency(amount)
