import type { ReactNode } from 'react'
import type { MetricTone } from '../../../types/common.types'
import './MetricCard.css'

interface MetricCardProps {
  label: string
  value: ReactNode
  tone?: MetricTone
}

const MetricCard = ({ label, value, tone = 'default' }: MetricCardProps) => (
  <article className={`metric-card metric-card--${tone}`}>
    <span className="metric-card__label">{label}</span>
    <span className="metric-card__value">{value}</span>
  </article>
)

export default MetricCard
