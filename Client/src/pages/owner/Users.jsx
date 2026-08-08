import React, { useState, useMemo } from 'react'
import { toast } from 'react-hot-toast'

const MOCK_USERS = [
  { id: 'u001', name: 'Sanket Patil', email: 'sanket@email.com', city: 'Pune', bookings: 12, totalSpent: 84240, joinDate: '2025-11-12', status: 'active', verified: true },
  { id: 'u002', name: 'Priya Mehta', email: 'priya.mehta@gmail.com', city: 'Mumbai', bookings: 8, totalSpent: 52800, joinDate: '2025-12-05', status: 'active', verified: true },
  { id: 'u003', name: 'Arjun Sharma', email: 'arjun.s@outlook.com', city: 'Bangalore', bookings: 5, totalSpent: 38500, joinDate: '2026-01-18', status: 'active', verified: true },
  { id: 'u004', name: 'Neha Singh', email: 'neha.singh@email.com', city: 'Delhi', bookings: 3, totalSpent: 22400, joinDate: '2026-02-28', status: 'active', verified: false },
  { id: 'u005', name: 'Rohit Kumar', email: 'rohit.k@gmail.com', city: 'Hyderabad', bookings: 9, totalSpent: 71200, joinDate: '2025-10-01', status: 'active', verified: true },
  { id: 'u006', name: 'Anjali Rao', email: 'anjali.rao@yahoo.com', city: 'Chennai', bookings: 2, totalSpent: 15600, joinDate: '2026-03-15', status: 'inactive', verified: true },
  { id: 'u007', name: 'Vikram Joshi', email: 'vikram.j@proton.me', city: 'Jaipur', bookings: 7, totalSpent: 49700, joinDate: '2026-01-05', status: 'active', verified: true },
  { id: 'u008', name: 'Pooja Nair', email: 'pnair@company.com', city: 'Kolkata', bookings: 1, totalSpent: 7200, joinDate: '2026-04-20', status: 'suspended', verified: false },
  { id: 'u009', name: 'Karan Malhotra', email: 'karan.m@email.com', city: 'Mumbai', bookings: 14, totalSpent: 108600, joinDate: '2025-09-08', status: 'active', verified: true },
  { id: 'u010', name: 'Sana Qureshi', email: 'sana.q@gmail.com', city: 'Bangalore', bookings: 6, totalSpent: 43800, joinDate: '2026-02-10', status: 'active', verified: true },
]

const statusBadge = (status) => ({
  active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  inactive: 'bg-slate-100 text-slate-600 border-slate-200',
  suspended: 'bg-red-50 text-red-600 border-red-200',
}[status] || 'bg-slate-100 text-slate-600')

const Users = () => {
  const [users, setUsers] = useState(MOCK_USERS)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedUser, setSelectedUser] = useState(null)
  const [sortBy, setSortBy] = useState('bookings')

  const filtered = useMemo(() => {
    let result = [...users]
    if (filterStatus !== 'all') result = result.filter((u) => u.status === filterStatus)
    if (search) {
      const q = search.toLowerCase()
      result = result.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.city.toLowerCase().includes(q))
    }
    if (sortBy === 'bookings') result.sort((a, b) => b.bookings - a.bookings)
    if (sortBy === 'spent') result.sort((a, b) => b.totalSpent - a.totalSpent)
    if (sortBy === 'newest') result.sort((a, b) => new Date(b.joinDate) - new Date(a.joinDate))
    return result
  }, [users, search, filterStatus, sortBy])

  const changeStatus = (userId, newStatus) => {
    setUsers((prev) => prev.map((u) => u.id === userId ? { ...u, status: newStatus } : u))
    if (selectedUser?.id === userId) setSelectedUser((p) => ({ ...p, status: newStatus }))
    toast.success(`User status updated to "${newStatus}"`)
  }

  const summaryStats = {
    total: users.length,
    active: users.filter((u) => u.status === 'active').length,
    verified: users.filter((u) => u.verified).length,
    totalSpent: users.reduce((s, u) => s + u.totalSpent, 0),
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-navy-950 tracking-tight">User Management</h1>
        <p className="text-sm text-text-secondary mt-0.5">Monitor customer accounts, bookings, and spending activity</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Users', value: summaryStats.total, icon: '👥' },
          { label: 'Active', value: summaryStats.active, icon: '✅' },
          { label: 'Verified', value: summaryStats.verified, icon: '🔐' },
          { label: 'Total Spent', value: `₹${(summaryStats.totalSpent / 100000).toFixed(1)}L`, icon: '💰' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-border p-4 shadow-sm flex items-center gap-3">
            <span className="text-2xl">{s.icon}</span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">{s.label}</p>
              <p className="text-xl font-black text-navy-950">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-border p-4 shadow-sm flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-44">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, or city..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-surface text-navy-950 text-xs font-medium outline-none"
          />
          <svg className="w-3.5 h-3.5 text-text-muted absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        {['all', 'active', 'inactive', 'suspended'].map((s) => (
          <button key={s} onClick={() => setFilterStatus(s)}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wider cursor-pointer transition-all ${
              filterStatus === s ? 'bg-navy-950 text-white shadow' : 'bg-surface border border-border text-text-muted hover:text-navy-950'
            }`}
          >
            {s}
          </button>
        ))}
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2 rounded-lg border border-border bg-surface text-navy-950 text-xs font-bold outline-none ml-auto"
        >
          <option value="bookings">Sort: Most Bookings</option>
          <option value="spent">Sort: Highest Spent</option>
          <option value="newest">Sort: Newest</option>
        </select>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-surface border-b border-border text-left">
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">User</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">City</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Joined</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Bookings</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Total Spent</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Status</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-surface/60 transition-colors">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-navy-950 flex items-center justify-center font-black text-white text-xs shrink-0">
                        {u.name[0]}
                      </div>
                      <div>
                        <p className="font-bold text-navy-950 flex items-center gap-1">
                          {u.name}
                          {u.verified && <span title="Verified" className="text-sky-500">✓</span>}
                        </p>
                        <p className="text-[10px] text-text-muted">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-text-secondary font-medium">📍 {u.city}</td>
                  <td className="px-4 py-3.5 text-text-muted font-medium">{new Date(u.joinDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                  <td className="px-4 py-3.5">
                    <span className="font-extrabold text-navy-950">{u.bookings}</span>
                    <span className="text-text-muted"> rentals</span>
                  </td>
                  <td className="px-4 py-3.5 font-extrabold text-navy-950">₹{u.totalSpent.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3.5">
                    <span className={`px-2 py-0.5 rounded border font-bold ${statusBadge(u.status)}`}>{u.status}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => setSelectedUser(u)} className="px-2.5 py-1.5 text-[10px] font-bold bg-surface border border-border text-navy-950 rounded-lg hover:bg-slate-100 cursor-pointer">
                        View
                      </button>
                      {u.status !== 'suspended' ? (
                        <button onClick={() => changeStatus(u.id, 'suspended')} className="px-2.5 py-1.5 text-[10px] font-bold bg-red-50 border border-red-200 text-red-600 rounded-lg hover:bg-red-100 cursor-pointer">
                          Suspend
                        </button>
                      ) : (
                        <button onClick={() => changeStatus(u.id, 'active')} className="px-2.5 py-1.5 text-[10px] font-bold bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg hover:bg-emerald-100 cursor-pointer">
                          Reinstate
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-xs text-text-secondary">No users found.</div>
        )}
      </div>

      {/* User Detail Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl border border-border max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-border">
              <h3 className="text-sm font-bold text-navy-950">User Profile</h3>
              <button onClick={() => setSelectedUser(null)} className="text-text-muted hover:text-navy-950 text-sm">✕</button>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-navy-950 flex items-center justify-center font-black text-white text-2xl">
                {selectedUser.name[0]}
              </div>
              <div>
                <p className="font-extrabold text-navy-950 text-base">{selectedUser.name}</p>
                <p className="text-xs text-text-muted">{selectedUser.email}</p>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${statusBadge(selectedUser.status)}`}>{selectedUser.status}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {[
                ['User ID', selectedUser.id],
                ['City', selectedUser.city],
                ['Joined', new Date(selectedUser.joinDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })],
                ['Verified', selectedUser.verified ? '✓ Yes' : '✗ No'],
                ['Total Bookings', selectedUser.bookings],
                ['Total Spent', `₹${selectedUser.totalSpent.toLocaleString('en-IN')}`],
              ].map(([label, val]) => (
                <div key={label} className="space-y-0.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">{label}</p>
                  <p className="font-bold text-navy-950">{val}</p>
                </div>
              ))}
            </div>
            <div className="pt-2 border-t border-border space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Change Status</p>
              <div className="flex gap-2">
                {['active', 'inactive', 'suspended'].map((s) => (
                  <button key={s} onClick={() => changeStatus(selectedUser.id, s)}
                    className={`flex-1 py-1.5 text-[10px] font-extrabold rounded-lg border uppercase cursor-pointer transition-all ${
                      selectedUser.status === s ? 'bg-navy-950 text-white border-navy-950' : 'bg-surface border-border text-text-muted hover:text-navy-950'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <button onClick={() => setSelectedUser(null)} className="w-full py-2.5 text-xs font-bold border border-border text-navy-950 rounded-xl hover:bg-surface cursor-pointer">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Users
