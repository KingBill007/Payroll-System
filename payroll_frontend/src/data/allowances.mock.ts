import type { AllowanceAssignment, AllowanceType } from '../interfaces'

/**
 * Seed allowance types for the allowances workspace.
 * Replace this module with an API/service call when the backend endpoints are ready.
 */
export const allowanceTypeSeed: AllowanceType[] = [
  {
    id: 'hsg',
    name: 'Housing Allowance',
    code: 'HSG',
    method: '% of Salary',
    durationMonths: 12,
    minAmount: 500,
    maxAmount: 2500,
  },
  {
    id: 'trn',
    name: 'Transport Allowance',
    code: 'TRN',
    method: 'Fixed',
    durationMonths: 12,
    minAmount: 300,
    maxAmount: 600,
  },
  {
    id: 'ful',
    name: 'Fuel & Vehicle',
    code: 'FUL',
    method: 'Fixed',
    durationMonths: 12,
    minAmount: 500,
    maxAmount: 1200,
  },
  {
    id: 'mel',
    name: 'Meal Subsidy',
    code: 'MEL',
    method: 'Fixed',
    durationMonths: 12,
    minAmount: 200,
    maxAmount: 400,
  },
]

/** Grade/notch allowance assignments seeded alongside the allowance types. */
export const allowanceAssignmentSeed: AllowanceAssignment[] = [
  { id: 'g4-n2-hsg', grade: 'G4', notch: 'N2', allowanceTypeId: 'hsg', amount: 1020 },
  { id: 'g4-n2-trn', grade: 'G4', notch: 'N2', allowanceTypeId: 'trn', amount: 450 },
  { id: 'g5-n1-hsg', grade: 'G5', notch: 'N1', allowanceTypeId: 'hsg', amount: 1380 },
  { id: 'g5-n1-ful', grade: 'G5', notch: 'N1', allowanceTypeId: 'ful', amount: 800 },
  { id: 'g3-n3-trn', grade: 'G3', notch: 'N3', allowanceTypeId: 'trn', amount: 450 },
  { id: 'g6-n2-hsg', grade: 'G6', notch: 'N2', allowanceTypeId: 'hsg', amount: 1770 },
]
