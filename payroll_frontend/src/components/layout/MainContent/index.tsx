import type { ReactNode } from 'react'
import './MainContent.css'

interface MainContentProps {
  children: ReactNode
  className?: string
}

/** Shared content column: consistent width, padding, and vertical rhythm on every page. */
const MainContent = ({ children, className }: MainContentProps) => (
  <main className={`page-main${className ? ` ${className}` : ''}`}>{children}</main>
)

export default MainContent
