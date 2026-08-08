import React, { useState, useMemo } from 'react'
import { useAppContext } from '../../context/AppContext'
import { featuredCars, openRideBookingsData } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'

// Mock data for admin overview
const MOCK_STATS = {
  totalUsers: 1284,
  totalCars: 48,
  totalBookings: 326,
  activeBookings: 14,
  pendingBookings: 7,
  completedBookings: 287,
  cancelledBookings: 18,
  monthlyRevenue: 284560,
  lastMonthRevenue: 253820,
  totalRevenue: 2184400,
}

const MONTHLY_REVENUE_CHART = [
  { month: 'Mar', amount: 185000 },
  { month: 'Apr', amount: 210000 },
  { month: 'May', amount: 195000 },
  { month: 'Jun', amount: 232000 },
  { month: 'Jul', amount: 253820 },
  { month: 'Aug', amount: 284560 },
]

const RECENT_ACTIVITY = [
  { type: 'booking', text: 'New booking OR-2026-9041 by Sanket Patil', time: '2 mins ago', icon: '📅' },
  { type: 'car', text: 'Tesla Model 3 marked as available after servicing', time: '18 mins ago', icon: '🚗' },
  { type: 'payment', text: 'Payment of ₹12,127 received for OR-2026-9041', time: '22 mins ago', icon: '💳' },
  { type: 'user', text: 'New customer registered: Priya Mehta (Hyderabad)', time: '1 hour ago', icon: '👤' },
  { type: 'cancel', text: 'Booking OR-2026-6410 cancelled by customer', time: '3 hours ago', icon: '✕' },
  { type: 'car', text: 'BMW 3 Series returned at Delhi Airport Hub', time: '5 hours ago', icon: '🔑' },
]

const Dashboard = () => {
  const { currency, axios, isOwner } = useAppContext()
  const navigate = useNavigate()
  const [activeRevPeriod, setActiveRevPeriod] = useState('monthly')
  const [apiStats, setApiStats] = useState(null)

  React.useEffect(() => {
    const fetchApiStats = async () => {
      try {
        const { data } = await axios.get('/api/owner/dashboard')
        if (data.success && data.dashboardData) {
          setApiStats(data.dashboardData)
        }
      } catch (err) {
        // Keep mock fallback
      }
    }
    if (isOwner) fetchApiStats()
  }, [isOwner])

  const stats = useMemo(() => {
    if (!apiStats) return MOCK_STATS
    return {
      ...MOCK_STATS,
      totalCars: apiStats.totalCars ?? MOCK_STATS.totalCars,
      totalBookings: apiStats.totalBookings ?? MOCK_STATS.totalBookings,
      pendingBookings: apiStats.pendingBookings ?? MOCK_STATS.pendingBookings,
      completedBookings: apiStats.completedBookings ?? MOCK_STATS.completedBookings,
      monthlyRevenue: apiStats.monthlyRevenue ?? MOCK_STATS.monthlyRevenue,
    }
  }, [apiStats])

  const maxRevenue = Math.max(...MONTHLY_REVENUE_CHART.map((d) => d.amount))

  const recentBookings = useMemo(() => openRideBookingsData.slice(0, 4), [])

  const getStatusBadge = (status) => {
    const map = {
      active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      completed: 'bg-sky-50 text-sky-700 border-sky-200',
      cancelled: 'bg-red-50 text-red-600 border-red-200',
      pending: 'bg-amber-50 text-amber-700 border-amber-200',
    }
    return map[status] || 'bg-slate-50 text-slate-600 border-slate-200'
  }

  return (
    <div className="space-y-8">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent-light border border-sky-200 text-accent-dark text-xs font-bold rounded-full uppercase tracking-wider mb-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Live Dashboard
          </div>
          <h1 className="text-3xl font-extrabold text-navy-950 tracking-tight">Fleet Overview</h1>
          <p className="text-sm text-text-secondary mt-0.5">Real-time platform performance metrics for OpenRide</p>
        </div>
        <button
          onClick={() => { navigate('/owner/add-car'); window.scrollTo(0, 0) }}
          className="px-5 py-2.5 bg-navy-950 hover:bg-navy-900 text-white text-xs font-bold rounded-xl shadow cursor-pointer transition-all flex items-center gap-2"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add New Car
        </button>
      </div>

      {/* KPI Cards Row 1 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-border p-5 shadow-sm hover:shadow-md transition-shadow">
          <p className="text-xs font-bold uppercase tracking-wider text-text-muted mb-1">Total Revenue</p>
          <p className="text-2xl font-black text-navy-950">₹{(MOCK_STATS.totalRevenue / 100000).toFixed(1)}L</p>
          <p className="text-xs font-semibold text-emerald-600 mt-2 flex items-center gap-1">
            <span>↑</span> +12% vs last month
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-border p-5 shadow-sm hover:shadow-md transition-shadow">
          <p className="text-xs font-bold uppercase tracking-wider text-text-muted mb-1">Total Bookings</p>
          <p className="text-2xl font-black text-navy-950">{MOCK_STATS.totalBookings}</p>
          <p className="text-xs font-semibold text-text-muted mt-2">{MOCK_STATS.activeBookings} active now</p>
        </div>

        <div className="bg-white rounded-2xl border border-border p-5 shadow-sm hover:shadow-md transition-shadow">
          <p className="text-xs font-bold uppercase tracking-wider text-text-muted mb-1">Fleet Size</p>
          <p className="text-2xl font-black text-navy-950">{MOCK_STATS.totalCars}</p>
          <p className="text-xs font-semibold text-emerald-600 mt-2">{MOCK_STATS.totalCars - 4} vehicles available</p>
        </div>

        <div className="bg-white rounded-2xl border border-border p-5 shadow-sm hover:shadow-md transition-shadow">
          <p className="text-xs font-bold uppercase tracking-wider text-text-muted mb-1">Registered Users</p>
          <p className="text-2xl font-black text-navy-950">{MOCK_STATS.totalUsers.toLocaleString()}</p>
          <p className="text-xs font-semibold text-sky-600 mt-2">+86 this month</p>
        </div>
      </div>

      {/* Booking Status Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Active', count: MOCK_STATS.activeBookings, color: 'bg-emerald-500', bg: 'bg-emerald-50 border-emerald-200 text-emerald-900' },
          { label: 'Pending Review', count: MOCK_STATS.pendingBookings, color: 'bg-amber-400', bg: 'bg-amber-50 border-amber-200 text-amber-900' },
          { label: 'Completed', count: MOCK_STATS.completedBookings, color: 'bg-sky-500', bg: 'bg-sky-50 border-sky-200 text-sky-900' },
          { label: 'Cancelled', count: MOCK_STATS.cancelledBookings, color: 'bg-red-400', bg: 'bg-red-50 border-red-200 text-red-900' },
        ].map((item) => (
          <div key={item.label} className={`rounded-2xl border p-4 ${item.bg} space-y-2`}>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${item.color}`} />
              <span className="text-xs font-bold uppercase tracking-wider">{item.label}</span>
            </div>
            <p className="text-3xl font-black">{item.count}</p>
          </div>
        ))}
      </div>

      {/* Revenue Chart + Recent Bookings */}
      <div className="grid lg:grid-cols-3 gap-6">

        {/* Revenue Bar Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-border p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-navy-950">Monthly Revenue Trend</h3>
              <p className="text-xs text-text-muted">Last 6 months</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-text-muted">This Month</p>
              <p className="text-xl font-extrabold text-navy-950">₹{MOCK_STATS.monthlyRevenue.toLocaleString('en-IN')}</p>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="flex items-end justify-between gap-3 h-36">
            {MONTHLY_REVENUE_CHART.map((d, i) => {
              const heightPct = Math.round((d.amount / maxRevenue) * 100)
              const isLast = i === MONTHLY_REVENUE_CHART.length - 1
              return (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                  <p className="text-[10px] font-bold text-navy-950">
                    ₹{(d.amount / 1000).toFixed(0)}k
                  </p>
                  <div className="w-full rounded-t-lg transition-all duration-500 relative overflow-hidden"
                    style={{ height: `${heightPct}%`, background: isLast ? 'linear-gradient(to top, #0A1628, #0EA5E9)' : '#E2E8F0' }}
                  >
                    {isLast && (
                      <div className="absolute inset-0 bg-gradient-to-t from-transparent to-accent/20" />
                    )}
                  </div>
                  <p className="text-[10px] text-text-muted font-bold">{d.month}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Quick Stats Panel */}
        <div className="bg-navy-950 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-28 h-28 bg-accent/10 rounded-full blur-2xl" />
          <div className="relative z-10 space-y-4">
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-widest">Total Earnings</p>
              <p className="text-4xl font-black text-white mt-1">₹{(MOCK_STATS.totalRevenue / 100000).toFixed(1)}L</p>
              <p className="text-xs text-emerald-400 font-semibold mt-1">↑ +12% from last month</p>
            </div>

            <div className="h-px bg-slate-700" />

            {[
              { label: 'Avg. Daily Booking Value', value: '₹11,240' },
              { label: 'Fleet Utilization Rate', value: '82%' },
              { label: 'Customer Satisfaction', value: '4.8 ★' },
              { label: 'Pending Payouts', value: '₹38,500' },
            ].map((stat) => (
              <div key={stat.label} className="flex justify-between text-xs">
                <span className="text-slate-400 font-medium">{stat.label}</span>
                <span className="font-extrabold text-white">{stat.value}</span>
              </div>
            ))}

            <div className="h-px bg-slate-700" />
            <button
              onClick={() => toast.success('Full analytics report — available in Phase 8 integration')}
              className="w-full py-2.5 text-center text-xs font-bold text-accent hover:underline cursor-pointer"
            >
              View Full Analytics Report →
            </button>
          </div>
        </div>
      </div>

      {/* Recent Bookings + Activity Log */}
      <div className="grid lg:grid-cols-2 gap-6">

        {/* Recent Bookings Table */}
        <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-bold text-navy-950">Recent Bookings</h3>
            <button
              onClick={() => { navigate('/owner/manage-bookings'); window.scrollTo(0, 0) }}
              className="text-xs font-bold text-accent hover:underline cursor-pointer"
            >
              View All →
            </button>
          </div>

          <div className="space-y-3">
            {recentBookings.map((b) => (
              <div key={b._id} className="flex items-center justify-between p-3 rounded-xl bg-surface border border-border-light hover:border-accent/30 transition-colors">
                <div className="flex items-center gap-3">
                  <img
                    src={b.car?.image}
                    alt={b.car?.model}
                    className="w-10 h-7 object-contain bg-white rounded p-0.5 border border-border"
                  />
                  <div>
                    <p className="text-xs font-bold text-navy-950">{b.car?.brand} {b.car?.model}</p>
                    <p className="text-[10px] text-text-muted font-mono">{b._id} · {b.pickupDate}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-extrabold text-navy-950">₹{b.totalPrice?.toLocaleString('en-IN')}</p>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getStatusBadge(b.status)}`}>
                    {b.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Log */}
        <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
          <h3 className="text-base font-bold text-navy-950 mb-5">Live Activity Feed</h3>
          <div className="space-y-3">
            {RECENT_ACTIVITY.map((a, i) => (
              <div key={i} className="flex items-start gap-3 text-xs">
                <span className="text-lg shrink-0">{a.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-navy-950 leading-snug">{a.text}</p>
                  <p className="text-[10px] text-text-muted mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Fleet Quick View */}
      <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-bold text-navy-950">Fleet Overview (Top Vehicles)</h3>
          <button
            onClick={() => { navigate('/owner/manage-cars'); window.scrollTo(0, 0) }}
            className="text-xs font-bold text-accent hover:underline cursor-pointer"
          >
            Manage All →
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {featuredCars.slice(0, 4).map((c) => (
            <div key={c._id} className="p-3 rounded-xl bg-surface border border-border space-y-2 hover:border-accent/40 transition-colors">
              <img src={c.image} alt={c.model} className="w-full h-16 object-contain" />
              <div>
                <p className="text-xs font-bold text-navy-950">{c.brand} {c.model}</p>
                <p className="text-[10px] text-text-muted">{c.category} · ₹{c.pricePerDay}/day</p>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${c.isAvailable ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-600 border-red-200'}`}>
                {c.isAvailable ? 'Available' : 'On Trip'}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default Dashboard
