import type { ReactNode } from 'react'
import './Header.css'

interface HeaderProps {
  title: string
  description: string
  extra?: ReactNode
}

/**
 * Page header shared by every route.
 * Pages supply their own title, description, and optional right-hand actions.
 */
const Header = ({ title, description, extra }: HeaderProps) => (
  <header className="page-header">
    <div className="page-header__content">
      <h1 className="page-header__title">{title}</h1>
      <p className="page-header__description">{description}</p>
    </div>
    {extra ? <div className="page-header__extra">{extra}</div> : null}
  </header>
)

export default Header
