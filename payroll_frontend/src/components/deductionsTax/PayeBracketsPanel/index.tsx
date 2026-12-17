import { Button, Empty, Form, InputNumber, Table } from 'antd'
import type { TableColumnsType } from 'antd'
import { PAYE_BRACKET_PAGE_SIZE, PAYE_MAX_RATE } from '../../../constants'
import type { CreatePayeBracketInput, PayeBracket } from '../../../interfaces'
import { formatCurrency, formatPercentage } from '../../../utils'
import '../DeductionsTaxPanel.css'
import '../DeductionsTaxTable.css'

interface AddPayeBracketCardProps {
  onAdd: (input: CreatePayeBracketInput) => boolean
}

/** Form for creating a PAYE income tax band. */
const AddPayeBracketCard = ({ onAdd }: AddPayeBracketCardProps) => {
  const [form] = Form.useForm<CreatePayeBracketInput>()

  const handleFinish = (values: CreatePayeBracketInput) => {
    const created = onAdd({
      lower: values.lower,
      upper: values.upper,
      rate: values.rate,
    })

    if (created) form.resetFields()
  }

  return (
    <section className="dt-card" aria-label="Create PAYE tax bracket">
      <h2 className="dt-card__title">Create PAYE Tax Bracket</h2>

      <Form form={form} layout="vertical" requiredMark={false} onFinish={handleFinish}>
        <div className="dt-form dt-form--paye">
          <Form.Item
            name="lower"
            label="Lower Limit (GHS)"
            rules={[{ required: true, message: 'Enter a lower limit' }]}
          >
            <InputNumber
              className="dt-form__number font-mono"
              min={0}
              step={0.01}
              precision={2}
              placeholder="0.00"
            />
          </Form.Item>

          <Form.Item
            name="upper"
            label="Upper Limit (GHS)"
            dependencies={['lower']}
            rules={[
              { required: true, message: 'Enter an upper limit' },
              ({ getFieldValue }) => ({
                validator: (_, value?: number) => {
                  const lower = getFieldValue('lower') as number | undefined
                  if (value === undefined || value === null || lower === undefined) {
                    return Promise.resolve()
                  }
                  return value > lower
                    ? Promise.resolve()
                    : Promise.reject(new Error('Upper limit must exceed the lower limit'))
                },
              }),
            ]}
          >
            <InputNumber
              className="dt-form__number font-mono"
              min={0}
              step={0.01}
              precision={2}
              placeholder="490.00"
            />
          </Form.Item>

          <Form.Item
            name="rate"
            label="Tax Rate (%)"
            rules={[{ required: true, message: 'Enter a tax rate' }]}
          >
            <InputNumber
              className="dt-form__number font-mono"
              min={0}
              max={PAYE_MAX_RATE}
              step={0.1}
              precision={1}
              placeholder="17.5"
            />
          </Form.Item>

          <div className="dt-form__actions">
            <Button type="primary" htmlType="submit">
              Add Bracket
            </Button>
          </div>
        </div>
      </Form>
    </section>
  )
}

interface PayeBracketsTableProps {
  brackets: PayeBracket[]
  page: number
  onPageChange: (page: number) => void
  onDelete: (id: string) => void
}

/** Configured PAYE tax bands with their rates and delete actions. */
const PayeBracketsTable = ({
  brackets,
  page,
  onPageChange,
  onDelete,
}: PayeBracketsTableProps) => {
  const totalPages = Math.max(1, Math.ceil(brackets.length / PAYE_BRACKET_PAGE_SIZE))

  const columns: TableColumnsType<PayeBracket> = [
    {
      title: 'Lower Limit (GHS)',
      dataIndex: 'lower',
      key: 'lower',
      align: 'right',
      render: (lower: number) => (
        <span className="dt-table__amount">{formatCurrency(lower)}</span>
      ),
    },
    {
      title: 'Upper Limit (GHS)',
      dataIndex: 'upper',
      key: 'upper',
      align: 'right',
      render: (upper: number) => (
        <span className="dt-table__amount">{formatCurrency(upper)}</span>
      ),
    },
    {
      title: 'Rate (%)',
      dataIndex: 'rate',
      key: 'rate',
      align: 'right',
      render: (rate: number) => (
        <span className="dt-table__amount dt-table__amount--primary">
          {formatPercentage(rate)}
        </span>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      align: 'right',
      render: (_, bracket) => (
        <Button danger size="small" onClick={() => onDelete(bracket.id)}>
          Delete
        </Button>
      ),
    },
  ]

  return (
    <section aria-label="PAYE tax brackets">
      <div className="dt-table-card">
        <Table<PayeBracket>
          rowKey="id"
          columns={columns}
          dataSource={brackets}
          scroll={{ x: 620 }}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="No PAYE tax brackets have been configured."
              />
            ),
          }}
          pagination={{
            current: page,
            pageSize: PAYE_BRACKET_PAGE_SIZE,
            total: brackets.length,
            showSizeChanger: false,
            showTotal: () => `Page ${page} of ${totalPages}`,
            onChange: onPageChange,
          }}
        />
      </div>
    </section>
  )
}

interface PayeBracketsPanelProps {
  brackets: PayeBracket[]
  page: number
  onPageChange: (page: number) => void
  onAddBracket: (input: CreatePayeBracketInput) => boolean
  onDeleteBracket: (id: string) => void
}

/** PAYE tab: bracket creation form and the configured bracket table. */
const PayeBracketsPanel = ({
  brackets,
  page,
  onPageChange,
  onAddBracket,
  onDeleteBracket,
}: PayeBracketsPanelProps) => (
  <div className="dt-panel">
    <AddPayeBracketCard onAdd={onAddBracket} />

    <PayeBracketsTable
      brackets={brackets}
      page={page}
      onPageChange={onPageChange}
      onDelete={onDeleteBracket}
    />
  </div>
)

export default PayeBracketsPanel
