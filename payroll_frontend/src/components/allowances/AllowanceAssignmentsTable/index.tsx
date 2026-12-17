import { Empty, Table } from 'antd'
import type { TableColumnsType } from 'antd'
import { ALLOWANCE_PAGE_SIZE } from '../../../constants'
import type { AllowanceAssignment, AllowanceType } from '../../../interfaces'
import { formatAllowanceLabel, formatCurrency } from '../../../utils'
import '../AllowanceTable.css'

interface AllowanceAssignmentsTableProps {
  assignments: AllowanceAssignment[]
  allowanceTypes: AllowanceType[]
  page: number
  onPageChange: (page: number) => void
}

/** Allowance amounts assigned to specific grades and salary notches. */
const AllowanceAssignmentsTable = ({
  assignments,
  allowanceTypes,
  page,
  onPageChange,
}: AllowanceAssignmentsTableProps) => {
  const totalPages = Math.max(1, Math.ceil(assignments.length / ALLOWANCE_PAGE_SIZE))
  const typeById = new Map(allowanceTypes.map((type) => [type.id, type]))

  const columns: TableColumnsType<AllowanceAssignment> = [
    {
      title: 'Grade',
      dataIndex: 'grade',
      key: 'grade',
      render: (grade: string) => <span className="allowance-table__code">{grade}</span>,
    },
    {
      title: 'Salary Notch',
      dataIndex: 'notch',
      key: 'notch',
      render: (notch: string) => (
        <span className="allowance-table__code allowance-table__code--muted">{notch}</span>
      ),
    },
    {
      title: 'Allowance Type',
      key: 'allowanceType',
      render: (_, assignment) => {
        const type = typeById.get(assignment.allowanceTypeId)
        return (
          <span className="allowance-table__name">
            {type ? formatAllowanceLabel(type) : 'Unknown allowance'}
          </span>
        )
      },
    },
    {
      title: 'Amount (GHS)',
      dataIndex: 'amount',
      key: 'amount',
      align: 'right',
      render: (amount: number) => (
        <span className="allowance-table__amount allowance-table__amount--primary">
          {formatCurrency(amount)}
        </span>
      ),
    },
  ]

  return (
    <section aria-label="Grade assignments">
      <div className="allowance-table-card">
        <Table<AllowanceAssignment>
          rowKey="id"
          columns={columns}
          dataSource={assignments}
          scroll={{ x: 640 }}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="No allowances have been assigned to grades yet."
              />
            ),
          }}
          pagination={{
            current: page,
            pageSize: ALLOWANCE_PAGE_SIZE,
            total: assignments.length,
            showSizeChanger: false,
            showTotal: () => `Page ${page} of ${totalPages}`,
            onChange: onPageChange,
          }}
        />
      </div>
    </section>
  )
}

export default AllowanceAssignmentsTable
