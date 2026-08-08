import React, { useState, useEffect, useMemo } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { featuredCars, assets, cityList } from '../assets/assets'
import { useAppContext } from '../context/AppContext'
import CarCard from '../components/CarCard'
import CheckoutModal from '../components/CheckoutModal'
import { toast } from 'react-hot-toast'

const CarDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { cars: contextCars, currency, setShowLogin, user } = useAppContext()

  // Resolve target car
  const allCars = useMemo(() => {
    return contextCars && contextCars.length > 0 ? contextCars : featuredCars
  }, [contextCars])

  const car = useMemo(() => {
    return allCars.find((c) => c._id === id) || featuredCars[0]
  }, [allCars, id])

  // Image Gallery State
  const galleryImages = useMemo(() => {
    // Generate gallery thumbnails from car image & variations
    return [
      car.image,
      assets.banner_car_image,
      assets.main_car,
      assets.car_image1,
    ]
  }, [car])

  const [activeImageIndex, setActiveImageIndex] = useState(0)

  // Booking CTA Panel Form State
  const [pickupLocation, setPickupLocation] = useState(car.location || 'Pune')
  const [dropLocation, setDropLocation] = useState(car.location || 'Pune')
  const [pickupDate, setPickupDate] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [withInsurance, setWithInsurance] = useState(true)

  // Calculated Days & Price Breakdown
  const daysCount = useMemo(() => {
    if (!pickupDate || !returnDate) return 1
    const diff = new Date(returnDate) - new Date(pickupDate)
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24))
    return days > 0 ? days : 1
  }, [pickupDate, returnDate])

  const priceBreakdown = useMemo(() => {
    const baseRate = car.pricePerDay * daysCount
    const insuranceFee = withInsurance ? 350 * daysCount : 0
    const oneWayFee = pickupLocation !== dropLocation ? 850 : 0
    const subtotal = baseRate + insuranceFee + oneWayFee
    const tax = Math.round(subtotal * 0.05)
    const securityDeposit = 5000
    const total = subtotal + tax

    return {
      days: daysCount,
      baseRate,
      insuranceFee,
      oneWayFee,
      tax,
      securityDeposit,
      total,
    }
  }, [car, daysCount, withInsurance, pickupLocation, dropLocation])

  const [showCheckout, setShowCheckout] = useState(false)

  const handleBookingClick = (e) => {
    e.preventDefault()
    if (!pickupDate || !returnDate) {
      toast.error('Please select pickup and return dates')
      return
    }
    if (new Date(returnDate) <= new Date(pickupDate)) {
      toast.error('Return date must be after pickup date')
      return
    }
    if (!user) {
      toast.error('Please log in to proceed with booking')
      setShowLogin(true)
      return
    }

    setShowCheckout(true)
  }

  // Similar vehicles for recommendation bottom grid
  const similarCars = useMemo(() => {
    return allCars
      .filter((c) => c._id !== car._id && (c.category === car.category || c.fuel_type === car.fuel_type))
      .slice(0, 3)
  }, [allCars, car])

  // Mock Reviews Data
  const reviewsList = [
    {
      id: 1,
      name: 'Rohan Deshmukh',
      rating: 5,
      date: 'January 2026',
      avatar: assets.testimonial_image_1,
      comment: `Rented the ${car.brand} ${car.model} for a weekend trip to Mahabaleshwar. The car was spotless, smooth performance, and pickup was seamless!`,
    },
    {
      id: 2,
      name: 'Sneha Kapoor',
      rating: 4.8,
      date: 'December 2025',
      avatar: assets.testimonial_image_2,
      comment: 'Excellent condition and great fuel efficiency. OpenRide service was prompt and hassle-free. Will book again!',
    },
    {
      id: 3,
      name: 'Amit Varma',
      rating: 4.5,
      date: 'November 2025',
      avatar: assets.testimonial_image_1,
      comment: 'Super easy booking process and transparent pricing with no hidden charges. Highly recommended!',
    },
  ]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  return (
    <div className="min-h-screen bg-surface pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Back Navigation */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-xs font-bold text-text-secondary hover:text-navy-950 transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Car Listings
          </button>
          
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <Link to="/" className="hover:text-navy-950">Home</Link>
            <span>/</span>
            <Link to="/cars" className="hover:text-navy-950">Cars</Link>
            <span>/</span>
            <span className="text-navy-950 font-semibold">{car.brand} {car.model}</span>
          </div>
        </div>

        {/* Main Grid: Left Vehicle Info & Gallery | Right Booking CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* LEFT 2 COLUMNS: Image Gallery, Specs, Description, Features, Reviews */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Image Gallery */}
            <div className="bg-white rounded-2xl border border-border p-4 shadow-sm space-y-4">
              {/* Primary Image Display */}
              <div className="relative aspect-[16/9] bg-surface rounded-xl overflow-hidden flex items-center justify-center p-6 border border-border-light">
                <img
                  src={galleryImages[activeImageIndex]}
                  alt={`${car.brand} ${car.model}`}
                  className="max-h-80 w-auto object-contain hover:scale-105 transition-transform duration-500"
                />

                {/* Status Badges */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold rounded-lg shadow-sm">
                    ⚡ Available Now
                  </span>
                  <span className="px-3 py-1 bg-navy-950 text-white text-xs font-bold rounded-lg shadow-sm">
                    {car.category}
                  </span>
                </div>
              </div>

              {/* Thumbnails Row */}
              <div className="grid grid-cols-4 gap-3">
                {galleryImages.map((imgSrc, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`aspect-[16/10] bg-surface rounded-lg border p-1 transition-all cursor-pointer overflow-hidden ${
                      activeImageIndex === idx
                        ? 'border-accent ring-2 ring-accent/20'
                        : 'border-border opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={imgSrc} alt="Thumbnail" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            </div>

            {/* Vehicle Title & Specs Header */}
            <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border-light">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-accent-dark">{car.brand}</p>
                  <h1 className="text-3xl font-extrabold text-navy-950">{car.model} ({car.year || 2024})</h1>
                  <div className="flex items-center gap-3 text-xs text-text-secondary mt-1.5">
                    <span className="flex items-center gap-1 font-semibold text-amber-500">
                      ★ {car.rating || 4.8} <span className="text-text-muted font-normal">(42 reviews)</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-text-secondary">
                      📍 {car.location || 'Pune'}
                    </span>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-3xl font-black text-navy-950">₹{car.pricePerDay?.toLocaleString('en-IN')}</span>
                  <span className="text-xs text-text-muted font-medium"> / day</span>
                </div>
              </div>

              {/* Specification Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-6">
                <div className="p-4 rounded-xl bg-surface border border-border text-center">
                  <span className="text-xs text-text-muted uppercase font-bold block mb-1">Seats</span>
                  <span className="text-base font-extrabold text-navy-950">{car.seating_capacity} Seater</span>
                </div>
                <div className="p-4 rounded-xl bg-surface border border-border text-center">
                  <span className="text-xs text-text-muted uppercase font-bold block mb-1">Transmission</span>
                  <span className="text-base font-extrabold text-navy-950">{car.transmission}</span>
                </div>
                <div className="p-4 rounded-xl bg-surface border border-border text-center">
                  <span className="text-xs text-text-muted uppercase font-bold block mb-1">Fuel Type</span>
                  <span className="text-base font-extrabold text-navy-950">{car.fuel_type}</span>
                </div>
                <div className="p-4 rounded-xl bg-surface border border-border text-center">
                  <span className="text-xs text-text-muted uppercase font-bold block mb-1">Air Conditioning</span>
                  <span className="text-base font-extrabold text-navy-950">Dual Zone AC</span>
                </div>
              </div>

              {/* Detailed Specs Table */}
              <div className="space-y-3 pt-2">
                <h3 className="text-base font-bold text-navy-950">Key Vehicle Specifications</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="flex justify-between p-3 rounded-lg bg-surface border border-border-light">
                    <span className="text-text-muted font-medium">Daily Km Limit</span>
                    <span className="font-bold text-navy-950">250 km / day</span>
                  </div>
                  <div className="flex justify-between p-3 rounded-lg bg-surface border border-border-light">
                    <span className="text-text-muted font-medium">Extra Km Rate</span>
                    <span className="font-bold text-navy-950">₹12 / km</span>
                  </div>
                  <div className="flex justify-between p-3 rounded-lg bg-surface border border-border-light">
                    <span className="text-text-muted font-medium">Fuel Policy</span>
                    <span className="font-bold text-navy-950">Full to Full</span>
                  </div>
                  <div className="flex justify-between p-3 rounded-lg bg-surface border border-border-light">
                    <span className="text-text-muted font-medium">Luggage Capacity</span>
                    <span className="font-bold text-navy-950">3 Large Bags</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Description & Features checklist */}
            <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <h3 className="text-lg font-bold text-navy-950 mb-2">About this Vehicle</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {car.description ||
                    `The ${car.brand} ${car.model} offers unmatched comfort, advanced safety features, and exceptional driving dynamics. Perfectly suited for family road trips, business travels, and weekend getaways.`}
                </p>
              </div>

              {/* Included Features */}
              <div>
                <h3 className="text-base font-bold text-navy-950 mb-3">Vehicle Features & Amenities</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    '360° Camera',
                    'Bluetooth & CarPlay',
                    'GPS Navigation',
                    'Heated Leather Seats',
                    'Rear Parking Sensors',
                    'Adaptive Cruise Control',
                    'Panoramic Sunroof',
                    'Wireless Phone Charger',
                    'Auto Emergency Braking',
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-navy-950 p-2.5 rounded-lg bg-surface border border-border-light">
                      <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Rating & Reviews Section */}
            <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-border-light">
                <h3 className="text-lg font-bold text-navy-950">Ratings & Customer Reviews</h3>
                <span className="px-3 py-1 bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold rounded-lg">
                  4.8 ★ out of 5
                </span>
              </div>

              {/* Review Items */}
              <div className="space-y-4">
                {reviewsList.map((rev) => (
                  <div key={rev.id} className="p-4 rounded-xl bg-surface border border-border space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img src={rev.avatar} alt={rev.name} className="w-9 h-9 rounded-full object-cover border border-border" />
                        <div>
                          <h4 className="text-xs font-bold text-navy-950">{rev.name}</h4>
                          <span className="text-[10px] text-text-muted">{rev.date}</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-amber-500">★ {rev.rating}</span>
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed italic">
                      "{rev.comment}"
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: BOOKING CTA PANEL */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-border p-6 shadow-xl sticky top-24 space-y-5">
              
              <div className="pb-4 border-b border-border-light">
                <span className="text-xs font-bold uppercase tracking-wider text-text-muted block mb-1">
                  Rental Rate
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-navy-950">₹{car.pricePerDay?.toLocaleString('en-IN')}</span>
                  <span className="text-xs text-text-muted font-medium">/ day</span>
                </div>
              </div>

              <form onSubmit={handleBookingClick} className="space-y-4">
                
                {/* Pickup Location */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                    Pickup Location
                  </label>
                  <select
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-navy-950 text-xs font-bold outline-none"
                  >
                    {cityList.map((city) => (
                      <option key={city} value={city}>
                        {city} Hub / Airport
                      </option>
                    ))}
                  </select>
                </div>

                {/* Drop Location */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                    Drop-off Location
                  </label>
                  <select
                    value={dropLocation}
                    onChange={(e) => setDropLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-navy-950 text-xs font-bold outline-none"
                  >
                    {cityList.map((city) => (
                      <option key={city} value={city}>
                        {city} Hub / Airport
                      </option>
                    ))}
                  </select>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1">
                      Pickup Date
                    </label>
                    <input
                      type="date"
                      required
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-2.5 py-2 rounded-lg border border-border bg-surface text-navy-950 text-xs font-semibold outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1">
                      Return Date
                    </label>
                    <input
                      type="date"
                      required
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      min={pickupDate || new Date().toISOString().split('T')[0]}
                      className="w-full px-2.5 py-2 rounded-lg border border-border bg-surface text-navy-950 text-xs font-semibold outline-none"
                    />
                  </div>
                </div>

                {/* Add Insurance toggle */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-surface border border-border">
                  <div>
                    <span className="text-xs font-bold text-navy-950 block">Full Coverage Protection</span>
                    <span className="text-[10px] text-text-muted">Zero deductible insurance</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={withInsurance}
                    onChange={(e) => setWithInsurance(e.target.checked)}
                    className="w-4 h-4 text-accent rounded border-border focus:ring-accent"
                  />
                </div>

                {/* Price Breakdown Calculation */}
                <div className="pt-3 border-t border-border-light space-y-2 text-xs">
                  <div className="flex justify-between text-text-secondary">
                    <span>Base Rental ({priceBreakdown.days} day{priceBreakdown.days > 1 ? 's' : ''})</span>
                    <span className="font-bold text-navy-950">₹{priceBreakdown.baseRate.toLocaleString('en-IN')}</span>
                  </div>
                  {withInsurance && (
                    <div className="flex justify-between text-text-secondary">
                      <span>Full Coverage Insurance</span>
                      <span className="font-bold text-navy-950">₹{priceBreakdown.insuranceFee.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  {priceBreakdown.oneWayFee > 0 && (
                    <div className="flex justify-between text-text-secondary">
                      <span>One-Way Drop Charge</span>
                      <span className="font-bold text-navy-950">₹{priceBreakdown.oneWayFee}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-text-secondary">
                    <span>GST (5%)</span>
                    <span className="font-bold text-navy-950">₹{priceBreakdown.tax}</span>
                  </div>

                  <div className="pt-2 border-t border-border flex items-center justify-between text-sm">
                    <span className="font-extrabold text-navy-950">Total Price</span>
                    <span className="font-black text-accent text-lg">₹{priceBreakdown.total.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-sky-50 border border-sky-200 text-[10px] text-sky-900 space-y-0.5">
                    <p className="font-bold">Refundable Security Deposit: ₹5,000</p>
                    <p className="text-sky-700">Collected at vehicle pickup, refunded immediately upon return.</p>
                  </div>
                </div>

                {/* Primary Booking CTA */}
                <button
                  type="submit"
                  className="w-full py-4 bg-navy-950 hover:bg-navy-900 text-white font-bold text-base rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Book Now</span>
                  <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </form>

              <div className="text-center pt-2">
                <span className="text-[10px] font-semibold text-emerald-600 flex items-center justify-center gap-1">
                  🛡️ Free Cancellation up to 24 hours before pickup
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Section: Similar Vehicles Recommendation */}
        {similarCars.length > 0 && (
          <div className="mt-20 pt-12 border-t border-border-light">
            <h2 className="text-2xl font-bold text-navy-950 mb-6">Similar Vehicles You Might Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarCars.map((sCar) => (
                <CarCard key={sCar._id} car={sCar} />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Multi-Step Checkout Modal */}
      <CheckoutModal
        car={car}
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
      />
    </div>
  )
}

export default CarDetails
