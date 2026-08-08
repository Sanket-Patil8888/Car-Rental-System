import React, { useState } from 'react'
import { openRideBookingsData, featuredCars } from '../../assets/assets'
import { toast } from 'react-hot-toast'

// Compute analytics from mock data
const computeAnalytics = () => {
  const bookings = openRideBookingsData
  const totalRevenue = bookings.reduce((s, b) => s + (b.totalPrice || 0), 0)
  const avgBookingValue = Math.round(totalRevenue / bookings.length)

  const cityRevenue = {}
  bookings.forEach((b) => {
    const city = b.pickupLocation || 'Other'
    cityRevenue[city] = (cityRevenue[city] || 0) + (b.totalPrice || 0)
  })

  const topCities = Object.entries(cityRevenue)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  const carRevenue = {}
  bookings.forEach((b) => {
    const key = b.car ? `${b.car.brand} ${b.car.model}` : 'Unknown'
    carRevenue[key] = (carRevenue[key] || 0) + (b.totalPrice || 0)
  })
  const topCars = Object.entries(carRevenue)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  return { totalRevenue, avgBookingValue, topCities, topCars, bookings }
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug']
const MOCK_MONTHLY = [145000, 168000, 192000, 175000, 215000, 238000, 253820, 284560]
const MOCK_MONTHLY_BOOKINGS = [24, 28, 33, 30, 38, 42, 46, 52]

const Analytics = () => {
  const [period, setPeriod] = useState('monthly')
  const { totalRevenue, avgBookingValue, topCities, topCars } = computeAnalytics()
  const maxMonthly = Math.max(...MOCK_MONTHLY)
  const maxBookings = Math.max(...MOCK_MONTHLY_BOOKINGS)

  const categoryBreakdown = featuredCars.reduce((acc, c) => {
    acc[c.category] = (acc[c.category] || 0) + 1
    return acc
  }, {})

  const categoryColors = {
    'Sedan': 'bg-sky-500',
    'SUV': 'bg-emerald-500',
    'Hatchback': 'bg-violet-500',
    'Luxury': 'bg-amber-500',
    'Electric': 'bg-teal-500',
    'Sports': 'bg-rose-500',
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-navy-950 tracking-tight">Analytics</h1>
          <p className="text-sm text-text-secondary mt-0.5">Revenue trends, booking patterns, and fleet performance</p>
        </div>
        <div className="flex gap-1.5">
          {['monthly', 'quarterly', 'yearly'].map((p) => (
            <button key={p} onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wider cursor-pointer transition-all ${
                period === p ? 'bg-navy-950 text-white shadow' : 'bg-white border border-border text-text-muted hover:text-navy-950'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: `₹${(totalRevenue / 100000).toFixed(1)}L`, sub: '↑ +12% vs last period', color: 'text-emerald-600' },
          { label: 'Avg Booking Value', value: `₹${avgBookingValue.toLocaleString('en-IN')}`, sub: 'Per transaction', color: 'text-text-muted' },
          { label: 'Fleet Utilization', value: '82%', sub: '↑ +5% vs last period', color: 'text-emerald-600' },
          { label: 'Repeat Customers', value: '38%', sub: 'Of total users', color: 'text-sky-600' },
        ].map((k) => (
          <div key={k.label} className="bg-white rounded-2xl border border-border p-5 shadow-sm">
            <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">{k.label}</p>
            <p className="text-2xl font-black text-navy-950 mt-1">{k.value}</p>
            <p className={`text-[11px] font-semibold mt-1.5 ${k.color}`}>{k.sub}</p>
          </div>
        ))}
      </div>

      {/* Revenue & Bookings Charts */}
      <div className="grid lg:grid-cols-2 gap-6">

        {/* Revenue Bar Chart */}
        <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-bold text-navy-950">Monthly Revenue</h3>
              <p className="text-xs text-text-muted">Jan – Aug 2026</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-text-muted">Total</p>
              <p className="text-lg font-black text-navy-950">₹{MOCK_MONTHLY.reduce((s, n) => s + n, 0).toLocaleString('en-IN')}</p>
            </div>
          </div>
          <div className="flex items-end justify-between gap-2 h-44">
            {MOCK_MONTHLY.map((val, i) => {
              const pct = Math.round((val / maxMonthly) * 100)
              const isLatest = i === MOCK_MONTHLY.length - 1
              return (
                <div key={MONTHS[i]} className="flex-1 flex flex-col items-center gap-1.5 group">
                  <div className="text-[9px] font-bold text-navy-950 opacity-0 group-hover:opacity-100 transition-opacity">
                    ₹{(val / 1000).toFixed(0)}k
                  </div>
                  <div
                    className="w-full rounded-t-md transition-all duration-300"
                    style={{
                      height: `${pct}%`,
                      background: isLatest ? 'linear-gradient(to top, #0A1628, #0EA5E9)' : '#E2E8F0',
                    }}
                  />
                  <p className="text-[9px] font-bold text-text-muted">{MONTHS[i]}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Bookings Bar Chart */}
        <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-bold text-navy-950">Monthly Bookings</h3>
              <p className="text-xs text-text-muted">Jan – Aug 2026</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-text-muted">Total</p>
              <p className="text-lg font-black text-navy-950">{MOCK_MONTHLY_BOOKINGS.reduce((s, n) => s + n, 0)}</p>
            </div>
          </div>
          <div className="flex items-end justify-between gap-2 h-44">
            {MOCK_MONTHLY_BOOKINGS.map((val, i) => {
              const pct = Math.round((val / maxBookings) * 100)
              const isLatest = i === MOCK_MONTHLY_BOOKINGS.length - 1
              return (
                <div key={MONTHS[i]} className="flex-1 flex flex-col items-center gap-1.5 group">
                  <div className="text-[9px] font-bold text-navy-950 opacity-0 group-hover:opacity-100 transition-opacity">
                    {val}
                  </div>
                  <div
                    className="w-full rounded-t-md transition-all duration-300"
                    style={{
                      height: `${pct}%`,
                      background: isLatest ? 'linear-gradient(to top, #059669, #34D399)' : '#E2E8F0',
                    }}
                  />
                  <p className="text-[9px] font-bold text-text-muted">{MONTHS[i]}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Top Performing + City Revenue + Category Breakdown */}
      <div className="grid lg:grid-cols-3 gap-6">

        {/* Top Cars */}
        <div className="bg-white rounded-2xl border border-border p-5 shadow-sm">
          <h3 className="text-sm font-bold text-navy-950 mb-4">Top Performing Cars</h3>
          <div className="space-y-3">
            {topCars.map(([name, rev], i) => {
              const pct = Math.round((rev / topCars[0][1]) * 100)
              return (
                <div key={name}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-bold text-navy-950 truncate max-w-[60%]">#{i + 1} {name}</span>
                    <span className="font-extrabold text-navy-950">₹{(rev / 1000).toFixed(0)}k</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-accent rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* City Revenue */}
        <div className="bg-white rounded-2xl border border-border p-5 shadow-sm">
          <h3 className="text-sm font-bold text-navy-950 mb-4">Revenue by City</h3>
          <div className="space-y-3">
            {topCities.map(([city, rev], i) => {
              const pct = Math.round((rev / topCities[0][1]) * 100)
              return (
                <div key={city}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-bold text-navy-950">📍 {city}</span>
                    <span className="font-extrabold text-navy-950">₹{(rev / 1000).toFixed(0)}k</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-2xl border border-border p-5 shadow-sm">
          <h3 className="text-sm font-bold text-navy-950 mb-4">Fleet by Category</h3>
          <div className="space-y-3">
            {Object.entries(categoryBreakdown).map(([cat, count]) => {
              const pct = Math.round((count / featuredCars.length) * 100)
              return (
                <div key={cat}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${categoryColors[cat] || 'bg-slate-400'}`} />
                      <span className="font-bold text-navy-950">{cat}</span>
                    </div>
                    <span className="font-bold text-text-muted">{count} vehicles ({pct}%)</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all duration-500 ${categoryColors[cat] || 'bg-slate-400'}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Insight Cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          {
            icon: '⚡',
            title: 'Peak Booking Day',
            value: 'Saturday',
            sub: '38% of all weekly bookings happen on Saturdays',
            color: 'bg-amber-50 border-amber-200',
          },
          {
            icon: '🚗',
            title: 'Most Popular Car',
            value: 'Tesla Model 3',
            sub: 'Booked 47 times this month — highest demand',
            color: 'bg-sky-50 border-sky-200',
          },
          {
            icon: '📍',
            title: 'Top Revenue Hub',
            value: 'Mumbai',
            sub: 'Accounts for 31% of total platform revenue',
            color: 'bg-emerald-50 border-emerald-200',
          },
        ].map((card) => (
          <div key={card.title} className={`rounded-2xl border p-5 ${card.color}`}>
            <span className="text-2xl">{card.icon}</span>
            <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted mt-2">{card.title}</p>
            <p className="text-lg font-black text-navy-950 mt-0.5">{card.value}</p>
            <p className="text-xs text-text-secondary mt-1">{card.sub}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Analytics
