import { EyeOutlined } from '@ant-design/icons'
import { Button, Empty, Table } from 'antd'
import type { TableColumnsType } from 'antd'
import { PAGE_SIZE } from '../../../constants'
import type { Employee } from '../../../interfaces'
import { calculateEmployeeTotals, formatCurrency, formatGradeNotch } from '../../../utils'
import StatusTag from '../../common/StatusTag'
import './UsersTable.css'

interface UsersTableProps {
  data: Employee[]
  total: number
  page: number
  onPageChange: (page: number) => void
  onInspect: (employee: Employee) => void
}

/** Paginated employee directory. */
const UsersTable = ({ data, total, page, onPageChange, onInspect }: UsersTableProps) => {
  const columns: TableColumnsType<Employee> = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => <span className="users-table__name">{name}</span>,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      render: (email: string) => <span className="users-table__email">{email}</span>,
    },
    {
      title: 'Grade',
      key: 'grade',
      render: (_, employee) => (
        <span className="users-table__grade">{formatGradeNotch(employee.grade, employee.notch)}</span>
      ),
    },
    {
      title: 'Basic Salary',
      key: 'basic',
      align: 'right',
      render: (_, employee) => (
        <span className="users-table__amount">{formatCurrency(employee.basic)}</span>
      ),
    },
    {
      title: 'Net Pay',
      key: 'netPay',
      align: 'right',
      render: (_, employee) => (
        <span className="users-table__amount users-table__amount--primary">
          {formatCurrency(calculateEmployeeTotals(employee).netPay)}
        </span>
      ),
    },
    {
      title: 'Provident Fund',
      key: 'providentFund',
      render: (_, employee) =>
        employee.pfEnrolled ? (
          <StatusTag label="Enrolled" tone="success" />
        ) : (
          <StatusTag label="Not Enrolled" />
        ),
    },
    {
      title: 'Action',
      key: 'action',
      align: 'right',
      width: 120,
      render: (_, employee) => (
        <Button
          className="users-table__action"
          size="small"
          icon={<EyeOutlined />}
          onClick={() => onInspect(employee)}
        >
          Inspect
        </Button>
      ),
    },
  ]

  return (
    <div className="users-table-card">
      <Table<Employee>
        rowKey="id"
        columns={columns}
        dataSource={data}
        scroll={{ x: 920 }}
        locale={{
          emptyText: (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="No users match your search."
            />
          ),
        }}
        pagination={{
          current: page,
          pageSize: PAGE_SIZE,
          total,
          showSizeChanger: false,
          showTotal: (count, range) => `Showing ${range[0]}–${range[1]} of ${count} users`,
          onChange: onPageChange,
        }}
      />
    </div>
  )
}

export default UsersTable
