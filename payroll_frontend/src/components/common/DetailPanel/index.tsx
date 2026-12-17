import type { ReactNode } from 'react'
import type { DetailPanelVariant } from '../../../types/common.types'
import './DetailPanel.css'

interface DetailPanelProps {
  title: string
  caption?: ReactNode
  variant?: DetailPanelVariant
  className?: string
  children: ReactNode
}

/** Reusable bordered section used by the compensation modal. */
const DetailPanel = ({
  title,
  caption,
  variant = 'muted',
  className,
  children,
}: DetailPanelProps) => (
  <section className={`detail-panel detail-panel--${variant}${className ? ` ${className}` : ''}`}>
    <header className="detail-panel__header">
      <h3 className="detail-panel__title">{title}</h3>
      {caption ? <span className="detail-panel__caption">{caption}</span> : null}
    </header>
    <div className="detail-panel__body">{children}</div>
  </section>
)

export default DetailPanel
