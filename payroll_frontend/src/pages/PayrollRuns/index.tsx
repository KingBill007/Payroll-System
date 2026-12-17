import { useState } from 'react'
import { CalendarOutlined } from '@ant-design/icons'
import { App as AntApp, Button } from 'antd'
import Header from '../../components/layout/Header'
import MainContent from '../../components/layout/MainContent'
import StatusTag from '../../components/common/StatusTag'
import AddPayrollPeriodModal from '../../components/payrollRuns/AddPayrollPeriodModal'
import PayrollEntriesTable from '../../components/payrollRuns/PayrollEntriesTable'
import PayrollPeriodsTable from '../../components/payrollRuns/PayrollPeriodsTable'
import PayrollRunSummary from '../../components/payrollRuns/PayrollRunSummary'
import RunPayrollBar from '../../components/payrollRuns/RunPayrollBar'
import { PAGE_META } from '../../config/pages'
import { ROUTES } from '../../config/routes'
import { usePayrollRuns } from '../../hooks'
import type { CreatePayrollPeriodInput } from '../../interfaces'
import './PayrollRunsPage.css'

type PayrollTab = 'run' | 'periods'

const PayrollRunsPage = () => {
  const { message } = AntApp.useApp()
  const {
    periods,
    selectedPeriodId,
    selectedPeriod,
    entries,
    totals,
    runNote,
    setSelectedPeriodId,
    setRunNote,
    processPayroll,
    addPeriod,
  } = usePayrollRuns()

  const [activeTab, setActiveTab] = useState<PayrollTab>('run')
  const [entriesPage, setEntriesPage] = useState(1)
  const [periodsPage, setPeriodsPage] = useState(1)
  const [addPeriodOpen, setAddPeriodOpen] = useState(false)

  const meta = PAGE_META[ROUTES.payrollRuns]
  const periodName = selectedPeriod?.name ?? 'No period selected'
  const status = selectedPeriod?.status ?? 'Pending'

  const handleProcess = () => {
    processPayroll()
    message.success(`Payroll processed for ${periodName}.`)
  }

  const handleAddPeriod = (input: CreatePayrollPeriodInput) => {
    addPeriod(input)
    setPeriodsPage(1)
    setAddPeriodOpen(false)
    message.success('Payroll period created.')
  }

  return (
    <>
      <Header
        title={meta.title}
        description={meta.description}
        extra={
          <StatusTag
            label={status}
            tone={status === 'Processed' ? 'success' : 'warning'}
          />
        }
      />

      <MainContent>
        <div className="payroll-runs">
          <div className="payroll-runs__toolbar">
            <div className="payroll-runs__tabs" role="tablist" aria-label="Payroll views">
              <button
                type="button"
                role="tab"
                id="tab-run-payroll"
                aria-selected={activeTab === 'run'}
                aria-controls="panel-run-payroll"
                className={`payroll-runs__tab${activeTab === 'run' ? ' payroll-runs__tab--active' : ''}`}
                onClick={() => setActiveTab('run')}
              >
                Run Payroll
              </button>
              <button
                type="button"
                role="tab"
                id="tab-periods"
                aria-selected={activeTab === 'periods'}
                aria-controls="panel-periods"
                className={`payroll-runs__tab${activeTab === 'periods' ? ' payroll-runs__tab--active' : ''}`}
                onClick={() => setActiveTab('periods')}
              >
                Payroll Periods
              </button>
            </div>

            <Button icon={<CalendarOutlined />} onClick={() => setAddPeriodOpen(true)}>
              Add Payroll Period
            </Button>
          </div>

          {activeTab === 'run' ? (
            <div
              id="panel-run-payroll"
              role="tabpanel"
              aria-labelledby="tab-run-payroll"
              className="payroll-runs__panel"
            >
              <RunPayrollBar
                periods={periods}
                selectedPeriodId={selectedPeriodId}
                runNote={runNote}
                onPeriodChange={setSelectedPeriodId}
                onNoteChange={setRunNote}
                onProcess={handleProcess}
              />
              <PayrollRunSummary totals={totals} />
              <PayrollEntriesTable
                entries={entries}
                periodName={periodName}
                page={entriesPage}
                onPageChange={setEntriesPage}
              />
            </div>
          ) : (
            <div
              id="panel-periods"
              role="tabpanel"
              aria-labelledby="tab-periods"
              className="payroll-runs__panel"
            >
              <PayrollPeriodsTable
                periods={periods}
                page={periodsPage}
                onPageChange={setPeriodsPage}
              />
            </div>
          )}
        </div>
      </MainContent>

      <AddPayrollPeriodModal
        open={addPeriodOpen}
        onClose={() => setAddPeriodOpen(false)}
        onCreate={handleAddPeriod}
      />
    </>
  )
}

export default PayrollRunsPage
