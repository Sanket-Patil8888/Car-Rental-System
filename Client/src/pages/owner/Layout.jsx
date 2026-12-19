import React from 'react'
import AdminSidebar from '../../components/owner/AdminSidebar'
import AdminNavbar from '../../components/owner/AdminNavbar'
import { Outlet, useNavigate } from 'react-router-dom'
import { useAppContext } from '../../context/appContext.js'
import { useEffect } from 'react'

const Layout = () => {
  const { isOwner, user } = useAppContext()
  const navigate = useNavigate()

  useEffect(() => {
    // Allow access if isOwner OR user has owner role in mock data
    if (!isOwner && !(user?.role === 'owner')) {
      navigate('/')
    }
  }, [isOwner, navigate, user])

  return (
    <div className="flex min-h-screen bg-surface">
      {/* Persistent Sidebar */}
      <AdminSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminNavbar />
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
