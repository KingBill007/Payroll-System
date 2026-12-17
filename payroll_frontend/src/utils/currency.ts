/** Round a monetary value to two decimal places without floating-point drift. */
export const roundCurrency = (value: number): number =>
  Math.round((value + Number.EPSILON) * 100) / 100

/** Format a number as Ghana cedis, e.g. `GHS 6,800.00`. */
export const formatCurrency = (value: number): string =>
  `GHS ${value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
