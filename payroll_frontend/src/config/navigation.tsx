import {
  FileTextOutlined,
  PlayCircleOutlined,
  RiseOutlined,
  TeamOutlined,
  WalletOutlined,
} from '@ant-design/icons'
import type { NavigationItem } from '../interfaces'
import { PAGE_META } from './pages'
import { ROUTES } from './routes'

export const NAV_ITEMS: NavigationItem[] = [
  {
    path: ROUTES.users,
    icon: <TeamOutlined />,
    ...PAGE_META[ROUTES.users],
  },
  {
    path: ROUTES.basicSalary,
    icon: <RiseOutlined />,
    ...PAGE_META[ROUTES.basicSalary],
  },
  {
    path: ROUTES.allowances,
    icon: <WalletOutlined />,
    ...PAGE_META[ROUTES.allowances],
  },
  {
    path: ROUTES.deductionsTax,
    icon: <FileTextOutlined />,
    ...PAGE_META[ROUTES.deductionsTax],
  },
  {
    path: ROUTES.payrollRuns,
    icon: <PlayCircleOutlined />,
    ...PAGE_META[ROUTES.payrollRuns],
  },
]
