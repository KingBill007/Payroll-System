export const ROUTES = {
  users: '/users',
  basicSalary: '/basic-salary',
  allowances: '/allowances',
  deductionsTax: '/deductions-tax',
  payrollRuns: '/payroll-runs',
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]
