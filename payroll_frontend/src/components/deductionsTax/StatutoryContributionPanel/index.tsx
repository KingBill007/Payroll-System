import { Button, Empty, Form, Input, InputNumber, Select, Table } from 'antd'
import type { TableColumnsType } from 'antd'
import {
  DEDUCTION_DEFAULT_DURATION,
  DEDUCTION_METHOD_OPTIONS,
  DEDUCTION_PAGE_SIZE,
  GRADE_TITLED_OPTIONS,
} from '../../../constants'
import type {
  AssignDeductionInput,
  CreateDeductionTypeInput,
  DeductionType,
} from '../../../interfaces'
import { formatDeductionAmount, formatDeductionLabel } from '../../../utils'
import '../DeductionsTaxPanel.css'
import '../DeductionsTaxTable.css'

interface AddDeductionTypeCardProps {
  existingCodes: string[]
  onAdd: (input: CreateDeductionTypeInput) => boolean
}

/** Form for defining a reusable statutory deduction type. */
const AddDeductionTypeCard = ({ existingCodes, onAdd }: AddDeductionTypeCardProps) => {
  const [form] = Form.useForm<CreateDeductionTypeInput>()

  const handleFinish = (values: CreateDeductionTypeInput) => {
    const created = onAdd({
      name: values.name.trim(),
      code: values.code.trim().toUpperCase(),
      method: values.method,
      durationMonths: values.durationMonths,
    })

    if (created) form.resetFields()
  }

  return (
    <section className="dt-card" aria-label="Add deduction type">
      <h2 className="dt-card__title">Add Deduction Type</h2>

      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={handleFinish}
        initialValues={{
          name: '',
          code: '',
          method: '% of Salary',
          durationMonths: DEDUCTION_DEFAULT_DURATION,
        }}
      >
        <div className="dt-form">
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: 'Enter a deduction name' }]}
          >
            <Input placeholder="e.g. SSNIT Tier 1" />
          </Form.Item>

          <Form.Item
            name="code"
            label="Code"
            rules={[
              { required: true, message: 'Enter a deduction code' },
              {
                validator: (_, value?: string) => {
                  const code = value?.trim().toUpperCase()
                  if (code && existingCodes.includes(code)) {
                    return Promise.reject(new Error('This code already exists'))
                  }
                  return Promise.resolve()
                },
              },
            ]}
          >
            <Input className="font-mono" placeholder="SSNIT-T1" />
          </Form.Item>

          <Form.Item
            name="method"
            label="Calculation Method"
            rules={[{ required: true, message: 'Select a calculation method' }]}
          >
            <Select options={DEDUCTION_METHOD_OPTIONS} />
          </Form.Item>

          <Form.Item
            name="durationMonths"
            label="Duration (Months)"
            rules={[{ required: true, message: 'Enter a duration' }]}
          >
            <InputNumber
              className="dt-form__number font-mono"
              min={1}
              max={120}
              precision={0}
            />
          </Form.Item>

          <div className="dt-form__actions">
            <Button type="primary" htmlType="submit">
              Add Deduction Type
            </Button>
          </div>
        </div>
      </Form>
    </section>
  )
}

interface AssignDeductionCardProps {
  deductionTypes: DeductionType[]
  onAssign: (input: AssignDeductionInput) => boolean
}

/** Form for applying a configured deduction to a salary grade. */
const AssignDeductionCard = ({ deductionTypes, onAssign }: AssignDeductionCardProps) => {
  const [form] = Form.useForm<AssignDeductionInput>()

  const handleFinish = (values: AssignDeductionInput) => {
    const assigned = onAssign({
      deductionTypeId: values.deductionTypeId,
      grade: values.grade,
      amount: values.amount,
    })

    if (assigned) form.resetFields(['amount'])
  }

  return (
    <section className="dt-card" aria-label="Assign deduction to grade">
      <h2 className="dt-card__title">Assign Deduction to Grade</h2>

      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={handleFinish}
        initialValues={{
          grade: 'G4',
          deductionTypeId: deductionTypes[0]?.id,
        }}
      >
        <div className="dt-form">
          <Form.Item
            name="grade"
            label="Salary Grade"
            rules={[{ required: true, message: 'Select a salary grade' }]}
          >
            <Select options={GRADE_TITLED_OPTIONS} />
          </Form.Item>

          <Form.Item
            name="deductionTypeId"
            label="Deduction Type"
            rules={[{ required: true, message: 'Select a deduction type' }]}
          >
            <Select
              placeholder="Select a deduction"
              options={deductionTypes.map((type) => ({
                value: type.id,
                label: formatDeductionLabel(type),
              }))}
            />
          </Form.Item>

          <Form.Item
            name="amount"
            label="Amount (GHS / %)"
            className="dt-form__span-2"
            rules={[{ required: true, message: 'Enter an amount' }]}
          >
            <InputNumber
              className="dt-form__number font-mono"
              min={0}
              step={0.01}
              precision={2}
              placeholder="e.g. 50.00 or 5.5"
            />
          </Form.Item>

          <div className="dt-form__actions">
            <Button type="primary" htmlType="submit">
              Assign to Grade
            </Button>
          </div>
        </div>
      </Form>
    </section>
  )
}

interface DeductionTypesTableProps {
  deductionTypes: DeductionType[]
  page: number
  onPageChange: (page: number) => void
}

/** Configured statutory deductions with their assigned grades. */
const DeductionTypesTable = ({
  deductionTypes,
  page,
  onPageChange,
}: DeductionTypesTableProps) => {
  const totalPages = Math.max(1, Math.ceil(deductionTypes.length / DEDUCTION_PAGE_SIZE))

  const columns: TableColumnsType<DeductionType> = [
    {
      title: 'Deduction Name',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => <span className="dt-table__name">{name}</span>,
    },
    {
      title: 'Code',
      dataIndex: 'code',
      key: 'code',
      render: (code: string) => <span className="dt-table__code">{code}</span>,
    },
    {
      title: 'Calculation Method',
      dataIndex: 'method',
      key: 'method',
      render: (method: DeductionType['method']) => (
        <span className="dt-table__method">{method}</span>
      ),
    },
    {
      title: 'Duration',
      dataIndex: 'durationMonths',
      key: 'durationMonths',
      align: 'right',
      render: (duration: number) => (
        <span className="dt-table__amount">{duration} mo</span>
      ),
    },
    {
      title: 'Assigned Grades',
      key: 'assignments',
      render: (_, type) =>
        type.assignments.length === 0 ? (
          <span className="dt-table__grades dt-table__grades--empty">None</span>
        ) : (
          <span className="dt-table__grades">
            {type.assignments
              .map(
                (assignment) =>
                  `${assignment.grade} (${formatDeductionAmount(type.method, assignment.amount)})`,
              )
              .join(', ')}
          </span>
        ),
    },
  ]

  return (
    <section aria-label="Deduction types">
      <div className="dt-table-card">
        <Table<DeductionType>
          rowKey="id"
          columns={columns}
          dataSource={deductionTypes}
          scroll={{ x: 880 }}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="No deduction types have been configured."
              />
            ),
          }}
          pagination={{
            current: page,
            pageSize: DEDUCTION_PAGE_SIZE,
            total: deductionTypes.length,
            showSizeChanger: false,
            showTotal: () => `Page ${page} of ${totalPages}`,
            onChange: onPageChange,
          }}
        />
      </div>
    </section>
  )
}

interface StatutoryContributionPanelProps {
  deductionTypes: DeductionType[]
  page: number
  onPageChange: (page: number) => void
  onAddDeduction: (input: CreateDeductionTypeInput) => boolean
  onAssignDeduction: (input: AssignDeductionInput) => boolean
}

/** Statutory contribution tab: deduction types, grade assignments, and the types table. */
const StatutoryContributionPanel = ({
  deductionTypes,
  page,
  onPageChange,
  onAddDeduction,
  onAssignDeduction,
}: StatutoryContributionPanelProps) => (
  <div className="dt-panel">
    <div className="dt-card-grid">
      <AddDeductionTypeCard
        existingCodes={deductionTypes.map((type) => type.code)}
        onAdd={onAddDeduction}
      />
      <AssignDeductionCard
        deductionTypes={deductionTypes}
        onAssign={onAssignDeduction}
      />
    </div>

    <DeductionTypesTable
      deductionTypes={deductionTypes}
      page={page}
      onPageChange={onPageChange}
    />
  </div>
)

export default StatutoryContributionPanel
