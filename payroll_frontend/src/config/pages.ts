import type { PageMeta } from '../interfaces'
import { ROUTES, type AppRoute } from './routes'

export const PAGE_META: Record<AppRoute, PageMeta> = {
  [ROUTES.users]: {
    title: 'Users',
    description:
      'View employee compensation profiles, allowances, statutory deductions, provident fund, and tax reliefs.',
  },
  [ROUTES.basicSalary]: {
    title: 'Basic Salary',
    description:
      'Maintain salary grades and notches that determine the basic pay for every employee.',
  },
  [ROUTES.allowances]: {
    title: 'Allowances',
    description:
      'Configure allowance types with calculation rules and assign amounts in GHS to salary grades and notches.',
  },
  [ROUTES.deductionsTax]: {
    title: 'Deductions & Tax',
    description:
      'Configure statutory contributions (SSNIT), Provident Fund rates, Tax Relief categories, and PAYE tax brackets.',
  },
  [ROUTES.payrollRuns]: {
    title: 'Payroll Runs',
    description:
      'Create, review, and finalise monthly payroll runs for all employees in the organisation.',
  },
}
