import React, { useState, useMemo } from 'react'
import { useAppContext } from '../context/AppContext'
import { featuredCars, assets } from '../assets/assets'
import { toast } from 'react-hot-toast'
import { useNavigate, Link } from 'react-router-dom'
import UserProfile from '../components/UserProfile'
import CarCard from '../components/CarCard'

const CustomerDashboard = () => {
  const {
    user,
    userBookings,
    cancelBooking,
    favorites,
    toggleFavorite,
    notifications,
    markNotificationRead,
    openAuthModal,
  } = useAppContext()
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState('overview') // 'overview' | 'rentals' | 'history' | 'favorites' | 'payments' | 'reviews' | 'profile'
  const [showNotificationsPopover, setShowNotificationsPopover] = useState(false)
  const [showReviewModal, setShowReviewModal] = useState(false)
  const [reviewCarId, setReviewCarId] = useState('')
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewComment, setReviewComment] = useState('')

  // Filter Bookings
  const activeAndUpcomingBookings = useMemo(() => {
    return userBookings.filter((b) => b.status === 'active' || b.status === 'confirmed')
  }, [userBookings])

  const completedBookings = useMemo(() => {
    return userBookings.filter((b) => b.status === 'completed')
  }, [userBookings])

  // Saved Cars
  const favoriteCarObjects = useMemo(() => {
    return featuredCars.filter((c) => favorites.includes(c._id))
  }, [favorites])

  // Unread Notification Count
  const unreadNotifCount = useMemo(() => {
    return notifications.filter((n) => !n.read).length
  }, [notifications])

  // Mock User Reviews State
  const [myReviews, setMyReviews] = useState([
    {
      id: 'rev_1',
      car: featuredCars[0], // Tesla Model 3
      rating: 5,
      date: 'July 2026',
      comment: 'Super smooth EV experience! Pickup at Pune Airport was instantaneous.',
    },
    {
      id: 'rev_2',
      car: featuredCars[2], // Hyundai Creta
      rating: 4.8,
      date: 'June 2026',
      comment: 'Comfortable family SUV, very clean interior and great mileage.',
    },
  ])

  const handleAddReviewSubmit = (e) => {
    e.preventDefault()
    if (!reviewComment) {
      toast.error('Please write a comment for your review')
      return
    }
    const targetCar = featuredCars.find((c) => c._id === reviewCarId) || featuredCars[0]
    const newRev = {
      id: `rev_${Date.now()}`,
      car: targetCar,
      rating: Number(reviewRating),
      date: 'Just now',
      comment: reviewComment,
    }
    setMyReviews([newRev, ...myReviews])
    setShowReviewModal(false)
    setReviewComment('')
    toast.success('Thank you! Your vehicle review has been published.')
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-surface pt-32 pb-20 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl border border-border p-10 max-w-md w-full text-center space-y-4 shadow-xl">
          <div className="w-16 h-16 rounded-full bg-navy-950 text-white flex items-center justify-center mx-auto text-2xl font-bold">
            🔒
          </div>
          <h2 className="text-2xl font-extrabold text-navy-950">Customer Dashboard</h2>
          <p className="text-xs text-text-secondary">
            Please log in to your OpenRide account to access your rentals, reward points, and saved vehicles.
          </p>
          <button
            onClick={() => openAuthModal('login')}
            className="w-full py-3 bg-navy-950 hover:bg-navy-900 text-white font-bold text-xs rounded-xl shadow cursor-pointer transition-all"
          >
            Sign In Now
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-surface pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Card: User Info & Notification Bell */}
        <div className="bg-white rounded-2xl border border-border p-6 shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative">
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={user.image || assets.user_profile}
                alt={user.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-accent/30 shadow"
              />
              <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 text-white text-[10px] font-extrabold rounded-full flex items-center justify-center border-2 border-white">
                ✓
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold text-navy-950">{user.name || 'Sanket Patil'}</h1>
                <span className="px-2.5 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-black rounded-md uppercase tracking-wider">
                  Gold Member
                </span>
              </div>
              <p className="text-xs text-text-secondary mt-0.5">{user.email} • {user.phone || '+91 98765 43210'}</p>
              <div className="flex items-center gap-3 text-xs text-text-muted mt-1.5 font-medium">
                <span>📍 Pune, MH</span>
                <span>•</span>
                <span className="text-emerald-600 font-bold">1,450 OpenRide Rewards Pts</span>
              </div>
            </div>
          </div>

          {/* Right Action: Notification Bell & Quick Book */}
          <div className="flex items-center gap-3">
            
            {/* Notification Bell Dropdown Trigger */}
            <div className="relative">
              <button
                onClick={() => setShowNotificationsPopover(!showNotificationsPopover)}
                className="p-3 bg-surface hover:bg-slate-100 border border-border rounded-xl text-navy-950 relative transition-colors cursor-pointer"
                title="Notifications"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {unreadNotifCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {unreadNotifCount}
                  </span>
                )}
              </button>

              {/* Notification Popover Panel */}
              {showNotificationsPopover && (
                <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-border p-4 z-50 animate-fadeIn space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-border">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-navy-950">Notifications Center</h4>
                    <span className="text-[10px] text-text-muted">{unreadNotifCount} unread</span>
                  </div>

                  <div className="space-y-2 max-h-72 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => markNotificationRead(n.id)}
                        className={`p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                          n.read ? 'bg-surface border-border-light text-text-secondary' : 'bg-sky-50/70 border-sky-200 text-navy-950 font-medium'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-navy-950">{n.title}</span>
                          <span className="text-[10px] text-text-muted">{n.time}</span>
                        </div>
                        <p className="text-[11px] leading-relaxed">{n.message}</p>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setShowNotificationsPopover(false)}
                    className="w-full text-center text-xs font-bold text-accent hover:underline pt-1 block"
                  >
                    Close Panel
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => navigate('/cars')}
              className="px-5 py-3 bg-navy-950 hover:bg-navy-900 text-white font-bold text-xs rounded-xl shadow cursor-pointer transition-all flex items-center gap-2"
            >
              <span>+ Book a Car</span>
            </button>
          </div>

        </div>

        {/* Sub-Navigation Tabs Bar */}
        <div className="bg-white rounded-2xl border border-border p-2 shadow-sm mb-8 overflow-x-auto">
          <div className="flex items-center gap-1.5 min-w-max">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'overview'
                  ? 'bg-navy-950 text-white shadow-sm'
                  : 'text-text-muted hover:text-navy-950 hover:bg-slate-100'
              }`}
            >
              <span>📊</span> Overview
            </button>

            <button
              onClick={() => setActiveTab('rentals')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'rentals'
                  ? 'bg-navy-950 text-white shadow-sm'
                  : 'text-text-muted hover:text-navy-950 hover:bg-slate-100'
              }`}
            >
              <span>🚗</span> Active & Upcoming ({activeAndUpcomingBookings.length})
            </button>

            <button
              onClick={() => setActiveTab('history')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'history'
                  ? 'bg-navy-950 text-white shadow-sm'
                  : 'text-text-muted hover:text-navy-950 hover:bg-slate-100'
              }`}
            >
              <span>📋</span> Booking History
            </button>

            <button
              onClick={() => setActiveTab('favorites')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'favorites'
                  ? 'bg-navy-950 text-white shadow-sm'
                  : 'text-text-muted hover:text-navy-950 hover:bg-slate-100'
              }`}
            >
              <span>🔖</span> Saved Cars ({favorites.length})
            </button>

            <button
              onClick={() => setActiveTab('payments')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'payments'
                  ? 'bg-navy-950 text-white shadow-sm'
                  : 'text-text-muted hover:text-navy-950 hover:bg-slate-100'
              }`}
            >
              <span>💳</span> Payments & Wallet
            </button>

            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'reviews'
                  ? 'bg-navy-950 text-white shadow-sm'
                  : 'text-text-muted hover:text-navy-950 hover:bg-slate-100'
              }`}
            >
              <span>💬</span> My Reviews ({myReviews.length})
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'profile'
                  ? 'bg-navy-950 text-white shadow-sm'
                  : 'text-text-muted hover:text-navy-950 hover:bg-slate-100'
              }`}
            >
              <span>👤</span> Profile & Settings
            </button>
          </div>
        </div>

        {/* TAB CONTENTS */}

        {/* 1. OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Metric KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-border shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-text-muted block mb-1">
                  Active Rentals
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="text-3xl font-black text-navy-950">{activeAndUpcomingBookings.length}</span>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">Live</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-border shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-text-muted block mb-1">
                  Total Completed Trips
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="text-3xl font-black text-navy-950">{completedBookings.length + 6}</span>
                  <span className="text-xs font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded-md">+2 this month</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-border shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-text-muted block mb-1">
                  Saved Favorites
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="text-3xl font-black text-navy-950">{favorites.length}</span>
                  <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">Wishlist</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-border shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-text-muted block mb-1">
                  Rewards Cash Balance
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="text-3xl font-black text-accent">₹1,450</span>
                  <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-md">Ready</span>
                </div>
              </div>
            </div>

            {/* Active Rental Featured Card */}
            {activeAndUpcomingBookings.length > 0 && (
              <div className="bg-gradient-to-r from-navy-950 via-slate-900 to-navy-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
                <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
                
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold rounded-lg">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      Active Trip in Progress
                    </div>

                    <div>
                      <span className="text-xs font-mono font-bold text-accent">Booking Ref: {activeAndUpcomingBookings[0]._id}</span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                        {activeAndUpcomingBookings[0].car?.brand} {activeAndUpcomingBookings[0].car?.model}
                      </h2>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                      <div>
                        <span className="text-slate-400 block">Pickup Location</span>
                        <span className="font-bold text-white">{activeAndUpcomingBookings[0].pickupLocation}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Drop Location</span>
                        <span className="font-bold text-white">{activeAndUpcomingBookings[0].dropLocation || activeAndUpcomingBookings[0].pickupLocation}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Return Date</span>
                        <span className="font-bold text-emerald-400">{activeAndUpcomingBookings[0].returnDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      onClick={() => toast.success('Keyless Bluetooth Unlock command sent to vehicle!')}
                      className="px-5 py-3 bg-accent hover:bg-accent-dark text-white font-bold text-xs rounded-xl shadow cursor-pointer transition-all"
                    >
                      🔑 Keyless Unlock
                    </button>
                    <button
                      onClick={() => toast.success('Extend rental request submitted to host')}
                      className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl border border-white/20 cursor-pointer transition-all"
                    >
                      Extend Rental
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Shortcuts */}
            <div className="bg-white rounded-2xl border border-border p-6 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-navy-950">Quick Actions & Support</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <button
                  onClick={() => navigate('/cars')}
                  className="p-4 rounded-xl bg-surface hover:bg-slate-100 border border-border text-left transition-all cursor-pointer space-y-1"
                >
                  <span className="text-xl block">🚘</span>
                  <span className="text-xs font-bold text-navy-950 block">Book New Car</span>
                  <span className="text-[10px] text-text-muted">Explore 100+ vehicles</span>
                </button>

                <button
                  onClick={() => setActiveTab('payments')}
                  className="p-4 rounded-xl bg-surface hover:bg-slate-100 border border-border text-left transition-all cursor-pointer space-y-1"
                >
                  <span className="text-xl block">📄</span>
                  <span className="text-xs font-bold text-navy-950 block">Invoices & Receipts</span>
                  <span className="text-[10px] text-text-muted">Download tax invoices</span>
                </button>

                <button
                  onClick={() => setActiveTab('profile')}
                  className="p-4 rounded-xl bg-surface hover:bg-slate-100 border border-border text-left transition-all cursor-pointer space-y-1"
                >
                  <span className="text-xl block">🛡️</span>
                  <span className="text-xs font-bold text-navy-950 block">Driving Verification</span>
                  <span className="text-[10px] text-text-muted">DL & ID Status</span>
                </button>

                <button
                  onClick={() => toast.success('Calling 24/7 Roadside Assistance: 1800-OPENRIDE')}
                  className="p-4 rounded-xl bg-surface hover:bg-slate-100 border border-border text-left transition-all cursor-pointer space-y-1"
                >
                  <span className="text-xl block">📞</span>
                  <span className="text-xs font-bold text-navy-950 block">Roadside Assistance</span>
                  <span className="text-[10px] text-text-muted">24/7 Helpline</span>
                </button>
              </div>
            </div>

          </div>
        )}

        {/* 2. ACTIVE & UPCOMING RENTALS TAB */}
        {activeTab === 'rentals' && (
          <div className="space-y-4 animate-fadeIn">
            <h3 className="text-lg font-bold text-navy-950">Active & Upcoming Reservations</h3>
            
            {activeAndUpcomingBookings.length > 0 ? (
              activeAndUpcomingBookings.map((b) => (
                <div key={b._id} className="bg-white rounded-2xl border border-border p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-border-light text-xs">
                    <span className="font-mono font-bold text-navy-950">Ref: {b._id}</span>
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg border border-emerald-200">
                      ⚡ Confirmed Reservation
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                    <div className="md:col-span-1 flex items-center gap-3">
                      <img src={b.car?.image || assets.main_car} alt="" className="w-24 h-16 object-contain bg-surface rounded-lg p-1 border" />
                      <div>
                        <h4 className="font-bold text-navy-950 text-sm">{b.car?.brand} {b.car?.model}</h4>
                        <p className="text-xs text-text-muted">{b.car?.category}</p>
                      </div>
                    </div>

                    <div className="md:col-span-2 grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-text-muted block">Pickup Hub</span>
                        <span className="font-bold text-navy-950">{b.pickupLocation}</span>
                        <span className="text-[10px] text-text-muted block mt-0.5">📅 {b.pickupDate}</span>
                      </div>
                      <div>
                        <span className="text-text-muted block">Return Hub</span>
                        <span className="font-bold text-navy-950">{b.dropLocation || b.pickupLocation}</span>
                        <span className="text-[10px] text-text-muted block mt-0.5">📅 {b.returnDate}</span>
                      </div>
                    </div>

                    <div className="md:col-span-1 text-right space-y-2">
                      <span className="text-xl font-extrabold text-navy-950 block">₹{b.totalPrice?.toLocaleString('en-IN') || b.price}</span>
                      <button
                        onClick={() => cancelBooking(b._id)}
                        className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold rounded-lg border border-red-200 cursor-pointer"
                      >
                        Cancel Booking
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-2xl border border-border p-12 text-center text-xs text-text-secondary">
                No active or upcoming reservations right now.
              </div>
            )}
          </div>
        )}

        {/* 3. BOOKING HISTORY TAB */}
        {activeTab === 'history' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-navy-950">Rental History & Past Trips</h3>
              <button
                onClick={() => {
                  if (completedBookings.length > 0) setReviewCarId(completedBookings[0].car?._id || 'car_001')
                  setShowReviewModal(true)
                }}
                className="px-4 py-2 bg-navy-950 text-white text-xs font-bold rounded-xl cursor-pointer shadow"
              >
                + Write Vehicle Review
              </button>
            </div>

            {userBookings.map((b) => (
              <div key={b._id} className="bg-white rounded-2xl border border-border p-5 shadow-sm space-y-3 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-border-light">
                  <span className="font-mono font-bold text-navy-950">Ref: {b._id}</span>
                  <span className="capitalize font-bold text-text-muted">{b.status}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-navy-950 text-sm">{b.car?.brand} {b.car?.model}</h4>
                    <p className="text-text-muted">{b.pickupLocation} ({b.pickupDate} to {b.returnDate})</p>
                  </div>
                  <span className="text-base font-extrabold text-navy-950">₹{b.totalPrice?.toLocaleString('en-IN') || b.price}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 4. SAVED FAVORITES TAB */}
        {activeTab === 'favorites' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-lg font-bold text-navy-950">Your Saved Wishlist Vehicles ({favoriteCarObjects.length})</h3>
            
            {favoriteCarObjects.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteCarObjects.map((fCar) => (
                  <CarCard key={fCar._id} car={fCar} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-border p-12 text-center text-xs text-text-secondary">
                No saved cars yet. Click the heart icon on any vehicle card to save it!
              </div>
            )}
          </div>
        )}

        {/* 5. PAYMENTS & WALLET TAB */}
        {activeTab === 'payments' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Saved Methods */}
              <div className="bg-white rounded-2xl border border-border p-6 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-navy-950">Saved Payment Methods</h3>
                
                <div className="p-3.5 rounded-xl bg-surface border border-border flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">💳</span>
                    <div>
                      <span className="font-bold text-navy-950 block">HDFC Credit Card</span>
                      <span className="text-text-muted">**** **** **** 4242 (Expires 12/28)</span>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded">Default</span>
                </div>

                <div className="p-3.5 rounded-xl bg-surface border border-border flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">⚡</span>
                    <div>
                      <span className="font-bold text-navy-950 block">BHIM UPI</span>
                      <span className="text-text-muted">sanket@upi</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => toast.success('Payment method added successfully')}
                  className="w-full py-2.5 border border-dashed border-border hover:bg-slate-50 text-navy-950 font-bold text-xs rounded-xl cursor-pointer transition-colors"
                >
                  + Add New Card / UPI
                </button>
              </div>

              {/* Security Deposit Logs */}
              <div className="bg-white rounded-2xl border border-border p-6 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-navy-950">Security Deposit Refund Log</h3>
                
                <div className="p-3 rounded-xl bg-surface border border-border-light text-xs space-y-1">
                  <div className="flex justify-between font-bold text-navy-950">
                    <span>Trip OR-2026-7520</span>
                    <span className="text-emerald-600">₹5,000 Refunded</span>
                  </div>
                  <p className="text-[10px] text-text-muted">Processed on July 13, 2026 via HDFC Card ending 4242</p>
                </div>

                <div className="p-3 rounded-xl bg-surface border border-border-light text-xs space-y-1">
                  <div className="flex justify-between font-bold text-navy-950">
                    <span>Trip OR-2026-9041</span>
                    <span className="text-amber-600">₹5,000 On Hold</span>
                  </div>
                  <p className="text-[10px] text-text-muted">Active trip security deposit, held during trip duration</p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 6. MY REVIEWS TAB */}
        {activeTab === 'reviews' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-navy-950">Published Vehicle Reviews ({myReviews.length})</h3>
              <button
                onClick={() => {
                  setReviewCarId(featuredCars[0]._id)
                  setShowReviewModal(true)
                }}
                className="px-4 py-2 bg-navy-950 text-white text-xs font-bold rounded-xl cursor-pointer shadow"
              >
                + Write Review
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myReviews.map((r) => (
                <div key={r.id} className="bg-white rounded-2xl border border-border p-5 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={r.car.image} alt={r.car.model} className="w-12 h-9 object-contain bg-surface p-1 rounded border" />
                      <div>
                        <h4 className="font-bold text-navy-950 text-xs">{r.car.brand} {r.car.model}</h4>
                        <span className="text-[10px] text-text-muted">{r.date}</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-amber-500">★ {r.rating}</span>
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed italic">"{r.comment}"</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. PROFILE & SECURITY TAB */}
        {activeTab === 'profile' && (
          <div className="animate-fadeIn">
            <UserProfile />
          </div>
        )}

      </div>

      {/* Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/70 backdrop-blur-sm">
          <div className="bg-white rounded-2xl border border-border max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-border">
              <h3 className="text-base font-bold text-navy-950">Write Vehicle Review</h3>
              <button onClick={() => setShowReviewModal(false)} className="text-text-muted hover:text-navy-950 text-sm">✕</button>
            </div>

            <form onSubmit={handleAddReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-text-muted mb-1">Select Car</label>
                <select
                  value={reviewCarId}
                  onChange={(e) => setReviewCarId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-surface text-navy-950 text-xs font-bold"
                >
                  {featuredCars.map((c) => (
                    <option key={c._id} value={c._id}>{c.brand} {c.model}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-muted mb-1">Rating (1 to 5 Stars)</label>
                <select
                  value={reviewRating}
                  onChange={(e) => setReviewRating(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-surface text-navy-950 text-xs font-bold"
                >
                  <option value={5}>5 ★ - Excellent</option>
                  <option value={4}>4 ★ - Very Good</option>
                  <option value={3}>3 ★ - Average</option>
                  <option value={2}>2 ★ - Below Average</option>
                  <option value={1}>1 ★ - Poor</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-muted mb-1">Your Review Comment</label>
                <textarea
                  required
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share your driving experience, vehicle condition, and host service..."
                  className="w-full px-3 py-2 rounded-lg border border-border bg-surface text-navy-950 text-xs outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-border">
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="px-4 py-2 border border-border text-navy-950 text-xs font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-navy-950 text-white text-xs font-bold rounded-xl shadow"
                >
                  Publish Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}

export default CustomerDashboard
