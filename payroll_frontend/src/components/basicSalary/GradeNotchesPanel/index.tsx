import type { CreateSalaryNotchInput, SalaryGradeConfig } from '../../../interfaces'
import AddNotchForm from '../AddNotchForm'
import NotchValuesTable from '../NotchValuesTable'
import './GradeNotchesPanel.css'

interface GradeNotchesPanelProps {
  grade: SalaryGradeConfig
  onAddNotch: (input: CreateSalaryNotchInput) => boolean
  onUpdateNotch: (notchName: string, value: number) => boolean
}

/** Notch configuration and editable values for the selected grade. */
const GradeNotchesPanel = ({ grade, onAddNotch, onUpdateNotch }: GradeNotchesPanelProps) => (
  <section className="salary-card grade-panel" aria-label="Grade notches and values">
    <div>
      <h2 className="salary-card__title">
        Grade {grade.code} — {grade.title} Notches
      </h2>
      <p className="salary-card__subtitle">
        Add notches and set monthly basic salary values in GHS.
      </p>
    </div>

    <AddNotchForm existingNotches={grade.notches.map((notch) => notch.name)} onAdd={onAddNotch} />
    <NotchValuesTable grade={grade} onUpdate={onUpdateNotch} />
  </section>
)

export default GradeNotchesPanel
