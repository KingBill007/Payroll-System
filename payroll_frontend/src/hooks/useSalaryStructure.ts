import { useCallback, useMemo, useState } from 'react'
import { salaryGradeSeed } from '../data/salaryGrades.mock'
import type {
  CreateSalaryGradeInput,
  CreateSalaryNotchInput,
  SalaryGradeConfig,
} from '../interfaces'
import { roundCurrency } from '../utils'

interface UseSalaryStructureResult {
  grades: SalaryGradeConfig[]
  selectedGradeCode: string
  selectedGrade: SalaryGradeConfig | null
  totalNotches: number
  selectGrade: (code: string) => void
  addGrade: (input: CreateSalaryGradeInput) => boolean
  addNotch: (input: CreateSalaryNotchInput) => boolean
  updateNotchValue: (notchName: string, value: number) => boolean
}

/**
 * Owns salary grades and their notch values for the basic-salary workspace.
 * The seed mirrors the static grade/notch table used during employee creation.
 */
export const useSalaryStructure = (): UseSalaryStructureResult => {
  const [grades, setGrades] = useState<SalaryGradeConfig[]>(() => salaryGradeSeed)
  const [selectedGradeCode, setSelectedGradeCode] = useState(
    () => salaryGradeSeed.find((grade) => grade.code === 'G4')?.code ?? salaryGradeSeed[0]?.code ?? '',
  )

  const selectedGrade =
    grades.find((grade) => grade.code === selectedGradeCode) ?? grades[0] ?? null
  const totalNotches = useMemo(
    () => grades.reduce((total, grade) => total + grade.notches.length, 0),
    [grades],
  )

  const addGrade = useCallback(
    (input: CreateSalaryGradeInput) => {
      const code = input.code.trim().toUpperCase()
      const title = input.title.trim()
      if (!code || !title || grades.some((grade) => grade.code === code)) return false

      setGrades((current) => [...current, { code, title, notches: [] }])
      setSelectedGradeCode(code)
      return true
    },
    [grades],
  )

  const addNotch = useCallback(
    (input: CreateSalaryNotchInput) => {
      if (!selectedGrade) return false

      const name = input.name.trim().toUpperCase()
      if (!name || !Number.isFinite(input.value) || input.value < 0) return false
      if (selectedGrade.notches.some((notch) => notch.name === name)) return false

      setGrades((current) =>
        current.map((grade) =>
          grade.code === selectedGrade.code
            ? {
                ...grade,
                notches: [...grade.notches, { name, value: roundCurrency(input.value) }],
              }
            : grade,
        ),
      )
      return true
    },
    [selectedGrade],
  )

  const updateNotchValue = useCallback(
    (notchName: string, value: number) => {
      if (!selectedGrade || !Number.isFinite(value) || value < 0) return false

      setGrades((current) =>
        current.map((grade) =>
          grade.code === selectedGrade.code
            ? {
                ...grade,
                notches: grade.notches.map((notch) =>
                  notch.name === notchName
                    ? { ...notch, value: roundCurrency(value) }
                    : notch,
                ),
              }
            : grade,
        ),
      )
      return true
    },
    [selectedGrade],
  )

  return {
    grades,
    selectedGradeCode: selectedGrade?.code ?? selectedGradeCode,
    selectedGrade,
    totalNotches,
    selectGrade: setSelectedGradeCode,
    addGrade,
    addNotch,
    updateNotchValue,
  }
}
