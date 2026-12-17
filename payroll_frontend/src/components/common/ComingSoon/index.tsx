import { ToolOutlined } from '@ant-design/icons'
import { Result } from 'antd'
import './ComingSoon.css'

interface ComingSoonProps {
  title: string
  description: string
}

/** Placeholder body for modules that will be implemented in a later iteration. */
const ComingSoon = ({ title, description }: ComingSoonProps) => (
  <section className="coming-soon">
    <Result
      icon={<ToolOutlined className="coming-soon__icon" />}
      title={title}
      subTitle={description}
    />
    <p className="coming-soon__hint">
      This page already inherits the shared sidebar, header, main content, footer, and Ant Design
      theme. Add the module UI here when the workflow is ready.
    </p>
  </section>
)

export default ComingSoon
