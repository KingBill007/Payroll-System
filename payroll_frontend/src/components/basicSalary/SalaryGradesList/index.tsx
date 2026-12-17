import type { SalaryGradeConfig } from '../../../interfaces'
import './SalaryGradesList.css'

interface SalaryGradesListProps {
  grades: SalaryGradeConfig[]
  selectedCode: string
  onSelect: (code: string) => void
}

/** Selectable list of configured salary grades. */
const SalaryGradesList = ({ grades, selectedCode, onSelect }: SalaryGradesListProps) => (
  <section className="salary-grades" aria-label="Salary grades">
    <div className="salary-grades__header">
      <h2 className="salary-grades__title">Salary Grades</h2>
      <span className="salary-grades__hint">Select to edit notches</span>
    </div>

    <div className="salary-grades__list">
      {grades.map((grade) => {
        const active = grade.code === selectedCode
        return (
          <button
            type="button"
            key={grade.code}
            className={`salary-grades__row${active ? ' salary-grades__row--active' : ''}`}
            aria-pressed={active}
            onClick={() => onSelect(grade.code)}
          >
            <span className="salary-grades__identity">
              <span className="salary-grades__code">{grade.code}</span>
              <span className="salary-grades__name">{grade.title}</span>
            </span>
            <span className="salary-grades__count">
              {grade.notches.length} {grade.notches.length === 1 ? 'notch' : 'notches'}
            </span>
          </button>
        )
      })}
    </div>
  </section>
)

export default SalaryGradesList
