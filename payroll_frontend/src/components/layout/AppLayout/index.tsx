import { Layout } from 'antd'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer'
import Sidebar from '../Sidebar'
import './AppLayout.css'

/**
 * Application shell: persistent sidebar, routed workspace, and footer.
 * Every page renders inside the `Outlet`, so navigation is never duplicated.
 */
const AppLayout = () => (
  <Layout className="app-layout">
    <Sidebar />
    <Layout className="app-layout__workspace">
      <Outlet />
      <Footer />
    </Layout>
  </Layout>
)

export default AppLayout
