import ComingSoon from '../ComingSoon'
import Header from '../../layout/Header'
import MainContent from '../../layout/MainContent'
import { PAGE_META } from '../../../config/pages'
import type { AppRoute } from '../../../config/routes'

interface PagePlaceholderProps {
  route: AppRoute
  moduleTitle: string
  moduleDescription: string
}

/** Standard shell for modules that have not been implemented yet. */
const PagePlaceholder = ({ route, moduleTitle, moduleDescription }: PagePlaceholderProps) => {
  const meta = PAGE_META[route]

  return (
    <>
      <Header title={meta.title} description={meta.description} />
      <MainContent>
        <ComingSoon title={moduleTitle} description={moduleDescription} />
      </MainContent>
    </>
  )
}

export default PagePlaceholder
