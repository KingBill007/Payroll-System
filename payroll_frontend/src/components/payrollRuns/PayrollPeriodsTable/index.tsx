import { Empty, Table } from 'antd'
import type { TableColumnsType } from 'antd'
import { PAYROLL_PERIOD_PAGE_SIZE } from '../../../constants'
import type { PayrollPeriod } from '../../../interfaces'
import StatusTag from '../../common/StatusTag'
import '../PayrollTable.css'

interface PayrollPeriodsTableProps {
  periods: PayrollPeriod[]
  page: number
  onPageChange: (page: number) => void
}

/** Configured payroll cycles, including processed and pending periods. */
const PayrollPeriodsTable = ({ periods, page, onPageChange }: PayrollPeriodsTableProps) => {
  const columns: TableColumnsType<PayrollPeriod> = [
    {
      title: 'Period Name',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => <span className="payroll-table__employee">{name}</span>,
    },
    {
      title: 'Year',
      dataIndex: 'year',
      key: 'year',
      render: (year: number) => <span className="payroll-table__year">{year}</span>,
    },
    {
      title: 'Start Month',
      dataIndex: 'startMonth',
      key: 'startMonth',
      render: (month: string) => <span className="payroll-table__month">{month}</span>,
    },
    {
      title: 'End Month',
      dataIndex: 'endMonth',
      key: 'endMonth',
      render: (month: string) => <span className="payroll-table__month">{month}</span>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: PayrollPeriod['status']) => (
        <StatusTag label={status} tone={status === 'Processed' ? 'success' : 'warning'} />
      ),
    },
  ]

  return (
    <section className="payroll-table-section" aria-label="Configured payroll periods">
      <div className="payroll-table-section__header">
        <h2 className="payroll-table-section__title">Configured Payroll Periods</h2>
        <span className="payroll-table-section__caption">{periods.length} periods</span>
      </div>

      <div className="payroll-table-card">
        <Table<PayrollPeriod>
          rowKey="id"
          columns={columns}
          dataSource={periods}
          scroll={{ x: 720 }}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="No payroll periods have been configured."
              />
            ),
          }}
          pagination={{
            current: page,
            pageSize: PAYROLL_PERIOD_PAGE_SIZE,
            total: periods.length,
            showSizeChanger: false,
            showTotal: (count, range) => `Showing ${range[0]}–${range[1]} of ${count} periods`,
            onChange: onPageChange,
          }}
        />
      </div>
    </section>
  )
}

export default PayrollPeriodsTable
