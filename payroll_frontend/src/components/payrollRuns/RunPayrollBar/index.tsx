import { PlayCircleOutlined } from '@ant-design/icons'
import { Button, Input, Select } from 'antd'
import type { PayrollPeriod } from '../../../interfaces'
import './RunPayrollBar.css'

interface RunPayrollBarProps {
  periods: PayrollPeriod[]
  selectedPeriodId: string
  runNote: string
  onPeriodChange: (id: string) => void
  onNoteChange: (note: string) => void
  onProcess: () => void
}

/** Period picker and note used to start a payroll run. */
const RunPayrollBar = ({
  periods,
  selectedPeriodId,
  runNote,
  onPeriodChange,
  onNoteChange,
  onProcess,
}: RunPayrollBarProps) => (
  <section className="run-payroll-bar" aria-label="Run payroll controls">
    <form
      className="run-payroll-bar__form"
      onSubmit={(event) => {
        event.preventDefault()
        onProcess()
      }}
    >
      <label className="run-payroll-bar__field">
        <span className="run-payroll-bar__label">Payroll Period</span>
        <Select
          value={selectedPeriodId || undefined}
          onChange={onPeriodChange}
          placeholder="Select a payroll period"
          options={periods.map((period) => ({
            value: period.id,
            label: `${period.name} (${period.year})`,
          }))}
        />
      </label>

      <label className="run-payroll-bar__field">
        <span className="run-payroll-bar__label">Run Note</span>
        <Input
          value={runNote}
          onChange={(event) => onNoteChange(event.target.value)}
          placeholder="Add a note for this payroll run..."
        />
      </label>

      <div className="run-payroll-bar__submit">
        <Button type="primary" htmlType="submit" icon={<PlayCircleOutlined />} block>
          Process Payroll
        </Button>
      </div>
    </form>
  </section>
)

export default RunPayrollBar
