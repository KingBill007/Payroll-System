import { Button, Result } from 'antd'
import { Link } from 'react-router-dom'
import Header from '../../components/layout/Header'
import MainContent from '../../components/layout/MainContent'
import { ROUTES } from '../../config/routes'
import './NotFoundPage.css'

const NotFoundPage = () => (
  <>
    <Header
      title="Page not found"
      description="The page you requested does not exist or has been moved."
    />
    <MainContent>
      <section className="not-found-card">
        <Result
          status="404"
          title="404"
          subTitle="We could not find the page you were looking for."
          extra={
            <Link to={ROUTES.users}>
              <Button type="primary">Back to Users</Button>
            </Link>
          }
        />
      </section>
    </MainContent>
  </>
)

export default NotFoundPage
