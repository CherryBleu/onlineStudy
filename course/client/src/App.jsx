import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import CoursesPage from './pages/CoursesPage'
import StudentsPage from './pages/StudentsPage'
import SummaryPage from './pages/SummaryPage'
import MainLayout from './layout/MainLayout'
import ProtectedRoute from './components/ProtectedRoute'
import { useAuthStore } from './store/authStore'
import './index.css'

export default function App() {
  const getMe = useAuthStore(state => state.getMe)
  const isLoggedIn = useAuthStore(state => state.isLoggedIn())

  useEffect(() => {
    if (isLoggedIn) {
      getMe()
    }
  }, [isLoggedIn, getMe])

  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#1890ff' } }}>
      <BrowserRouter>
        <Routes>
          {/* 登录路由 */}
          <Route path="/login" element={<LoginPage />} />

          {/* protected主布局路由 */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="courses" element={<CoursesPage />} />
            <Route path="students" element={<StudentsPage />} />
            <Route path="summary" element={<SummaryPage />} />
            <Route index element={<Navigate to="/dashboard" replace />} />
          </Route>

          {/* 重定向 */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  )
}
