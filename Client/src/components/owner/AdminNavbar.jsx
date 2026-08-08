import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext'
import { toast } from 'react-hot-toast'

const AdminNavbar = () => {
  const { user, notifications } = useAppContext()
  const navigate = useNavigate()
  const [showNotif, setShowNotif] = useState(false)

  const unreadCount = notifications?.filter((n) => !n.read).length || 0

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-border flex items-center px-6 gap-4 shadow-sm">
      {/* Left: Page context breadcrumb */}
      <div className="flex-1">
        <p className="text-xs font-extrabold uppercase tracking-widest text-accent">Admin Panel</p>
        <p className="text-base font-bold text-navy-950 leading-tight">OpenRide Fleet Manager</p>
      </div>

      {/* Right: Search, Notification, Help */}
      <div className="flex items-center gap-3">
        
        {/* Quick Search Bar */}
        <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-surface text-xs text-text-muted w-48">
          <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search bookings, cars..."
            className="bg-transparent outline-none w-full text-navy-950"
            onKeyDown={(e) => {
              if (e.key === 'Enter') toast.success('Full search coming in backend phase')
            }}
          />
        </div>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotif(!showNotif)}
            className="p-2.5 rounded-xl border border-border bg-surface hover:bg-slate-100 text-navy-950 relative cursor-pointer transition-colors"
          >
            <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotif && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl border border-border shadow-2xl p-4 z-50 animate-fadeIn space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-border">
                <h4 className="text-xs font-extrabold text-navy-950 uppercase tracking-wider">Admin Notifications</h4>
                <button onClick={() => setShowNotif(false)} className="text-text-muted text-sm hover:text-navy-950">✕</button>
              </div>
              <div className="space-y-2 max-h-56 overflow-y-auto">
                {(notifications || []).map((n) => (
                  <div key={n.id} className={`p-3 rounded-xl border text-xs ${n.read ? 'bg-surface border-border-light' : 'bg-sky-50 border-sky-200'}`}>
                    <p className="font-bold text-navy-950">{n.title}</p>
                    <p className="text-text-secondary text-[11px] mt-0.5">{n.message}</p>
                    <span className="text-[10px] text-text-muted">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Admin Avatar */}
        <div className="flex items-center gap-2.5 pl-3 border-l border-border">
          <img
            src={user?.image || 'https://via.placeholder.com/32'}
            alt={user?.name}
            className="w-8 h-8 rounded-full object-cover border border-border"
          />
          <div className="hidden md:block">
            <p className="text-xs font-bold text-navy-950 leading-tight">{user?.name || 'Admin'}</p>
            <p className="text-[10px] text-text-muted">Fleet Owner</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default AdminNavbar
