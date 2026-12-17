import { PlusOutlined, SearchOutlined } from '@ant-design/icons'
import { Button, Input } from 'antd'
import './UsersToolbar.css'

interface UsersToolbarProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  rangeStart: number
  rangeEnd: number
  total: number
  onAddClick: () => void
}

/** Search field, result count, and add-user action for the users directory. */
const UsersToolbar = ({
  searchQuery,
  onSearchChange,
  rangeStart,
  rangeEnd,
  total,
  onAddClick,
}: UsersToolbarProps) => (
  <div className="users-toolbar">
    <Input
      className="users-toolbar__search"
      allowClear
      prefix={<SearchOutlined className="users-toolbar__search-icon" />}
      placeholder="Search user by name..."
      value={searchQuery}
      onChange={(event) => onSearchChange(event.target.value)}
      aria-label="Search user by name"
    />

    <div className="users-toolbar__actions">
      <span className="users-toolbar__count">
        Showing {rangeStart}–{rangeEnd} of {total} users
      </span>
      <Button type="primary" icon={<PlusOutlined />} onClick={onAddClick}>
        Add User
      </Button>
    </div>
  </div>
)

export default UsersToolbar
