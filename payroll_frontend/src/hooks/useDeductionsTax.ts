import { useCallback, useMemo, useState } from 'react'
import { DEFAULT_PF_PERCENT, PF_MAX_RATE, PF_MIN_RATE } from '../constants'
import {
  deductionTypeSeed,
  payeBracketSeed,
  providentFundCandidateSeed,
  providentFundMemberSeed,
  taxReliefCategorySeed,
  taxReliefEmployeeSeed,
} from '../data/deductionsTax.mock'
import type {
  AssignDeductionInput,
  AssignTaxReliefInput,
  CreateDeductionTypeInput,
  CreatePayeBracketInput,
  CreateTaxReliefCategoryInput,
  DeductionType,
  PayeBracket,
  ProvidentFundCandidate,
  ProvidentFundMember,
  ProvidentFundRates,
  TaxReliefAssignment,
  TaxReliefCategory,
  TaxReliefEmployeeOption,
} from '../interfaces'
import { roundCurrency } from '../utils'

interface UseDeductionsTaxResult {
  deductionTypes: DeductionType[]
  pfRates: ProvidentFundRates
  pfMembers: ProvidentFundMember[]
  pfCandidates: ProvidentFundCandidate[]
  reliefCategories: TaxReliefCategory[]
  reliefAssignments: TaxReliefAssignment[]
  reliefEmployees: TaxReliefEmployeeOption[]
  payeBrackets: PayeBracket[]
  addDeductionType: (input: CreateDeductionTypeInput) => boolean
  assignDeduction: (input: AssignDeductionInput) => boolean
  savePfRates: (input: ProvidentFundRates) => boolean
  enrollPfMember: (employeeId: number) => boolean
  addReliefCategory: (input: CreateTaxReliefCategoryInput) => boolean
  assignRelief: (input: AssignTaxReliefInput) => boolean
  addPayeBracket: (input: CreatePayeBracketInput) => boolean
  deletePayeBracket: (id: string) => void
}

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const createId = (prefix: string): string => `${slugify(prefix) || 'item'}-${Date.now()}`

/**
 * Owns the statutory deductions, provident fund, tax relief, and PAYE data
 * for the deductions and tax workspace. Changes are held locally until the
 * backend endpoints are available.
 */
export const useDeductionsTax = (): UseDeductionsTaxResult => {
  const [deductionTypes, setDeductionTypes] = useState<DeductionType[]>(
    () => deductionTypeSeed,
  )
  const [pfRates, setPfRates] = useState<ProvidentFundRates>(() => ({
    employeePct: DEFAULT_PF_PERCENT,
    employerPct: DEFAULT_PF_PERCENT,
  }))
  const [pfMembers, setPfMembers] = useState<ProvidentFundMember[]>(
    () => providentFundMemberSeed,
  )
  const [reliefCategories, setReliefCategories] = useState<TaxReliefCategory[]>(
    () => taxReliefCategorySeed,
  )
  const [reliefAssignments, setReliefAssignments] = useState<TaxReliefAssignment[]>([])
  const [payeBrackets, setPayeBrackets] = useState<PayeBracket[]>(() => payeBracketSeed)

  const pfCandidates = useMemo<ProvidentFundCandidate[]>(
    () =>
      providentFundCandidateSeed.filter(
        (candidate) => !pfMembers.some((member) => member.name === candidate.name),
      ),
    [pfMembers],
  )

  const addDeductionType = useCallback(
    (input: CreateDeductionTypeInput) => {
      const name = input.name.trim()
      const code = input.code.trim().toUpperCase()
      if (!name || !code) return false
      if (deductionTypes.some((type) => type.code === code)) return false
      if (
        !Number.isFinite(input.durationMonths) ||
        input.durationMonths < 1 ||
        input.durationMonths > 120
      ) {
        return false
      }

      setDeductionTypes((current) => [
        {
          id: createId(code),
          name,
          code,
          method: input.method,
          durationMonths: input.durationMonths,
          assignments: [],
        },
        ...current,
      ])
      return true
    },
    [deductionTypes],
  )

  const assignDeduction = useCallback(
    (input: AssignDeductionInput) => {
      if (!deductionTypes.some((type) => type.id === input.deductionTypeId)) return false
      if (!Number.isFinite(input.amount) || input.amount < 0) return false

      setDeductionTypes((current) =>
        current.map((type) => {
          if (type.id !== input.deductionTypeId) return type

          const amount = roundCurrency(input.amount)
          const exists = type.assignments.some(
            (assignment) => assignment.grade === input.grade,
          )
          const assignments = exists
            ? type.assignments.map((assignment) =>
                assignment.grade === input.grade ? { ...assignment, amount } : assignment,
              )
            : [...type.assignments, { grade: input.grade, amount }]

          return { ...type, assignments }
        }),
      )
      return true
    },
    [deductionTypes],
  )

  const savePfRates = useCallback((input: ProvidentFundRates) => {
    if (!Number.isFinite(input.employeePct) || !Number.isFinite(input.employerPct)) {
      return false
    }
    if (
      input.employeePct < PF_MIN_RATE ||
      input.employeePct > PF_MAX_RATE ||
      input.employerPct < PF_MIN_RATE ||
      input.employerPct > PF_MAX_RATE
    ) {
      return false
    }

    const rates = {
      employeePct: roundCurrency(input.employeePct),
      employerPct: roundCurrency(input.employerPct),
    }

    setPfRates(rates)
    setPfMembers((current) =>
      current.map((member) => ({
        ...member,
        employeePct: rates.employeePct,
        employerPct: rates.employerPct,
      })),
    )
    return true
  }, [])

  const enrollPfMember = useCallback(
    (employeeId: number) => {
      const candidate = pfCandidates.find((item) => item.id === employeeId)
      if (!candidate) return false
      if (pfMembers.some((member) => member.name === candidate.name)) return false

      setPfMembers((current) => [
        {
          id: createId(candidate.name),
          name: candidate.name,
          grade: candidate.grade,
          employeePct: pfRates.employeePct,
          employerPct: pfRates.employerPct,
        },
        ...current,
      ])
      return true
    },
    [pfCandidates, pfMembers, pfRates],
  )

  const addReliefCategory = useCallback(
    (input: CreateTaxReliefCategoryInput) => {
      const name = input.name.trim()
      const code = input.code.trim().toUpperCase()
      const country = input.country.trim().toUpperCase()
      if (!name || !code || !country) return false
      if (reliefCategories.some((category) => category.code === code)) return false
      if (!Number.isFinite(input.maxAmount) || input.maxAmount < 0) return false

      setReliefCategories((current) => [
        {
          id: createId(code),
          name,
          code,
          country,
          maxAmount: roundCurrency(input.maxAmount),
        },
        ...current,
      ])
      return true
    },
    [reliefCategories],
  )

  const assignRelief = useCallback(
    (input: AssignTaxReliefInput) => {
      const category = reliefCategories.find((item) => item.id === input.categoryId)
      if (!category) return false
      if (!input.employeeName.trim()) return false
      if (!Number.isFinite(input.annualAmount) || input.annualAmount < 0) return false
      if (input.annualAmount > category.maxAmount) return false
      if (!Number.isInteger(input.year) || input.year < 2000 || input.year > 2100) {
        return false
      }

      const id = `${slugify(input.employeeName)}-${category.id}-${input.year}`
      setReliefAssignments((current) => [
        {
          id,
          employeeName: input.employeeName.trim(),
          categoryId: category.id,
          annualAmount: roundCurrency(input.annualAmount),
          year: input.year,
        },
        ...current.filter((assignment) => assignment.id !== id),
      ])
      return true
    },
    [reliefCategories],
  )

  const addPayeBracket = useCallback((input: CreatePayeBracketInput) => {
    if (
      !Number.isFinite(input.lower) ||
      !Number.isFinite(input.upper) ||
      !Number.isFinite(input.rate)
    ) {
      return false
    }
    if (input.lower < 0 || input.upper <= input.lower) return false
    if (input.rate < 0 || input.rate > 100) return false

    setPayeBrackets((current) => [
      ...current,
      {
        id: createId(`paye-${input.lower}`),
        lower: roundCurrency(input.lower),
        upper: roundCurrency(input.upper),
        rate: roundCurrency(input.rate),
      },
    ])
    return true
  }, [])

  const deletePayeBracket = useCallback((id: string) => {
    setPayeBrackets((current) => current.filter((bracket) => bracket.id !== id))
  }, [])

  return {
    deductionTypes,
    pfRates,
    pfMembers,
    pfCandidates,
    reliefCategories,
    reliefAssignments,
    reliefEmployees: taxReliefEmployeeSeed,
    payeBrackets,
    addDeductionType,
    assignDeduction,
    savePfRates,
    enrollPfMember,
    addReliefCategory,
    assignRelief,
    addPayeBracket,
    deletePayeBracket,
  }
}
