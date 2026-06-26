import { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Layout, Menu, Dropdown, Button, message } from 'antd'
import { LogoutOutlined, DownloadOutlined } from '@ant-design/icons'
import { useAuthStore } from '../store/authStore'

const { Header, Sider, Content } = Layout

export default function MainLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { logout, user } = useAuthStore()

  const menuItems = [
    {
      key: '/dashboard',
      icon: <span style={{ fontSize: '16px' }}>📊</span>,
      label: '工作台',
    },
    {
      key: '/courses',
      icon: <span style={{ fontSize: '16px' }}>📚</span>,
      label: '课程管理',
    },
    {
      key: '/students',
      icon: <span style={{ fontSize: '16px' }}>👥</span>,
      label: '学生管理',
    },
    {
      key: '/summary',
      icon: <span style={{ fontSize: '16px' }}>📝</span>,
      label: '学习总结',
    },
  ]

  const handleLogout = () => {
    logout()
    message.success('已退出登录')
    navigate('/login')
  }

  const userMenu = {
    items: [
      {
        key: 'logout',
        icon: <LogoutOutlined />,
        label: '退出登录',
        onClick: handleLogout,
      },
    ],
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
        }}
      >
        <div style={{ padding: '16px', textAlign: 'center', color: 'white' }}>
          <div style={{ fontSize: '24px', marginBottom: '8px' }}>🎓</div>
          {!collapsed && <div style={{ fontSize: '14px', fontWeight: 'bold' }}>学习管理平台</div>}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          inlineCollapsed={collapsed}
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={(e) => navigate(e.key)}
          style={{ border: 'none' }}
        />
      </Sider>

      <Layout
        style={{
          marginLeft: collapsed ? 80 : 200,
          transition: 'margin-left 0.2s',
        }}
      >
        <Header
          style={{
            background: '#fff',
            padding: '0 24px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Button
            type="text"
            onClick={() => setCollapsed(!collapsed)}
            style={{ fontSize: '16px' }}
          >
            {collapsed ? '→' : '←'}
          </Button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#333', fontWeight: 600 }}>
              <span style={{ fontSize: '18px' }}>👤</span>
              {user ? `${user.name}` : '管理员'}
            </span>
            <Dropdown menu={userMenu} trigger={['click']}>
              <Button type="text">∨</Button>
            </Dropdown>
          </div>
        </Header>

        <Content
          style={{
            margin: '24px 16px',
            padding: '24px',
            background: '#fff',
            borderRadius: '8px',
            minHeight: 'calc(100vh - 100px)',
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}
