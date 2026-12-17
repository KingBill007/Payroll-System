import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout'
import AllowancesPage from '../pages/Allowances'
import BasicSalaryPage from '../pages/BasicSalary'
import DeductionsTaxPage from '../pages/DeductionsTax'
import NotFoundPage from '../pages/NotFound'
import PayrollRunsPage from '../pages/PayrollRuns'
import UsersPage from '../pages/Users'
import { ROUTES } from '../config/routes'

const AppRoutes = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route index element={<Navigate to={ROUTES.users} replace />} />
      <Route path={ROUTES.users} element={<UsersPage />} />
      <Route path={ROUTES.basicSalary} element={<BasicSalaryPage />} />
      <Route path={ROUTES.allowances} element={<AllowancesPage />} />
      <Route path={ROUTES.deductionsTax} element={<DeductionsTaxPage />} />
      <Route path={ROUTES.payrollRuns} element={<PayrollRunsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
)

export default AppRoutes
