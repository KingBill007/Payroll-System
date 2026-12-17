import { useState } from 'react'
import { App as AntApp } from 'antd'
import PayeBracketsPanel from '../../components/deductionsTax/PayeBracketsPanel'
import ProvidentFundPanel from '../../components/deductionsTax/ProvidentFundPanel'
import StatutoryContributionPanel from '../../components/deductionsTax/StatutoryContributionPanel'
import TaxReliefPanel from '../../components/deductionsTax/TaxReliefPanel'
import Header from '../../components/layout/Header'
import MainContent from '../../components/layout/MainContent'
import { PAGE_META } from '../../config/pages'
import { ROUTES } from '../../config/routes'
import { PAYE_BRACKET_PAGE_SIZE } from '../../constants'
import { useDeductionsTax } from '../../hooks'
import type {
  AssignDeductionInput,
  AssignTaxReliefInput,
  CreateDeductionTypeInput,
  CreatePayeBracketInput,
  CreateTaxReliefCategoryInput,
  ProvidentFundRates,
} from '../../interfaces'
import { formatDeductionLabel } from '../../utils'
import './DeductionsTaxPage.css'

const TABS = [
  { key: 'statutory', label: 'Statutory Contribution' },
  { key: 'pf', label: 'Provident Fund' },
  { key: 'relief', label: 'Tax Relief' },
  { key: 'paye', label: 'Tax Brackets (PAYE)' },
] as const

type DeductionsTab = (typeof TABS)[number]['key']

const DeductionsTaxPage = () => {
  const { message, modal } = AntApp.useApp()
  const {
    deductionTypes,
    pfRates,
    pfMembers,
    pfCandidates,
    reliefCategories,
    reliefEmployees,
    payeBrackets,
    addDeductionType,
    assignDeduction,
    savePfRates,
    enrollPfMember,
    addReliefCategory,
    assignRelief,
    addPayeBracket,
    deletePayeBracket,
  } = useDeductionsTax()

  const [activeTab, setActiveTab] = useState<DeductionsTab>('statutory')
  const [deductionPage, setDeductionPage] = useState(1)
  const [pfPage, setPfPage] = useState(1)
  const [reliefPage, setReliefPage] = useState(1)
  const [payePage, setPayePage] = useState(1)

  const meta = PAGE_META[ROUTES.deductionsTax]

  const handleAddDeduction = (input: CreateDeductionTypeInput) => {
    if (!addDeductionType(input)) {
      message.error('Unable to create this deduction type. Check the code and duration.')
      return false
    }

    setDeductionPage(1)
    message.success(`Deduction type ${input.code.trim().toUpperCase()} created.`)
    return true
  }

  const handleAssignDeduction = (input: AssignDeductionInput) => {
    const type = deductionTypes.find((item) => item.id === input.deductionTypeId)
    if (!assignDeduction(input)) {
      message.error('Unable to assign this deduction. Check the selected type and amount.')
      return false
    }

    message.success(
      `${type ? formatDeductionLabel(type) : 'Deduction'} assigned to ${input.grade}.`,
    )
    return true
  }

  const handleSavePfRates = (input: ProvidentFundRates) => {
    if (!savePfRates(input)) {
      message.error('Unable to save these rates. Enter a value between 0 and 25 percent.')
      return false
    }

    message.success('Provident fund rates updated.')
    return true
  }

  const handleEnrollPf = (employeeId: number) => {
    const candidate = pfCandidates.find((item) => item.id === employeeId)
    if (!enrollPfMember(employeeId)) {
      message.error('Unable to enroll this employee in the Provident Fund.')
      return false
    }

    setPfPage(1)
    message.success(
      `${candidate?.name ?? 'Employee'} enrolled in the Provident Fund.`,
    )
    return true
  }

  const handleAddReliefCategory = (input: CreateTaxReliefCategoryInput) => {
    if (!addReliefCategory(input)) {
      message.error('Unable to create this tax relief category. Check the code and amount.')
      return false
    }

    setReliefPage(1)
    message.success(`Tax relief category ${input.code.trim().toUpperCase()} created.`)
    return true
  }

  const handleAssignRelief = (input: AssignTaxReliefInput) => {
    const category = reliefCategories.find((item) => item.id === input.categoryId)
    if (!assignRelief(input)) {
      message.error(
        'Unable to assign this tax relief. Check the amount against the category maximum.',
      )
      return false
    }

    message.success(
      `${category ? category.name : 'Tax relief'} assigned to ${input.employeeName}.`,
    )
    return true
  }

  const handleAddPayeBracket = (input: CreatePayeBracketInput) => {
    if (!addPayeBracket(input)) {
      message.error('Unable to add this bracket. Ensure the upper limit exceeds the lower limit.')
      return false
    }

    setPayePage(Math.ceil((payeBrackets.length + 1) / PAYE_BRACKET_PAGE_SIZE))
    message.success('PAYE tax bracket added.')
    return true
  }

  const handleDeletePayeBracket = (id: string) => {
    modal.confirm({
      title: 'Delete PAYE tax bracket?',
      content: 'Are you sure you want to delete this tax bracket? This action cannot be undone.',
      okText: 'Yes, delete',
      cancelText: 'No',
      okButtonProps: { danger: true },
      centered: true,
      onOk: () => {
        deletePayeBracket(id)
        setPayePage((current) =>
          Math.min(
            current,
            Math.max(1, Math.ceil((payeBrackets.length - 1) / PAYE_BRACKET_PAGE_SIZE)),
          ),
        )
        message.success('PAYE tax bracket removed.')
      },
    })
  }

  return (
    <>
      <Header title={meta.title} description={meta.description} />

      <MainContent>
        <div className="deductions-tax">
          <div
            className="deductions-tax__tabs"
            role="tablist"
            aria-label="Deductions and tax sections"
          >
            {TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                id={`tab-${tab.key}`}
                aria-selected={activeTab === tab.key}
                aria-controls={`panel-${tab.key}`}
                className={`deductions-tax__tab${activeTab === tab.key ? ' deductions-tax__tab--active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'statutory' ? (
            <div
              id="panel-statutory"
              role="tabpanel"
              aria-labelledby="tab-statutory"
              className="deductions-tax__panel"
            >
              <StatutoryContributionPanel
                deductionTypes={deductionTypes}
                page={deductionPage}
                onPageChange={setDeductionPage}
                onAddDeduction={handleAddDeduction}
                onAssignDeduction={handleAssignDeduction}
              />
            </div>
          ) : null}

          {activeTab === 'pf' ? (
            <div
              id="panel-pf"
              role="tabpanel"
              aria-labelledby="tab-pf"
              className="deductions-tax__panel"
            >
              <ProvidentFundPanel
                rates={pfRates}
                members={pfMembers}
                candidates={pfCandidates}
                page={pfPage}
                onPageChange={setPfPage}
                onSaveRates={handleSavePfRates}
                onEnroll={handleEnrollPf}
              />
            </div>
          ) : null}

          {activeTab === 'relief' ? (
            <div
              id="panel-relief"
              role="tabpanel"
              aria-labelledby="tab-relief"
              className="deductions-tax__panel"
            >
              <TaxReliefPanel
                categories={reliefCategories}
                employees={reliefEmployees}
                page={reliefPage}
                onPageChange={setReliefPage}
                onAddCategory={handleAddReliefCategory}
                onAssignRelief={handleAssignRelief}
              />
            </div>
          ) : null}

          {activeTab === 'paye' ? (
            <div
              id="panel-paye"
              role="tabpanel"
              aria-labelledby="tab-paye"
              className="deductions-tax__panel"
            >
              <PayeBracketsPanel
                brackets={payeBrackets}
                page={payePage}
                onPageChange={setPayePage}
                onAddBracket={handleAddPayeBracket}
                onDeleteBracket={handleDeletePayeBracket}
              />
            </div>
          ) : null}
        </div>
      </MainContent>
    </>
  )
}

export default DeductionsTaxPage
