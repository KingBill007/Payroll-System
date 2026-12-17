import { Empty, Table } from 'antd'
import type { TableColumnsType } from 'antd'
import { PAGE_SIZE } from '../../../constants'
import type { PayrollEntry } from '../../../interfaces'
import { formatCurrency } from '../../../utils'
import '../PayrollTable.css'

interface PayrollEntriesTableProps {
  entries: PayrollEntry[]
  periodName: string
  page: number
  onPageChange: (page: number) => void
}

const formatPlainAmount = (value: number): string =>
  value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** Employee-level earnings, statutory deductions, PF, and net pay for a run. */
const PayrollEntriesTable = ({
  entries,
  periodName,
  page,
  onPageChange,
}: PayrollEntriesTableProps) => {
  const columns: TableColumnsType<PayrollEntry> = [
    {
      title: 'Employee',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => <span className="payroll-table__employee">{name}</span>,
    },
    {
      title: 'Basic',
      dataIndex: 'basic',
      key: 'basic',
      align: 'right',
      render: (basic: number) => (
        <span className="payroll-table__amount">{formatCurrency(basic)}</span>
      ),
    },
    {
      title: 'Allowances',
      dataIndex: 'allowances',
      key: 'allowances',
      align: 'right',
      render: (allowances: number) => (
        <span className="payroll-table__amount payroll-table__amount--muted">
          {formatCurrency(allowances)}
        </span>
      ),
    },
    {
      title: 'Taxable',
      dataIndex: 'taxable',
      key: 'taxable',
      align: 'right',
      render: (taxable: number) => (
        <span className="payroll-table__amount">{formatCurrency(taxable)}</span>
      ),
    },
    {
      title: 'PAYE & SSNIT',
      dataIndex: 'statutory',
      key: 'statutory',
      align: 'right',
      render: (statutory: number) => (
        <span className="payroll-table__amount payroll-table__amount--danger">
          {formatCurrency(statutory)}
        </span>
      ),
    },
    {
      title: 'PF (Emp / Empr)',
      key: 'providentFund',
      align: 'right',
      render: (_, entry) => (
        <span className="payroll-table__amount payroll-table__amount--muted">
          {formatCurrency(entry.pfEmployee)} / {formatPlainAmount(entry.pfEmployer)}
        </span>
      ),
    },
    {
      title: 'Net Pay',
      dataIndex: 'netPay',
      key: 'netPay',
      align: 'right',
      render: (netPay: number) => (
        <span className="payroll-table__amount payroll-table__amount--primary">
          {formatCurrency(netPay)}
        </span>
      ),
    },
  ]

  return (
    <section className="payroll-table-section" aria-label="Employee payroll entries">
      <div className="payroll-table-section__header">
        <h2 className="payroll-table-section__title">Payroll Entries</h2>
        <span className="payroll-table-section__caption">
          {periodName} · {entries.length} entries
        </span>
      </div>

      <div className="payroll-table-card">
        <Table<PayrollEntry>
          rowKey="employeeId"
          columns={columns}
          dataSource={entries}
          scroll={{ x: 980 }}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="No employees are available for this payroll run."
              />
            ),
          }}
          pagination={{
            current: page,
            pageSize: PAGE_SIZE,
            total: entries.length,
            showSizeChanger: false,
            showTotal: (count, range) => `Showing ${range[0]}–${range[1]} of ${count} entries`,
            onChange: onPageChange,
          }}
        />
      </div>
    </section>
  )
}

export default PayrollEntriesTable
