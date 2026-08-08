import React, { useState } from 'react'
import { assets, cityList } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'

const Hero = () => {
  const navigate = useNavigate()
  const [pickupLocation, setPickupLocation] = useState('')
  const [dropLocation, setDropLocation] = useState('')
  const [pickupDate, setPickupDate] = useState('')
  const [returnDate, setReturnDate] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (!pickupLocation) {
      toast.error('Please select a pickup location')
      return
    }
    if (!pickupDate || !returnDate) {
      toast.error('Please select pickup and return dates')
      return
    }
    if (new Date(returnDate) <= new Date(pickupDate)) {
      toast.error('Return date must be after pickup date')
      return
    }
    navigate('/cars')
  }

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-b from-surface via-white to-white overflow-hidden">
      {/* Background Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#0F172A_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-light text-accent-dark text-xs font-semibold uppercase tracking-wider mb-6 border border-sky-200">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Open-Source Car Rental Platform
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-navy-950 tracking-tight leading-[1.15]">
            Rent the right car. <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-accent-dark via-accent to-sky-400 bg-clip-text text-transparent">
              Drive without the hassle.
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="mt-6 text-lg sm:text-xl text-text-secondary leading-relaxed max-w-2xl mx-auto font-normal">
            An open-source, flexible car rental platform for discovering, booking, and managing vehicles effortlessly.
          </p>
        </div>

        {/* Primary Booking & Search Panel */}
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl border border-border p-4 sm:p-6 md:p-8">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Pickup Location */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted">
                  Pickup Location
                </label>
                <select
                  value={pickupLocation}
                  onChange={(e) => {
                    setPickupLocation(e.target.value)
                    if (!dropLocation) setDropLocation(e.target.value)
                  }}
                  className="w-full px-3.5 py-3 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                  required
                >
                  <option value="">Select location</option>
                  {cityList.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              {/* Drop-off Location */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted">
                  Drop-off Location
                </label>
                <select
                  value={dropLocation}
                  onChange={(e) => setDropLocation(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                >
                  <option value="">Same as pickup</option>
                  {cityList.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              {/* Pickup Date */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted">
                  Pickup Date
                </label>
                <input
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-3.5 py-3 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                  required
                />
              </div>

              {/* Return Date */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted">
                  Return Date
                </label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  min={pickupDate || new Date().toISOString().split('T')[0]}
                  className="w-full px-3.5 py-3 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
            </div>

            {/* Search Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-4 bg-navy-950 hover:bg-navy-900 text-white font-semibold text-base rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Search Available Cars
              </button>
            </div>
          </form>
        </div>

        {/* Hero Car Showcase Image */}
        <div className="mt-12 md:mt-16 text-center">
          <img
            src={assets.main_car}
            alt="OpenRide Featured Vehicle"
            className="max-w-3xl w-full mx-auto h-auto object-contain drop-shadow-2xl hover:scale-[1.01] transition-transform duration-500"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
