import  { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from './store/hooks'
import { checkAuth } from './store/slices/authSlice'
import LoginForm from './components/auth/LoginForm'
import PostsPage from './components/posts/PostsPage'
import DashboardOverview from './components/dashboard/DashboardOverview'
import UsersPage from './components/users/UsersPage'
import SettingsPage from './components/settings/SettingsPage'
import NotificationSystem from './components/NotificationSystem'
import DashboardLayout from './components/layout/DashboardLayout'
import ErrorBoundary from './components/ErrorBoundary'

function App() {
  const dispatch = useAppDispatch()
  const { isAuthenticated } = useAppSelector((state) => state.auth)
  const [currentView, setCurrentView] = useState<'dashboard' | 'posts' | 'users' | 'settings'>('dashboard')

  useEffect(() => {
    dispatch(checkAuth())
  }, [dispatch])

  if (!isAuthenticated) {
    return (
      <>
        <LoginForm />
        <NotificationSystem />
      </>
    )
  }

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardOverview />
      case 'posts':
        return <PostsPage />
      case 'users':
        return <UsersPage />
      case 'settings':
        return <SettingsPage />
      default:
        return <DashboardOverview />
    }
  }

  const getPageTitle = () => {
    switch (currentView) {
      case 'dashboard':
        return 'Dashboard Overview'
      case 'posts':
        return 'Posts Management'
      case 'users':
        return 'Users Management'
      case 'settings':
        return 'Settings'
      default:
        return 'Dashboard Overview'
    }
  }

  return (
    <ErrorBoundary>
      <DashboardLayout 
        title={getPageTitle()}
        currentView={currentView}
        onViewChange={setCurrentView}
      >
        <ErrorBoundary>
          {renderContent()}
        </ErrorBoundary>
      </DashboardLayout>
      <NotificationSystem />
    </ErrorBoundary>
  )
}

export default App
