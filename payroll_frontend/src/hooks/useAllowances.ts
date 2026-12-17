import { useCallback, useState } from 'react'
import { allowanceAssignmentSeed, allowanceTypeSeed } from '../data/allowances.mock'
import type {
  AllowanceAssignment,
  AllowanceType,
  CreateAllowanceAssignmentInput,
  CreateAllowanceTypeInput,
} from '../interfaces'
import { roundCurrency } from '../utils'

interface UseAllowancesResult {
  allowanceTypes: AllowanceType[]
  assignments: AllowanceAssignment[]
  addAllowanceType: (input: CreateAllowanceTypeInput) => boolean
  assignAllowance: (input: CreateAllowanceAssignmentInput) => boolean
}

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

/**
 * Owns allowance types and grade/notch assignments for the allowances workspace.
 * Changes are held locally until the backend endpoints are available.
 */
export const useAllowances = (): UseAllowancesResult => {
  const [allowanceTypes, setAllowanceTypes] = useState<AllowanceType[]>(
    () => allowanceTypeSeed,
  )
  const [assignments, setAssignments] = useState<AllowanceAssignment[]>(
    () => allowanceAssignmentSeed,
  )

  const addAllowanceType = useCallback(
    (input: CreateAllowanceTypeInput) => {
      const name = input.name.trim()
      const code = input.code.trim().toUpperCase()
      if (!name || !code) return false
      if (allowanceTypes.some((type) => type.code === code)) return false
      if (!Number.isFinite(input.minAmount) || !Number.isFinite(input.maxAmount)) return false
      if (input.minAmount < 0 || input.maxAmount < input.minAmount) return false

      const baseId = slugify(code)
      const id = allowanceTypes.some((type) => type.id === baseId)
        ? `${baseId}-${Date.now()}`
        : baseId

      setAllowanceTypes((current) => [
        {
          id,
          name,
          code,
          method: input.method,
          durationMonths: input.durationMonths,
          minAmount: roundCurrency(input.minAmount),
          maxAmount: roundCurrency(input.maxAmount),
        },
        ...current,
      ])
      return true
    },
    [allowanceTypes],
  )

  const assignAllowance = useCallback(
    (input: CreateAllowanceAssignmentInput) => {
      if (!allowanceTypes.some((type) => type.id === input.allowanceTypeId)) return false
      if (!Number.isFinite(input.amount) || input.amount < 0) return false

      const baseId = `${input.grade}-${input.notch}-${input.allowanceTypeId}`.toLowerCase()
      const id = assignments.some((assignment) => assignment.id === baseId)
        ? `${baseId}-${Date.now()}`
        : baseId

      setAssignments((current) => [
        {
          id,
          grade: input.grade,
          notch: input.notch,
          allowanceTypeId: input.allowanceTypeId,
          amount: roundCurrency(input.amount),
        },
        ...current,
      ])
      return true
    },
    [allowanceTypes, assignments],
  )

  return { allowanceTypes, assignments, addAllowanceType, assignAllowance }
}
