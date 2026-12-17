import { Col, Row } from 'antd'
import type { EmployeeMetrics } from '../../../interfaces'
import { formatCurrency } from '../../../utils'
import MetricCard from '../../common/MetricCard'

interface UsersSummaryProps {
  metrics: EmployeeMetrics
}

/** Headline compensation metrics displayed above the users directory. */
const UsersSummary = ({ metrics }: UsersSummaryProps) => (
  <section aria-label="Compensation overview">
    <Row gutter={[16, 16]}>
      <Col xs={24} sm={8}>
        <MetricCard label="Total Monthly Basic" value={formatCurrency(metrics.totalBasic)} />
      </Col>
      <Col xs={24} sm={8}>
        <MetricCard
          label="PF Enrolled Staff"
          value={`${metrics.pfEnrolledCount} of ${metrics.totalEmployees}`}
          tone="primary"
        />
      </Col>
      <Col xs={24} sm={8}>
        <MetricCard label="Active Tax Reliefs" value={`${metrics.taxReliefCount} Assigned`} />
      </Col>
    </Row>
  </section>
)

export default UsersSummary
