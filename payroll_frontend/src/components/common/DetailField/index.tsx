import type { ReactNode } from 'react'
import './DetailField.css'

interface DetailFieldProps {
  label: string
  value: ReactNode
  mono?: boolean
  primary?: boolean
}

/** Compact label/value pair used in summary strips and two-column detail sections. */
const DetailField = ({ label, value, mono = false, primary = false }: DetailFieldProps) => (
  <div className="detail-field">
    <span className="detail-field__label">{label}</span>
    <span
      className={[
        'detail-field__value',
        mono ? 'detail-field__value--mono' : '',
        primary ? 'detail-field__value--primary' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {value}
    </span>
  </div>
)

export default DetailField
