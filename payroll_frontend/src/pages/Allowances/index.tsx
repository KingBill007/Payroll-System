import { useState } from 'react'
import { PlusOutlined } from '@ant-design/icons'
import { App as AntApp, Button, Tag } from 'antd'
import AddAllowanceTypeModal from '../../components/allowances/AddAllowanceTypeModal'
import AllowanceAssignmentsTable from '../../components/allowances/AllowanceAssignmentsTable'
import AllowanceTypesTable from '../../components/allowances/AllowanceTypesTable'
import AssignAllowanceForm from '../../components/allowances/AssignAllowanceForm'
import Header from '../../components/layout/Header'
import MainContent from '../../components/layout/MainContent'
import { PAGE_META } from '../../config/pages'
import { ROUTES } from '../../config/routes'
import { useAllowances } from '../../hooks'
import type {
  CreateAllowanceAssignmentInput,
  CreateAllowanceTypeInput,
} from '../../interfaces'
import { formatAllowanceLabel } from '../../utils'
import './AllowancesPage.css'

type AllowanceTab = 'types' | 'assignments'

const AllowancesPage = () => {
  const { message } = AntApp.useApp()
  const { allowanceTypes, assignments, addAllowanceType, assignAllowance } = useAllowances()

  const [activeTab, setActiveTab] = useState<AllowanceTab>('types')
  const [typesPage, setTypesPage] = useState(1)
  const [assignmentsPage, setAssignmentsPage] = useState(1)
  const [addTypeOpen, setAddTypeOpen] = useState(false)

  const meta = PAGE_META[ROUTES.allowances]

  const handleAddType = (input: CreateAllowanceTypeInput) => {
    if (!addAllowanceType(input)) {
      message.error('Unable to create this allowance type. Check the code and amount bounds.')
      return
    }

    setTypesPage(1)
    setAddTypeOpen(false)
    message.success(`Allowance type ${input.code.trim().toUpperCase()} created.`)
  }

  const handleAssign = (input: CreateAllowanceAssignmentInput) => {
    if (!assignAllowance(input)) {
      message.error('Unable to assign this allowance. Check the selected type and amount.')
      return
    }

    const type = allowanceTypes.find((item) => item.id === input.allowanceTypeId)
    setAssignmentsPage(1)
    message.success(
      `${type ? formatAllowanceLabel(type) : 'Allowance'} assigned to ${input.grade} · ${input.notch}.`,
    )
  }

  return (
    <>
      <Header
        title={meta.title}
        description={meta.description}
        extra={
          <Tag className="page-header__pill" variant="filled">
            {allowanceTypes.length} Types · {assignments.length} Assignments
          </Tag>
        }
      />

      <MainContent>
        <div className="allowances">
          <div className="allowances__toolbar">
            <div className="allowances__tabs" role="tablist" aria-label="Allowance views">
              <button
                type="button"
                role="tab"
                id="tab-allowance-types"
                aria-selected={activeTab === 'types'}
                aria-controls="panel-allowance-types"
                className={`allowances__tab${activeTab === 'types' ? ' allowances__tab--active' : ''}`}
                onClick={() => setActiveTab('types')}
              >
                Allowance Types
              </button>
              <button
                type="button"
                role="tab"
                id="tab-grade-assignments"
                aria-selected={activeTab === 'assignments'}
                aria-controls="panel-grade-assignments"
                className={`allowances__tab${activeTab === 'assignments' ? ' allowances__tab--active' : ''}`}
                onClick={() => setActiveTab('assignments')}
              >
                Grade Assignments
              </button>
            </div>

            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setAddTypeOpen(true)}
            >
              Add Allowance Type
            </Button>
          </div>

          {activeTab === 'types' ? (
            <div
              id="panel-allowance-types"
              role="tabpanel"
              aria-labelledby="tab-allowance-types"
              className="allowances__panel"
            >
              <AllowanceTypesTable
                allowanceTypes={allowanceTypes}
                page={typesPage}
                onPageChange={setTypesPage}
              />
            </div>
          ) : (
            <div
              id="panel-grade-assignments"
              role="tabpanel"
              aria-labelledby="tab-grade-assignments"
              className="allowances__panel allowances__panel--assignments"
            >
              <AssignAllowanceForm
                allowanceTypes={allowanceTypes}
                onAssign={handleAssign}
              />
              <AllowanceAssignmentsTable
                assignments={assignments}
                allowanceTypes={allowanceTypes}
                page={assignmentsPage}
                onPageChange={setAssignmentsPage}
              />
            </div>
          )}
        </div>
      </MainContent>

      <AddAllowanceTypeModal
        open={addTypeOpen}
        existingCodes={allowanceTypes.map((type) => type.code)}
        onClose={() => setAddTypeOpen(false)}
        onCreate={handleAddType}
      />
    </>
  )
}

export default AllowancesPage
