import { Tag } from 'antd'
import type { StatusTone } from '../../../types/common.types'
import './StatusTag.css'

interface StatusTagProps {
  label: string
  tone?: StatusTone
}

/**
 * Shared status pill used by the users table and the compensation modal.
 * Keeps "Enrolled / Not Enrolled" styling consistent everywhere.
 */
const StatusTag = ({ label, tone = 'neutral' }: StatusTagProps) => (
  <Tag className={`status-tag status-tag--${tone}`} variant="filled">
    {tone !== 'neutral' && (
      <span className={`status-tag__dot status-tag__dot--${tone}`} aria-hidden="true" />
    )}
    <span>{label}</span>
  </Tag>
)

export default StatusTag
