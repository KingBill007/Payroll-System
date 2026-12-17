import { Empty, Table } from 'antd'
import type { TableColumnsType } from 'antd'
import { ALLOWANCE_PAGE_SIZE } from '../../../constants'
import type { AllowanceType } from '../../../interfaces'
import { formatCurrency } from '../../../utils'
import StatusTag from '../../common/StatusTag'
import '../AllowanceTable.css'

interface AllowanceTypesTableProps {
  allowanceTypes: AllowanceType[]
  page: number
  onPageChange: (page: number) => void
}

/** Configured allowance types with their calculation rules and bounds. */
const AllowanceTypesTable = ({
  allowanceTypes,
  page,
  onPageChange,
}: AllowanceTypesTableProps) => {
  const totalPages = Math.max(1, Math.ceil(allowanceTypes.length / ALLOWANCE_PAGE_SIZE))

  const columns: TableColumnsType<AllowanceType> = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => <span className="allowance-table__name">{name}</span>,
    },
    {
      title: 'Code',
      dataIndex: 'code',
      key: 'code',
      render: (code: string) => (
        <span className="allowance-table__code allowance-table__code--muted">{code}</span>
      ),
    },
    {
      title: 'Calculation Method',
      dataIndex: 'method',
      key: 'method',
      render: (method: AllowanceType['method']) => (
        <StatusTag label={method} tone="neutral" />
      ),
    },
    {
      title: 'Duration',
      dataIndex: 'durationMonths',
      key: 'durationMonths',
      align: 'right',
      render: (duration: number) => (
        <span className="allowance-table__amount">{duration} mo</span>
      ),
    },
    {
      title: 'Min Amount',
      dataIndex: 'minAmount',
      key: 'minAmount',
      align: 'right',
      render: (amount: number) => (
        <span className="allowance-table__amount">{formatCurrency(amount)}</span>
      ),
    },
    {
      title: 'Max Amount',
      dataIndex: 'maxAmount',
      key: 'maxAmount',
      align: 'right',
      render: (amount: number) => (
        <span className="allowance-table__amount">{formatCurrency(amount)}</span>
      ),
    },
  ]

  return (
    <section aria-label="Allowance types">
      <div className="allowance-table-card">
        <Table<AllowanceType>
          rowKey="id"
          columns={columns}
          dataSource={allowanceTypes}
          scroll={{ x: 820 }}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="No allowance types have been configured."
              />
            ),
          }}
          pagination={{
            current: page,
            pageSize: ALLOWANCE_PAGE_SIZE,
            total: allowanceTypes.length,
            showSizeChanger: false,
            showTotal: () => `Page ${page} of ${totalPages}`,
            onChange: onPageChange,
          }}
        />
      </div>
    </section>
  )
}

export default AllowanceTypesTable
