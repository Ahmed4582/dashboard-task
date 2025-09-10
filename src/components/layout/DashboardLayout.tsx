import React, { useState } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'

interface DashboardLayoutProps {
  children: React.ReactNode
  title: string
  currentView: 'dashboard' | 'posts' | 'users' | 'settings'
  onViewChange: (view: 'dashboard' | 'posts' | 'users' | 'settings') => void
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ 
  children, 
  title, 
  currentView, 
  onViewChange 
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background w-full lg:grid lg:grid-cols-[20rem_1fr]">
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        currentView={currentView}
        onViewChange={onViewChange}
      />
      
      <div className="flex flex-col min-h-screen">
        <Header onMenuClick={() => setSidebarOpen(true)} title={title} />
        
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-4 max-w-none w-full">
          {children}
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
