import React, { useState, useMemo } from 'react'
import { openRideBookingsData } from '../../assets/assets'
import { toast } from 'react-hot-toast'

const STATUS_OPTIONS = ['all', 'confirmed', 'active', 'completed', 'cancelled', 'pending']

const statusBadge = (status) => {
  const map = {
    active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    completed: 'bg-sky-50 text-sky-700 border-sky-200',
    cancelled: 'bg-red-50 text-red-600 border-red-200',
    pending: 'bg-amber-50 text-amber-700 border-amber-200',
  }
  return map[status] || 'bg-slate-50 text-slate-600 border-slate-200'
}

const ManageBookings = () => {
  const [bookings, setBookings] = useState(() =>
    openRideBookingsData.map((b) => ({ ...b }))
  )
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchQ, setSearchQ] = useState('')
  const [selectedBooking, setSelectedBooking] = useState(null)
  const [sortBy, setSortBy] = useState('newest')

  const filtered = useMemo(() => {
    let result = [...bookings]
    if (filterStatus !== 'all') result = result.filter((b) => b.status === filterStatus)
    if (searchQ) {
      const q = searchQ.toLowerCase()
      result = result.filter(
        (b) =>
          b._id.toLowerCase().includes(q) ||
          b.car?.brand?.toLowerCase().includes(q) ||
          b.car?.model?.toLowerCase().includes(q) ||
          b.user?.name?.toLowerCase().includes(q)
      )
    }
    if (sortBy === 'newest') result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    if (sortBy === 'highest') result.sort((a, b) => (b.totalPrice || 0) - (a.totalPrice || 0))
    return result
  }, [bookings, filterStatus, searchQ, sortBy])

  const handleStatusChange = (bookingId, newStatus) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b._id !== bookingId) return b
        toast.success(`Booking ${bookingId} updated to "${newStatus}"`)
        return { ...b, status: newStatus }
      })
    )
    if (selectedBooking?._id === bookingId) {
      setSelectedBooking((prev) => ({ ...prev, status: newStatus }))
    }
  }

  const summaryStats = useMemo(() => ({
    total: bookings.length,
    active: bookings.filter((b) => b.status === 'active' || b.status === 'confirmed').length,
    completed: bookings.filter((b) => b.status === 'completed').length,
    cancelled: bookings.filter((b) => b.status === 'cancelled').length,
    revenue: bookings.reduce((s, b) => s + (b.totalPrice || 0), 0),
  }), [bookings])

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-navy-950 tracking-tight">Booking Management</h1>
          <p className="text-sm text-text-secondary mt-0.5">Review, update, and manage all customer bookings</p>
        </div>
        <button
          onClick={() => toast.success('Export to CSV will be available in backend integration')}
          className="px-4 py-2 text-xs font-bold text-navy-950 border border-border bg-white rounded-xl hover:bg-surface cursor-pointer flex items-center gap-2 shadow-sm"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Export CSV
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: 'Total', value: summaryStats.total, style: 'bg-white border-border' },
          { label: 'Active', value: summaryStats.active, style: 'bg-emerald-50 border-emerald-200 text-emerald-900' },
          { label: 'Completed', value: summaryStats.completed, style: 'bg-sky-50 border-sky-200 text-sky-900' },
          { label: 'Cancelled', value: summaryStats.cancelled, style: 'bg-red-50 border-red-200 text-red-900' },
          { label: 'Total Revenue', value: `₹${summaryStats.revenue.toLocaleString('en-IN')}`, style: 'bg-navy-950 border-navy-950 text-white' },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl border p-3 shadow-sm ${s.style}`}>
            <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">{s.label}</p>
            <p className="text-xl font-black mt-0.5">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-border p-4 shadow-sm flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-44">
          <input
            type="text"
            value={searchQ}
            onChange={(e) => setSearchQ(e.target.value)}
            placeholder="Search by ID, car, customer..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-surface text-navy-950 text-xs font-medium outline-none"
          />
          <svg className="w-3.5 h-3.5 text-text-muted absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <div className="flex gap-1.5 flex-wrap">
          {STATUS_OPTIONS.map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wider cursor-pointer transition-all ${
                filterStatus === s
                  ? 'bg-navy-950 text-white shadow'
                  : 'bg-surface border border-border text-text-muted hover:text-navy-950'
              }`}
            >
              {s === 'all' ? 'All' : s}
            </button>
          ))}
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2 rounded-lg border border-border bg-surface text-navy-950 text-xs font-bold outline-none ml-auto"
        >
          <option value="newest">Newest First</option>
          <option value="highest">Highest Value</option>
        </select>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-surface border-b border-border text-left">
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Booking ID</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Vehicle</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Customer</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Dates</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Amount</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Status</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light">
              {filtered.map((b) => (
                <tr key={b._id} className="hover:bg-surface/60 transition-colors">
                  <td className="px-4 py-3.5">
                    <p className="font-mono font-bold text-navy-950">{b._id}</p>
                    <p className="text-[10px] text-text-muted">{b.createdAt ? new Date(b.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Aug 2026'}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <img src={b.car?.image} alt="" className="w-10 h-7 object-contain bg-surface rounded border border-border p-0.5 shrink-0" />
                      <div>
                        <p className="font-bold text-navy-950">{b.car?.brand} {b.car?.model}</p>
                        <p className="text-[10px] text-text-muted">{b.pickupLocation}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-accent/10 flex items-center justify-center font-black text-accent text-xs shrink-0">
                        {b.user?.name?.[0] || 'U'}
                      </div>
                      <div>
                        <p className="font-bold text-navy-950">{b.user?.name || 'Customer'}</p>
                        <p className="text-[10px] text-text-muted">{b.user?.email || ''}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-navy-950">{b.pickupDate}</p>
                    <p className="text-[10px] text-text-muted">→ {b.dropoffDate} · {b.days} day{b.days !== 1 ? 's' : ''}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-extrabold text-navy-950">₹{b.totalPrice?.toLocaleString('en-IN')}</p>
                    <p className="text-[10px] text-text-muted">{b.paymentStatus || 'paid'}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`px-2 py-0.5 rounded border font-bold ${statusBadge(b.status)}`}>{b.status}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setSelectedBooking(b)}
                        className="px-2.5 py-1.5 text-[10px] font-bold bg-surface border border-border text-navy-950 rounded-lg hover:bg-slate-100 cursor-pointer"
                      >
                        View
                      </button>
                      {b.status !== 'cancelled' && b.status !== 'completed' && (
                        <button
                          onClick={() => handleStatusChange(b._id, 'cancelled')}
                          className="px-2.5 py-1.5 text-[10px] font-bold bg-red-50 border border-red-200 text-red-600 rounded-lg hover:bg-red-100 cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                      {b.status === 'pending' && (
                        <button
                          onClick={() => handleStatusChange(b._id, 'confirmed')}
                          className="px-2.5 py-1.5 text-[10px] font-bold bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg hover:bg-emerald-100 cursor-pointer"
                        >
                          Confirm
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
          <div className="text-center py-16 text-xs text-text-secondary">
            No bookings found for the current filters.
          </div>
        )}
      </div>

      {/* Booking Detail Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl border border-border max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-border">
              <h3 className="text-sm font-bold text-navy-950 font-mono">{selectedBooking._id}</h3>
              <button onClick={() => setSelectedBooking(null)} className="text-text-muted hover:text-navy-950 text-sm">✕</button>
            </div>

            {/* Car Info */}
            <div className="flex items-center gap-4 p-3 bg-surface rounded-xl border border-border">
              <img src={selectedBooking.car?.image} alt="" className="w-24 h-14 object-contain" />
              <div>
                <p className="font-bold text-navy-950">{selectedBooking.car?.brand} {selectedBooking.car?.model}</p>
                <p className="text-xs text-text-muted">{selectedBooking.car?.category} · {selectedBooking.car?.fuel_type}</p>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              {[
                ['Customer', selectedBooking.user?.name || 'Customer'],
                ['Email', selectedBooking.user?.email || '—'],
                ['Pickup', selectedBooking.pickupDate],
                ['Return', selectedBooking.dropoffDate],
                ['Duration', `${selectedBooking.days} day(s)`],
                ['Location', selectedBooking.pickupLocation],
                ['Total Paid', `₹${selectedBooking.totalPrice?.toLocaleString('en-IN')}`],
                ['Payment', selectedBooking.paymentStatus || 'paid'],
              ].map(([label, val]) => (
                <div key={label} className="space-y-0.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">{label}</p>
                  <p className="font-bold text-navy-950">{val}</p>
                </div>
              ))}
            </div>

            {/* Status Update */}
            <div className="pt-2 border-t border-border space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Update Status</p>
              <div className="flex flex-wrap gap-2">
                {['confirmed', 'active', 'completed', 'cancelled'].map((s) => (
                  <button
                    key={s}
                    onClick={() => handleStatusChange(selectedBooking._id, s)}
                    className={`px-3 py-1.5 text-[10px] font-extrabold rounded-lg border uppercase tracking-wider cursor-pointer transition-all ${
                      selectedBooking.status === s
                        ? 'bg-navy-950 text-white border-navy-950 shadow'
                        : 'bg-surface border-border text-text-secondary hover:border-navy-950 hover:text-navy-950'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedBooking(null)}
              className="w-full py-2.5 text-xs font-bold border border-border text-navy-950 rounded-xl hover:bg-surface cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ManageBookings
