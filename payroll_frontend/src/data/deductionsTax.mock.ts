import type {
  DeductionType,
  PayeBracket,
  ProvidentFundCandidate,
  ProvidentFundMember,
  TaxReliefCategory,
  TaxReliefEmployeeOption,
} from '../interfaces'
import { employeeSeed } from './employees.mock'

/**
 * Seed data for the deductions and tax workspace.
 * Replace this module with API/service calls when the backend endpoints are ready.
 */
export const deductionTypeSeed: DeductionType[] = [
  {
    id: 'ssnit',
    name: 'SSNIT Tier 1 & 2',
    code: 'SSNIT',
    method: '% of Salary',
    durationMonths: 12,
    assignments: [
      { grade: 'G1', amount: 5.5 },
      { grade: 'G2', amount: 5.5 },
      { grade: 'G3', amount: 5.5 },
      { grade: 'G4', amount: 5.5 },
      { grade: 'G5', amount: 5.5 },
      { grade: 'G6', amount: 5.5 },
    ],
  },
  {
    id: 'wlfr',
    name: 'Staff Welfare Fund',
    code: 'WLFR',
    method: 'Fixed',
    durationMonths: 12,
    assignments: [
      { grade: 'G3', amount: 50 },
      { grade: 'G4', amount: 50 },
      { grade: 'G5', amount: 50 },
    ],
  },
]

/** Employees currently enrolled in the provident fund. */
export const providentFundMemberSeed: ProvidentFundMember[] = [
  {
    id: 'abena-osei-bonsu',
    name: 'Abena Osei-Bonsu',
    grade: 'G4',
    employeePct: 5,
    employerPct: 5,
  },
  {
    id: 'kwabena-boateng',
    name: 'Kwabena Boateng',
    grade: 'G5',
    employeePct: 7.5,
    employerPct: 7.5,
  },
  {
    id: 'efua-mensah',
    name: 'Efua Mensah',
    grade: 'G3',
    employeePct: 5,
    employerPct: 5,
  },
  {
    id: 'akosua-frimpong',
    name: 'Akosua Frimpong',
    grade: 'G6',
    employeePct: 10,
    employerPct: 10,
  },
]

/** Employees who are eligible for provident fund enrolment. */
export const providentFundCandidateSeed: ProvidentFundCandidate[] = employeeSeed
  .filter((employee) => !employee.pfEnrolled && employee.grade !== null)
  .map((employee) => ({
    id: employee.id,
    name: employee.name,
    grade: employee.grade as ProvidentFundCandidate['grade'],
  }))

/** Employees offered by the tax relief assignment form. */
export const taxReliefEmployeeSeed: TaxReliefEmployeeOption[] = [
  { id: 3, name: 'Efua Mensah' },
  { id: 6, name: 'Kofi Owusu-Ansah' },
  { id: 9, name: 'Maame Esi Sackey' },
  { id: 11, name: 'Gifty Amoako' },
]

/** Tax relief categories employees can claim. */
export const taxReliefCategorySeed: TaxReliefCategory[] = [
  {
    id: 'mrg-01',
    name: 'Marriage / Responsibility',
    code: 'MRG-01',
    country: 'GH',
    maxAmount: 1200,
  },
  {
    id: 'edu-02',
    name: 'Child Education',
    code: 'EDU-02',
    country: 'GH',
    maxAmount: 1800,
  },
  {
    id: 'dep-03',
    name: 'Aged Dependant',
    code: 'DEP-03',
    country: 'GH',
    maxAmount: 1000,
  },
  {
    id: 'age-04',
    name: 'Old Age',
    code: 'AGE-04',
    country: 'GH',
    maxAmount: 1500,
  },
]

/** PAYE income tax bands for the current tax year. */
export const payeBracketSeed: PayeBracket[] = [
  { id: 'paye-0', lower: 0, upper: 490, rate: 0 },
  { id: 'paye-490', lower: 490, upper: 600, rate: 5 },
  { id: 'paye-600', lower: 600, upper: 730, rate: 10 },
  { id: 'paye-730', lower: 730, upper: 3896.67, rate: 17.5 },
  { id: 'paye-3896', lower: 3896.67, upper: 19896.67, rate: 25 },
  { id: 'paye-19896', lower: 19896.67, upper: 50000, rate: 30 },
]
