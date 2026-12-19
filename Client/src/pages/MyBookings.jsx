import React, { useState, useMemo } from 'react'
import { useAppContext } from '../context/appContext.js'
import { assets } from '../assets/assets'
import { toast } from 'react-hot-toast'
import { useNavigate, Link } from 'react-router-dom'

const MyBookings = () => {
  const { userBookings, cancelBooking, user, openAuthModal } = useAppContext()
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState('all') // 'all' | 'upcoming' | 'completed' | 'cancelled'
  const [searchTerm, setSearchTerm] = useState('')

  // Filter Bookings by Tab & Search Term
  const filteredBookings = useMemo(() => {
    return userBookings.filter((b) => {
      // Tab filter
      if (activeTab === 'upcoming' && !(b.status === 'confirmed' || b.status === 'active')) return false
      if (activeTab === 'completed' && b.status !== 'completed') return false
      if (activeTab === 'cancelled' && b.status !== 'cancelled') return false

      // Search filter
      if (searchTerm) {
        const q = searchTerm.toLowerCase()
        const matchId = b._id.toLowerCase().includes(q)
        const matchBrand = b.car?.brand?.toLowerCase().includes(q) || false
        const matchModel = b.car?.model?.toLowerCase().includes(q) || false
        const matchLoc = b.pickupLocation?.toLowerCase().includes(q) || false
        if (!matchId && !matchBrand && !matchModel && !matchLoc) return false
      }

      return true
    })
  }, [userBookings, activeTab, searchTerm])

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
      case 'confirmed':
        return (
          <span className="px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold rounded-lg flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Confirmed
          </span>
        )
      case 'completed':
        return (
          <span className="px-3 py-1 bg-sky-50 text-sky-700 border border-sky-200 text-xs font-bold rounded-lg flex items-center gap-1.5">
            <span>✓</span> Completed
          </span>
        )
      case 'cancelled':
        return (
          <span className="px-3 py-1 bg-red-50 text-red-700 border border-red-200 text-xs font-bold rounded-lg flex items-center gap-1.5">
            <span>✕</span> Cancelled
          </span>
        )
      default:
        return (
          <span className="px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold rounded-lg">
            {status}
          </span>
        )
    }
  }

  return (
    <div className="min-h-screen bg-surface pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-light text-accent-dark text-xs font-semibold uppercase tracking-wider mb-2 border border-sky-200">
              Customer Portal
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
              My Bookings & Rental History
            </h1>
            <p className="text-sm text-text-secondary mt-1">
              View and manage your upcoming vehicle reservations, active trips, and invoices.
            </p>
          </div>

          <button
            onClick={() => navigate('/cars')}
            className="px-5 py-2.5 bg-navy-950 hover:bg-navy-900 text-white text-xs font-bold rounded-xl shadow cursor-pointer transition-all flex items-center gap-2"
          >
            <span>+ Book New Vehicle</span>
          </button>
        </div>

        {!user ? (
          /* Not Logged In State */
          <div className="bg-white rounded-2xl border border-border p-12 text-center max-w-md mx-auto shadow-sm space-y-4">
            <div className="w-16 h-16 rounded-full bg-surface border border-border flex items-center justify-center mx-auto text-2xl">
              🔑
            </div>
            <h3 className="text-xl font-bold text-navy-950">Sign In Required</h3>
            <p className="text-xs text-text-secondary">
              Please sign in to view your reservation history and manage active rentals.
            </p>
            <button
              onClick={() => openAuthModal('login')}
              className="px-6 py-3 bg-navy-950 text-white text-xs font-bold rounded-xl cursor-pointer shadow"
            >
              Sign In to OpenRide
            </button>
          </div>
        ) : (
          /* Logged In View */
          <div className="space-y-6">
            
            {/* Top Bar: Tabs & Search Input */}
            <div className="bg-white rounded-2xl border border-border p-3 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              
              {/* Category Filter Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto p-1 bg-surface rounded-xl border border-border">
                <button
                  onClick={() => setActiveTab('all')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'all'
                      ? 'bg-navy-950 text-white shadow-sm'
                      : 'text-text-muted hover:text-navy-950'
                  }`}
                >
                  All ({userBookings.length})
                </button>

                <button
                  onClick={() => setActiveTab('upcoming')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'upcoming'
                      ? 'bg-navy-950 text-white shadow-sm'
                      : 'text-text-muted hover:text-navy-950'
                  }`}
                >
                  Active & Upcoming
                </button>

                <button
                  onClick={() => setActiveTab('completed')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'completed'
                      ? 'bg-navy-950 text-white shadow-sm'
                      : 'text-text-muted hover:text-navy-950'
                  }`}
                >
                  Completed
                </button>

                <button
                  onClick={() => setActiveTab('cancelled')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'cancelled'
                      ? 'bg-navy-950 text-white shadow-sm'
                      : 'text-text-muted hover:text-navy-950'
                  }`}
                >
                  Cancelled
                </button>
              </div>

              {/* Search Filter Input */}
              <div className="relative w-full sm:w-64">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by ID, brand, location..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-surface text-navy-950 text-xs font-medium outline-none"
                />
                <svg className="w-3.5 h-3.5 text-text-muted absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Bookings List Cards */}
            {filteredBookings.length > 0 ? (
              <div className="space-y-4">
                {filteredBookings.map((b) => (
                  <div
                    key={b._id}
                    className="bg-white rounded-2xl border border-border p-6 shadow-sm hover:shadow-md transition-all duration-300 space-y-4"
                  >
                    {/* Top Row: Ref ID, Status, Date Created */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border-light text-xs">
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-extrabold text-navy-950 px-2.5 py-1 bg-surface border border-border rounded-lg">
                          Ref: {b._id}
                        </span>
                        {getStatusBadge(b.status)}
                      </div>

                      <span className="text-text-muted">
                        Booked on {b.createdAt ? new Date(b.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }) : 'August 2026'}
                      </span>
                    </div>

                    {/* Middle Row: Vehicle image, specifications & rental summary */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                      
                      {/* Car Thumbnail */}
                      <div className="md:col-span-1 flex items-center gap-4">
                        <img
                          src={b.car?.image || assets.main_car}
                          alt={b.car?.model}
                          className="w-28 h-20 object-contain bg-surface p-2 rounded-xl border border-border shrink-0"
                        />
                        <div>
                          <p className="text-xs font-bold text-accent-dark uppercase tracking-wider">{b.car?.brand}</p>
                          <h3 className="text-base font-extrabold text-navy-950">{b.car?.model}</h3>
                          <p className="text-xs text-text-muted mt-0.5">{b.car?.category} • {b.car?.transmission}</p>
                        </div>
                      </div>

                      {/* Pickup & Return Trip Details */}
                      <div className="md:col-span-2 grid grid-cols-2 gap-4 text-xs">
                        <div className="p-3 rounded-xl bg-surface border border-border-light">
                          <span className="text-text-muted font-semibold block mb-0.5">Pickup Details</span>
                          <p className="font-bold text-navy-950">{b.pickupLocation}</p>
                          <p className="text-[11px] text-text-secondary mt-0.5">📅 {b.pickupDate}</p>
                        </div>

                        <div className="p-3 rounded-xl bg-surface border border-border-light">
                          <span className="text-text-muted font-semibold block mb-0.5">Drop-off Details</span>
                          <p className="font-bold text-navy-950">{b.dropLocation || b.pickupLocation}</p>
                          <p className="text-[11px] text-text-secondary mt-0.5">📅 {b.returnDate}</p>
                        </div>
                      </div>

                      {/* Price & Actions Right Column */}
                      <div className="md:col-span-1 text-left md:text-right space-y-2">
                        <div>
                          <span className="text-xs text-text-muted font-medium block">Total Price Paid</span>
                          <span className="text-2xl font-black text-navy-950">₹{b.totalPrice?.toLocaleString('en-IN') || b.price}</span>
                        </div>

                        <div className="flex flex-wrap items-center justify-start md:justify-end gap-2 pt-1">
                          {(b.status === 'confirmed' || b.status === 'active') && (
                            <button
                              onClick={() => cancelBooking(b._id)}
                              className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                            >
                              Cancel
                            </button>
                          )}

                          <button
                            onClick={() => toast.success(`Downloading PDF receipt for ${b._id}`)}
                            className="px-3 py-1.5 bg-surface hover:bg-slate-100 text-navy-950 border border-border rounded-lg text-xs font-bold transition-colors cursor-pointer"
                          >
                            Receipt
                          </button>

                          <Link
                            to={`/car-details/${b.car?._id || 'car_001'}`}
                            className="px-3.5 py-1.5 bg-navy-950 hover:bg-navy-900 text-white rounded-lg text-xs font-bold transition-colors"
                          >
                            Details
                          </Link>
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Empty state */
              <div className="bg-white rounded-2xl border border-border p-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-100 text-3xl flex items-center justify-center mx-auto">
                  🚗
                </div>
                <h3 className="text-xl font-bold text-navy-950">No bookings found</h3>
                <p className="text-xs text-text-secondary max-w-sm mx-auto">
                  You don't have any reservations matching this filter. Explore our fleet to book your next trip!
                </p>
                <button
                  onClick={() => navigate('/cars')}
                  className="px-6 py-3 bg-navy-950 text-white text-xs font-bold rounded-xl shadow cursor-pointer"
                >
                  Browse Available Cars
                </button>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  )
}

export default MyBookings
