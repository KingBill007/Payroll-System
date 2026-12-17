import { Button, Empty, Form, InputNumber, Select, Table } from 'antd'
import type { TableColumnsType } from 'antd'
import { PF_MAX_RATE, PF_MIN_RATE, PF_PAGE_SIZE } from '../../../constants'
import type {
  ProvidentFundCandidate,
  ProvidentFundMember,
  ProvidentFundRates,
} from '../../../interfaces'
import { formatPercentage } from '../../../utils'
import StatusTag from '../../common/StatusTag'
import '../DeductionsTaxPanel.css'
import '../DeductionsTaxTable.css'

interface PfRatesCardProps {
  rates: ProvidentFundRates
  onSave: (rates: ProvidentFundRates) => boolean
}

/** Organisation-wide provident fund contribution rates. */
const PfRatesCard = ({ rates, onSave }: PfRatesCardProps) => {
  const [form] = Form.useForm<ProvidentFundRates>()

  const handleFinish = (values: ProvidentFundRates) => {
    onSave({
      employeePct: values.employeePct,
      employerPct: values.employerPct,
    })
  }

  return (
    <section className="dt-card" aria-label="Provident fund rates">
      <h2 className="dt-card__title">Provident Fund Rates</h2>

      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={handleFinish}
        initialValues={rates}
      >
        <div className="dt-form">
          <Form.Item
            name="employeePct"
            label="Employee PF (%)"
            rules={[{ required: true, message: 'Enter the employee rate' }]}
          >
            <InputNumber
              className="dt-form__number font-mono"
              min={PF_MIN_RATE}
              max={PF_MAX_RATE}
              step={0.5}
              precision={1}
            />
          </Form.Item>

          <Form.Item
            name="employerPct"
            label="Employer PF (%)"
            rules={[{ required: true, message: 'Enter the employer rate' }]}
          >
            <InputNumber
              className="dt-form__number font-mono"
              min={PF_MIN_RATE}
              max={PF_MAX_RATE}
              step={0.5}
              precision={1}
            />
          </Form.Item>

          <div className="dt-form__actions">
            <Button type="primary" htmlType="submit">
              Save PF Rates
            </Button>
          </div>
        </div>
      </Form>
    </section>
  )
}

interface EnrollPfMemberCardProps {
  candidates: ProvidentFundCandidate[]
  onEnroll: (employeeId: number) => boolean
}

/** Enrol a non-member employee using the current provident fund rates. */
const EnrollPfMemberCard = ({ candidates, onEnroll }: EnrollPfMemberCardProps) => {
  const [form] = Form.useForm<{ employeeId: number }>()
  const hasCandidates = candidates.length > 0

  const handleFinish = (values: { employeeId: number }) => {
    const enrolled = onEnroll(values.employeeId)
    if (enrolled) form.resetFields()
  }

  return (
    <section className="dt-card" aria-label="Enroll employee in provident fund">
      <h2 className="dt-card__title">Enroll Employee in Provident Fund</h2>

      <Form form={form} layout="vertical" requiredMark={false} onFinish={handleFinish}>
        <div className="dt-form dt-form--inline">
          <Form.Item
            name="employeeId"
            label="Select Employee"
            rules={[{ required: true, message: 'Select an employee' }]}
          >
            <Select
              disabled={!hasCandidates}
              placeholder={
                hasCandidates ? 'Select an employee' : 'All employees are already enrolled'
              }
              options={candidates.map((candidate) => ({
                value: candidate.id,
                label: `${candidate.name} (${candidate.grade})`,
              }))}
            />
          </Form.Item>

          <div className="dt-form__actions">
            <Button type="primary" htmlType="submit" disabled={!hasCandidates}>
              Enroll Employee
            </Button>
          </div>
        </div>
      </Form>
    </section>
  )
}

interface PfMembersTableProps {
  members: ProvidentFundMember[]
  page: number
  onPageChange: (page: number) => void
}

/** Employees enrolled in the provident fund and their contribution rates. */
const PfMembersTable = ({ members, page, onPageChange }: PfMembersTableProps) => {
  const totalPages = Math.max(1, Math.ceil(members.length / PF_PAGE_SIZE))

  const columns: TableColumnsType<ProvidentFundMember> = [
    {
      title: 'Employee',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => <span className="dt-table__name">{name}</span>,
    },
    {
      title: 'Grade',
      dataIndex: 'grade',
      key: 'grade',
      render: (grade: string) => <span className="dt-table__code">{grade}</span>,
    },
    {
      title: 'Employee PF',
      dataIndex: 'employeePct',
      key: 'employeePct',
      align: 'right',
      render: (value: number) => (
        <span className="dt-table__amount">{formatPercentage(value)}</span>
      ),
    },
    {
      title: 'Employer PF',
      dataIndex: 'employerPct',
      key: 'employerPct',
      align: 'right',
      render: (value: number) => (
        <span className="dt-table__amount">{formatPercentage(value)}</span>
      ),
    },
    {
      title: 'Status',
      key: 'status',
      render: () => <StatusTag label="Enrolled" tone="success" />,
    },
  ]

  return (
    <section aria-label="Provident fund members">
      <div className="dt-table-card">
        <Table<ProvidentFundMember>
          rowKey="id"
          columns={columns}
          dataSource={members}
          scroll={{ x: 680 }}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="No employees are enrolled in the Provident Fund."
              />
            ),
          }}
          pagination={{
            current: page,
            pageSize: PF_PAGE_SIZE,
            total: members.length,
            showSizeChanger: false,
            showTotal: () => `Page ${page} of ${totalPages}`,
            onChange: onPageChange,
          }}
        />
      </div>
    </section>
  )
}

interface ProvidentFundPanelProps {
  rates: ProvidentFundRates
  members: ProvidentFundMember[]
  candidates: ProvidentFundCandidate[]
  page: number
  onPageChange: (page: number) => void
  onSaveRates: (rates: ProvidentFundRates) => boolean
  onEnroll: (employeeId: number) => boolean
}

/** Provident fund tab: rate settings, enrolment, and the member table. */
const ProvidentFundPanel = ({
  rates,
  members,
  candidates,
  page,
  onPageChange,
  onSaveRates,
  onEnroll,
}: ProvidentFundPanelProps) => (
  <div className="dt-panel">
    <div className="dt-card-grid">
      <PfRatesCard rates={rates} onSave={onSaveRates} />
      <EnrollPfMemberCard candidates={candidates} onEnroll={onEnroll} />
    </div>

    <PfMembersTable members={members} page={page} onPageChange={onPageChange} />
  </div>
)

export default ProvidentFundPanel
