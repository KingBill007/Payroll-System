import { useCallback, useMemo, useState } from 'react'
import { TAX_YEAR } from '../constants'
import { employeeSeed } from '../data/employees.mock'
import { payrollPeriodSeed } from '../data/payrollPeriods.mock'
import type {
  CreatePayrollPeriodInput,
  Employee,
  PayrollEntry,
  PayrollPeriod,
  PayrollRunTotals,
} from '../interfaces'
import { buildPayrollEntry, calculatePayrollRunTotals } from '../utils'

interface UsePayrollRunsResult {
  periods: PayrollPeriod[]
  selectedPeriodId: string
  selectedPeriod: PayrollPeriod | null
  entries: PayrollEntry[]
  totals: PayrollRunTotals
  runNote: string
  setSelectedPeriodId: (id: string) => void
  setRunNote: (note: string) => void
  processPayroll: () => void
  addPeriod: (input: CreatePayrollPeriodInput) => void
}

/**
 * Owns payroll periods and derives run entries from employee compensation.
 * Keeping the calculations here keeps the page focused on layout and dialogs.
 */
export const usePayrollRuns = (employees: Employee[] = employeeSeed): UsePayrollRunsResult => {
  const [periods, setPeriods] = useState<PayrollPeriod[]>(() => payrollPeriodSeed)
  const [selectedPeriodId, setSelectedPeriodId] = useState(
    () => payrollPeriodSeed[0]?.id ?? '',
  )
  const [runNote, setRunNote] = useState(
    `December ${TAX_YEAR} regular monthly salary & year-end relief`,
  )

  const entries = useMemo(() => employees.map(buildPayrollEntry), [employees])
  const totals = useMemo(() => calculatePayrollRunTotals(entries), [entries])
  const selectedPeriod =
    periods.find((period) => period.id === selectedPeriodId) ?? periods[0] ?? null

  const processPayroll = useCallback(() => {
    setPeriods((current) =>
      current.map((period) =>
        period.id === selectedPeriodId ? { ...period, status: 'Processed' } : period,
      ),
    )
  }, [selectedPeriodId])

  const addPeriod = useCallback(
    (input: CreatePayrollPeriodInput) => {
      const name = input.name.trim()
      if (!name) return

      const baseId = `${name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')}-${input.year}`
      const id = periods.some((period) => period.id === baseId)
        ? `${baseId}-${Date.now()}`
        : baseId

      setPeriods((current) => [
        {
          id,
          name,
          year: input.year,
          startMonth: input.startMonth,
          endMonth: input.endMonth,
          status: 'Pending',
        },
        ...current,
      ])
      setSelectedPeriodId(id)
    },
    [periods],
  )

  return {
    periods,
    selectedPeriodId,
    selectedPeriod,
    entries,
    totals,
    runNote,
    setSelectedPeriodId,
    setRunNote,
    processPayroll,
    addPeriod,
  }
}
