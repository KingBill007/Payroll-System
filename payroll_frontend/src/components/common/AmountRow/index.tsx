import type { ReactNode } from 'react'
import type { AmountTone } from '../../../types/common.types'
import { formatCurrency } from '../../../utils'
import './AmountRow.css'

interface AmountRowProps {
  label: ReactNode
  value: number
  variant?: 'default' | 'total'
  tone?: AmountTone
}

/** Reusable label/amount row for earnings, deductions, PF, and relief breakdowns. */
const AmountRow = ({ label, value, variant = 'default', tone = 'default' }: AmountRowProps) => (
  <div className={`amount-row amount-row--${variant}`}>
    <span className="amount-row__label">{label}</span>
    <span className={`amount-row__value amount-row__value--${tone}`}>{formatCurrency(value)}</span>
  </div>
)

export default AmountRow
