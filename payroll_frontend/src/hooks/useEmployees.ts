import { useCallback, useMemo, useState } from 'react'
import {
  DEFAULT_PF_PERCENT,
  PAYE_RATE,
  PAYE_RELIEF_BASE,
  SSNIT_RATE,
  TAX_RELIEF_OPTIONS,
  TAX_YEAR,
} from '../constants'
import { employeeSeed } from '../data/employees.mock'
import type {
  CreateEmployeeInput,
  Employee,
  EmployeeMetrics,
  TaxRelief,
  UpdateEmployeeInput,
} from '../interfaces'
import { calculateEmployeeMetrics, getBasicSalary, roundCurrency } from '../utils'

interface UseEmployeesResult {
  employees: Employee[]
  filteredEmployees: Employee[]
  metrics: EmployeeMetrics
  searchQuery: string
  setSearchQuery: (query: string) => void
  addEmployee: (input: CreateEmployeeInput) => void
  updateEmployee: (id: number, input: UpdateEmployeeInput) => void
  deleteEmployee: (id: number) => void
}

/**
 * Owns the users-directory data and all mutations.
 * Keeping this logic in a hook leaves the page free to focus on layout and dialogs.
 */
export const useEmployees = (): UseEmployeesResult => {
  const [employees, setEmployees] = useState<Employee[]>(() => employeeSeed)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredEmployees = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return employees
    return employees.filter((employee) => employee.name.toLowerCase().includes(query))
  }, [employees, searchQuery])

  const metrics = useMemo(() => calculateEmployeeMetrics(employees), [employees])

  const addEmployee = useCallback((input: CreateEmployeeInput) => {
    const basic = getBasicSalary(input.grade, input.notch) ?? 0
    const ssnitAmount = roundCurrency(basic * SSNIT_RATE)
    const payeAmount =
      basic > 0
        ? roundCurrency(Math.max(0, (basic - ssnitAmount - PAYE_RELIEF_BASE) * PAYE_RATE))
        : 0
    const pfPercent = input.pfPercent ?? 0
    const reliefOption = input.taxReliefCode
      ? TAX_RELIEF_OPTIONS.find((option) => option.code === input.taxReliefCode)
      : undefined
    const taxRelief: TaxRelief | null = reliefOption
      ? {
          code: reliefOption.code,
          category: reliefOption.category,
          annualAmount: input.taxReliefAmount ?? reliefOption.annualAmount,
          year: input.taxReliefYear ?? TAX_YEAR,
        }
      : null

    const employee: Employee = {
      id: Date.now(),
      employeeId: input.employeeId?.trim() || undefined,
      name: `${input.firstName.trim()} ${input.lastName.trim()}`.trim(),
      email: input.email.trim(),
      grade: input.grade ?? null,
      notch: input.notch ?? null,
      basic,
      allowances: [],
      deductions:
        basic > 0
          ? [
              { name: 'SSNIT Tier 1 & 2 (5.5%)', code: 'SSNIT', amount: ssnitAmount },
              { name: 'PAYE Income Tax', code: 'PAYE', amount: payeAmount },
            ]
          : [],
      pfEnrolled: pfPercent > 0,
      pfEmployeePct: pfPercent,
      pfEmployerPct: pfPercent,
      taxRelief,
    }

    setEmployees((current) => [employee, ...current])
    setSearchQuery('')
  }, [])

  const updateEmployee = useCallback((id: number, input: UpdateEmployeeInput) => {
    setEmployees((current) =>
      current.map((employee) => {
        if (employee.id !== id) return employee

        const basic = getBasicSalary(input.grade, input.notch) ?? employee.basic
        const pfPercent = input.pfEnrolled ? DEFAULT_PF_PERCENT : 0

        let taxRelief = employee.taxRelief
        if (!input.taxReliefCode) {
          taxRelief = null
        } else {
          const option = TAX_RELIEF_OPTIONS.find((item) => item.code === input.taxReliefCode)
          if (option) {
            taxRelief = {
              code: option.code,
              category: option.category,
              year: TAX_YEAR,
              annualAmount:
                employee.taxRelief?.code === option.code
                  ? employee.taxRelief.annualAmount
                  : option.annualAmount,
            }
          }
        }

        return {
          ...employee,
          name: input.name.trim() || employee.name,
          email: input.email.trim() || employee.email,
          grade: input.grade,
          notch: input.notch,
          basic,
          pfEnrolled: input.pfEnrolled,
          pfEmployeePct: pfPercent,
          pfEmployerPct: pfPercent,
          taxRelief,
        }
      }),
    )
  }, [])

  const deleteEmployee = useCallback((id: number) => {
    setEmployees((current) => current.filter((employee) => employee.id !== id))
  }, [])

  return {
    employees,
    filteredEmployees,
    metrics,
    searchQuery,
    setSearchQuery,
    addEmployee,
    updateEmployee,
    deleteEmployee,
  }
}
