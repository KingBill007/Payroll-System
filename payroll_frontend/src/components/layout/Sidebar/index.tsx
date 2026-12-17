import { useEffect, useState } from 'react'
import { CloseOutlined, MenuUnfoldOutlined } from '@ant-design/icons'
import { Avatar, Layout, Menu } from 'antd'
import type { MenuProps } from 'antd'
import { useLocation, useNavigate } from 'react-router-dom'
import { NAV_ITEMS } from '../../../config/navigation'
import logo from '../../../assets/logo.png'
import './Sidebar.css'

const { Sider } = Layout

const menuItems: MenuProps['items'] = NAV_ITEMS.map((item) => ({
  key: item.path,
  icon: item.icon,
  label: item.title,
}))

const isSmallScreen = () => window.matchMedia('(max-width: 991.98px)').matches

const Sidebar = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  // Track the responsive breakpoint separately from the collapsed state so the
  // overlay and close affordances only appear on small screens.
  const [broken, setBroken] = useState(isSmallScreen)
  const [collapsed, setCollapsed] = useState(isSmallScreen)

  const selectedKey = NAV_ITEMS.find((item) => pathname.startsWith(item.path))?.path

  useEffect(() => {
    if (!broken || collapsed) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCollapsed(true)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [broken, collapsed])

  const handleNavigate: MenuProps['onClick'] = ({ key }) => {
    navigate(key)
    if (broken) setCollapsed(true)
  }

  return (
    <>
      <Sider
        id="app-sidebar"
        className="app-sider"
        width={240}
        theme="light"
        breakpoint="lg"
        collapsedWidth={0}
        collapsible
        collapsed={collapsed}
        trigger={null}
        onBreakpoint={(nextBroken) => {
          setBroken(nextBroken)
          setCollapsed(nextBroken)
        }}
      >
        <div className="app-sidebar">
          <div className="app-sidebar__top">
            <div className="app-sidebar__brand">
              <img src={logo} alt="Payroll" className="app-sidebar__logo" />
              {broken && !collapsed ? (
                <button
                  type="button"
                  className="app-sidebar__close"
                  aria-label="Close navigation menu"
                  onClick={() => setCollapsed(true)}
                >
                  <CloseOutlined />
                </button>
              ) : null}
            </div>

            <nav className="app-sidebar__nav" aria-label="Primary">
              <Menu
                mode="inline"
                items={menuItems}
                selectedKeys={selectedKey ? [selectedKey] : []}
                onClick={handleNavigate}
              />
            </nav>
          </div>

          <div className="app-sidebar__footer">
            <div className="sidebar-profile">
              <Avatar className="sidebar-profile__avatar" size={36}>
                KA
              </Avatar>
              <span className="sidebar-profile__meta">
                <span className="sidebar-profile__name">Kojo Appiah</span>
                <span className="sidebar-profile__role">Payroll Admin</span>
              </span>
            </div>
          </div>
        </div>
      </Sider>

      {broken && !collapsed ? (
        <div
          className="app-sidebar-backdrop"
          role="presentation"
          aria-hidden="true"
          onClick={() => setCollapsed(true)}
        />
      ) : null}

      {collapsed ? (
        <button
          type="button"
          className="app-sidebar-toggle"
          aria-label="Open navigation menu"
          aria-controls="app-sidebar"
          aria-expanded={!collapsed}
          onClick={() => setCollapsed(false)}
        >
          <MenuUnfoldOutlined />
        </button>
      ) : null}
    </>
  )
}

export default Sidebar
