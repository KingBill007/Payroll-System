import type { PayrollRunTotals } from '../../../interfaces'
import { formatCurrency } from '../../../utils'
import MetricCard from '../../common/MetricCard'
import './PayrollRunSummary.css'

interface PayrollRunSummaryProps {
  totals: PayrollRunTotals
}

/** Eight headline totals for the active payroll run. */
const PayrollRunSummary = ({ totals }: PayrollRunSummaryProps) => (
  <section className="payroll-summary" aria-label="Payroll run totals">
    <MetricCard label="Employees" value={totals.employees} />
    <MetricCard label="Total Earnings" value={formatCurrency(totals.totalEarnings)} />
    <MetricCard label="Total Gross" value={formatCurrency(totals.totalGross)} />
    <MetricCard label="Total Net" value={formatCurrency(totals.totalNet)} tone="inverse" />
    <MetricCard label="Total Allowances" value={formatCurrency(totals.totalAllowances)} />
    <MetricCard label="Total Taxable Income" value={formatCurrency(totals.totalTaxable)} />
    <MetricCard
      label="PF Employee Total"
      value={formatCurrency(totals.pfEmployeeTotal)}
      tone="primary"
    />
    <MetricCard
      label="PF Employer Total"
      value={formatCurrency(totals.pfEmployerTotal)}
      tone="primary"
    />
  </section>
)

export default PayrollRunSummary
