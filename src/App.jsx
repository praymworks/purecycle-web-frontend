import { useState } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import UsersPage from './pages/UsersPage'
import ReportsPage from './pages/ReportsPage'
import RolesPage from './pages/RolesPage'
import PermissionsPage from './pages/PermissionsPage'
import AnnouncementsPage from './pages/AnnouncementsPage'
import SchedulesPage from './pages/SchedulesPage'
import RoutesPage from './pages/RoutesPage'
import AnalyticsPage from './pages/AnalyticsPage'
import ProfilePage from './pages/ProfilePage'
import NotificationsPage from './pages/NotificationsPage'
import { MainLayout } from './components/layout'

function App() {
  const [user, setUser] = useState(null)
  const [currentPage, setCurrentPage] = useState('dashboard')

  const handleLogin = (userData) => {
    setUser(userData)
    setCurrentPage('dashboard')
  }

  const handleLogout = () => {
    setUser(null)
    setCurrentPage('dashboard')
  }

  if (!user) {
    return <Login onLogin={handleLogin} />
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard user={user} onNavigate={setCurrentPage} />
      case 'users':
        return <UsersPage />
      case 'reports':
        return <ReportsPage />
      case 'announcements':
        return <AnnouncementsPage />
      case 'schedules':
        return <SchedulesPage />
      case 'routes':
        return <RoutesPage />
      case 'analytics':
        return <AnalyticsPage />
      case 'roles':
        return <RolesPage />
      case 'permissions':
        return <PermissionsPage />
      case 'profile':
        return <ProfilePage user={user} />
      case 'notifications':
        return <NotificationsPage />
      default:
        return <Dashboard user={user} />
    }
  }

  return (
    <MainLayout user={user} onLogout={handleLogout} currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPage()}
    </MainLayout>
  )
}

export default App
