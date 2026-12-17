import type { AllowanceType } from '../interfaces'

/**
 * Human-readable label for an allowance type, e.g. `Housing Allowance (HSG)`.
 * Used by assignment selects, tables, and success messages.
 */
export const formatAllowanceLabel = (type: Pick<AllowanceType, 'name' | 'code'>): string =>
  `${type.name} (${type.code})`
