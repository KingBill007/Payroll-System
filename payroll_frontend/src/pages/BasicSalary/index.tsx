import { App as AntApp, Tag } from 'antd'
import AddGradeForm from '../../components/basicSalary/AddGradeForm'
import GradeNotchesPanel from '../../components/basicSalary/GradeNotchesPanel'
import SalaryGradesList from '../../components/basicSalary/SalaryGradesList'
import Header from '../../components/layout/Header'
import MainContent from '../../components/layout/MainContent'
import { PAGE_META } from '../../config/pages'
import { ROUTES } from '../../config/routes'
import { useSalaryStructure } from '../../hooks'
import type { CreateSalaryGradeInput, CreateSalaryNotchInput } from '../../interfaces'
import './BasicSalaryPage.css'

const BasicSalaryPage = () => {
  const { message } = AntApp.useApp()
  const {
    grades,
    selectedGradeCode,
    selectedGrade,
    totalNotches,
    selectGrade,
    addGrade,
    addNotch,
    updateNotchValue,
  } = useSalaryStructure()

  const meta = PAGE_META[ROUTES.basicSalary]

  const handleAddGrade = (input: CreateSalaryGradeInput) => {
    if (addGrade(input)) {
      message.success(`Grade ${input.code.trim().toUpperCase()} created.`)
    }
  }

  const handleAddNotch = (input: CreateSalaryNotchInput) => {
    const added = addNotch(input)
    if (added) {
      message.success(`Notch ${input.name.trim().toUpperCase()} added.`)
    }
    return added
  }

  return (
    <>
      <Header
        title={meta.title}
        description={meta.description}
        extra={
          <Tag className="page-header__pill" variant="filled">
            {grades.length} Grades · {totalNotches} Notches
          </Tag>
        }
      />

      <MainContent>
        <div className="basic-salary-layout">
          <div className="basic-salary-layout__column">
            <AddGradeForm
              existingCodes={grades.map((grade) => grade.code)}
              onAdd={handleAddGrade}
            />
            <SalaryGradesList
              grades={grades}
              selectedCode={selectedGradeCode}
              onSelect={selectGrade}
            />
          </div>

          <div className="basic-salary-layout__column">
            {selectedGrade ? (
              <GradeNotchesPanel
                key={selectedGrade.code}
                grade={selectedGrade}
                onAddNotch={handleAddNotch}
                onUpdateNotch={updateNotchValue}
              />
            ) : null}
          </div>
        </div>
      </MainContent>
    </>
  )
}

export default BasicSalaryPage
