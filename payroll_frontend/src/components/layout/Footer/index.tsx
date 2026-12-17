import { Layout } from 'antd'
import './Footer.css'

const currentYear = new Date().getFullYear()

/** Persistent application footer. */
const Footer = () => (
  <Layout.Footer className="app-footer">
    <span>
      <strong className="app-footer__brand">Payroll</strong> · Ghana payroll management
    </span>
    <span>© {currentYear} Payroll System · Tax year 2026</span>
  </Layout.Footer>
)

export default Footer
