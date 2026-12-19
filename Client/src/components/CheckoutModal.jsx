import React, { useState } from 'react'
import { useAppContext } from '../context/appContext.js'
import { featuredCars, cityList } from '../assets/assets'
import { toast } from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const CheckoutModal = ({ car: propsCar, isOpen, onClose }) => {
  const { user, addNewBooking, axios } = useAppContext()
  const navigate = useNavigate()

  const car = propsCar || featuredCars[0]

  // Step state: 1: Trip Details, 2: Customer Info, 3: Payment, 4: Confirmation
  const [step, setStep] = useState(1)

  // Step 1: Trip Details State
  const [pickupLoc, setPickupLoc] = useState(car.location || 'Pune')
  const [dropLoc, setDropLoc] = useState(car.location || 'Pune')
  const [pickupDate, setPickupDate] = useState('2026-08-20')
  const [returnDate, setReturnDate] = useState('2026-08-23')
  const [withInsurance, setWithInsurance] = useState(true)
  const [withChildSeat, setWithChildSeat] = useState(false)

  // Step 2: Customer Info State
  const [custName, setCustName] = useState(user?.name || 'Sanket Patil')
  const [custEmail, setCustEmail] = useState(user?.email || 'sanket@example.com')
  const [custPhone, setCustPhone] = useState(user?.phone || '+91 98765 43210')
  const [licenseNo, setLicenseNo] = useState('MH12 2024 0098765')
  const [idDocumentName, setIdDocumentName] = useState('Driving_License_Front.jpg')

  // Step 3: Payment State
  const [paymentMethod, setPaymentMethod] = useState('card') // 'card' | 'upi' | 'netbanking' | 'pickup'
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242')
  const [cardExpiry, setCardExpiry] = useState('12/28')
  const [cardCvc, setCardCvc] = useState('123')
  const [upiId, setUpiId] = useState('sanket@upi')
  const [isProcessing, setIsProcessing] = useState(false)

  // Confirmed Booking Output State
  const [confirmedBookingId, setConfirmedBookingId] = useState('')

  if (!isOpen) return null

  // Calculate pricing
  const daysCount = (() => {
    if (!pickupDate || !returnDate) return 1
    const diff = new Date(returnDate) - new Date(pickupDate)
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24))
    return days > 0 ? days : 1
  })()

  const baseCost = car.pricePerDay * daysCount
  const insuranceCost = withInsurance ? (car.insurance || 200) * daysCount : 0
  const childSeatCost = withChildSeat ? 200 * daysCount : 0
  const oneWayCharge = pickupLoc !== dropLoc ? (car.oneWayDropCharge || 1000) : 0
  const subtotal = baseCost + insuranceCost + childSeatCost + oneWayCharge
  const taxAmount = Math.round(subtotal * 0.05)
  const totalPrice = subtotal + taxAmount

  const handleNextToCustomer = (e) => {
    e.preventDefault()
    if (!pickupDate || !returnDate) {
      toast.error('Please select valid pickup and return dates')
      return
    }
    if (new Date(returnDate) <= new Date(pickupDate)) {
      toast.error('Return date must be after pickup date')
      return
    }
    setStep(2)
  }

  const handleNextToPayment = (e) => {
    e.preventDefault()
    if (!custName || !custEmail || !custPhone || !licenseNo) {
      toast.error('Please fill in all customer details')
      return
    }
    setStep(3)
  }

  const handleCompletePayment = async (e) => {
    e.preventDefault()
    setIsProcessing(true)

    try {
      if (!axios || !car._id) {
        throw new Error('This car is not available for online booking')
      }
      const { data } = await axios.post('/api/bookings/create', {
        car: car._id,
        pickupDate,
        returnDate,
        pickupLocation: pickupLoc,
        dropLocation: dropLoc,
        withInsurance,
        withChildSeat,
      })
      if (!data.success || !data.booking) {
        throw new Error(data.message || 'Booking could not be created')
      }

      const booking = data.booking
      const generatedId = booking._id
      setConfirmedBookingId(generatedId)
      addNewBooking({
        _id: generatedId,
        car,
        pickupLocation: booking.pickupLocation,
        dropLocation: booking.dropLocation,
        pickupDate: booking.pickupDate,
        returnDate: booking.returnDate,
        days: daysCount,
        status: booking.status,
        paymentMethod: paymentMethod === 'card' ? 'Credit Card (Visa)' : paymentMethod === 'upi' ? `UPI (${upiId})` : paymentMethod === 'pickup' ? 'Pay at Pickup' : 'Net Banking',
        rentalCost: booking.rentalCost,
        insuranceCost: booking.insuranceCost,
        taxAmount: booking.taxAmount,
        totalPrice: booking.price,
        securityDeposit: booking.securityDeposit,
        createdAt: booking.createdAt,
      })
      setStep(4)
      toast.success('Booking request created successfully')
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Booking could not be created')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/70 backdrop-blur-md animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-border overflow-hidden max-h-[92vh] flex flex-col"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-surface shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-navy-950 flex items-center justify-center text-white font-black text-sm">
              O
            </div>
            <span className="text-base font-bold text-navy-950">
              OpenRide <span className="text-accent">Checkout</span>
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-text-muted hover:text-navy-950 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Multi-Step Progress Indicator */}
        <div className="px-6 py-3 bg-slate-50 border-b border-border shrink-0">
          <div className="flex items-center justify-between max-w-lg mx-auto text-xs font-bold">
            <div className={`flex items-center gap-1.5 ${step >= 1 ? 'text-accent' : 'text-text-muted'}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${step >= 1 ? 'bg-navy-950 text-white' : 'bg-slate-200'}`}>
                1
              </span>
              <span>Trip Details</span>
            </div>

            <div className={`h-0.5 flex-1 mx-2 ${step >= 2 ? 'bg-navy-950' : 'bg-slate-200'}`} />

            <div className={`flex items-center gap-1.5 ${step >= 2 ? 'text-accent' : 'text-text-muted'}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${step >= 2 ? 'bg-navy-950 text-white' : 'bg-slate-200'}`}>
                2
              </span>
              <span>Customer Info</span>
            </div>

            <div className={`h-0.5 flex-1 mx-2 ${step >= 3 ? 'bg-navy-950' : 'bg-slate-200'}`} />

            <div className={`flex items-center gap-1.5 ${step >= 3 ? 'text-accent' : 'text-text-muted'}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${step >= 3 ? 'bg-navy-950 text-white' : 'bg-slate-200'}`}>
                3
              </span>
              <span>Payment</span>
            </div>

            <div className={`h-0.5 flex-1 mx-2 ${step === 4 ? 'bg-emerald-500' : 'bg-slate-200'}`} />

            <div className={`flex items-center gap-1.5 ${step === 4 ? 'text-emerald-600' : 'text-text-muted'}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${step === 4 ? 'bg-emerald-500 text-white' : 'bg-slate-200'}`}>
                4
              </span>
              <span>Confirmation</span>
            </div>
          </div>
        </div>

        {/* Scrollable Step Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
          
          {/* STEP 1: TRIP DETAILS */}
          {step === 1 && (
            <form onSubmit={handleNextToCustomer} className="space-y-6">
              
              {/* Selected Car Brief Header */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-surface border border-border">
                <img src={car.image} alt={car.model} className="w-24 h-16 object-contain bg-white rounded-lg p-1 border" />
                <div>
                  <h3 className="text-base font-bold text-navy-950">{car.brand} {car.model}</h3>
                  <p className="text-xs text-text-muted">{car.category} • {car.transmission} • {car.fuel_type}</p>
                  <p className="text-sm font-extrabold text-navy-950 mt-1">₹{car.pricePerDay?.toLocaleString('en-IN')} <span className="text-xs font-normal text-text-muted">/ day</span></p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                    Pickup Location
                  </label>
                  <select
                    value={pickupLoc}
                    onChange={(e) => setPickupLoc(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-navy-950 text-xs font-bold outline-none"
                  >
                    {cityList.map((city) => (
                      <option key={city} value={city}>{city} Airport / Main Hub</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                    Drop-off Location
                  </label>
                  <select
                    value={dropLoc}
                    onChange={(e) => setDropLoc(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-navy-950 text-xs font-bold outline-none"
                  >
                    {cityList.map((city) => (
                      <option key={city} value={city}>{city} Airport / Main Hub</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                    Pickup Date
                  </label>
                  <input
                    type="date"
                    required
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-navy-950 text-xs font-bold outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                    Return Date
                  </label>
                  <input
                    type="date"
                    required
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    min={pickupDate || new Date().toISOString().split('T')[0]}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-navy-950 text-xs font-bold outline-none"
                  />
                </div>
              </div>

              {/* Optional Add-ons */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted">Optional Protection & Add-ons</h4>
                
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-surface border border-border">
                  <div>
                    <span className="text-xs font-bold text-navy-950 block">Full Coverage Protection</span>
                    <span className="text-[10px] text-text-muted">Zero collision damage liability (+₹350/day)</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={withInsurance}
                    onChange={(e) => setWithInsurance(e.target.checked)}
                    className="w-4 h-4 text-accent rounded border-border focus:ring-accent cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-surface border border-border">
                  <div>
                    <span className="text-xs font-bold text-navy-950 block">Child Safety Seat</span>
                    <span className="text-[10px] text-text-muted">ISOFIX certified booster seat (+₹200/day)</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={withChildSeat}
                    onChange={(e) => setWithChildSeat(e.target.checked)}
                    className="w-4 h-4 text-accent rounded border-border focus:ring-accent cursor-pointer"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-border flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 bg-navy-950 hover:bg-navy-900 text-white text-xs font-bold rounded-xl shadow cursor-pointer transition-all flex items-center gap-2"
                >
                  <span>Continue to Customer Info</span>
                  <span>→</span>
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: CUSTOMER INFORMATION */}
          {step === 2 && (
            <form onSubmit={handleNextToPayment} className="space-y-5">
              <h3 className="text-lg font-bold text-navy-950">Primary Driver Details</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                    Full Name (As on Driving License)
                  </label>
                  <input
                    type="text"
                    required
                    value={custName}
                    onChange={(e) => setCustName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-navy-950 text-xs font-bold outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={custEmail}
                    onChange={(e) => setCustEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-navy-950 text-xs font-bold outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={custPhone}
                    onChange={(e) => setCustPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-navy-950 text-xs font-bold outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                    Driving License Number
                  </label>
                  <input
                    type="text"
                    required
                    value={licenseNo}
                    onChange={(e) => setLicenseNo(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-navy-950 text-xs font-bold outline-none"
                  />
                </div>
              </div>

              {/* Identity Verification Document Box */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                  ID & Driving License Upload
                </label>
                <div className="p-4 rounded-xl border border-dashed border-border bg-surface text-center space-y-2">
                  <div className="w-8 h-8 rounded-full bg-slate-200 text-navy-950 flex items-center justify-center mx-auto text-xs font-bold">
                    📄
                  </div>
                  <p className="text-xs font-bold text-navy-950">{idDocumentName}</p>
                  <p className="text-[10px] text-text-muted">Verified ID Attached (JPG, PNG, PDF up to 5MB)</p>
                  <label className="inline-block px-3 py-1 bg-white border border-border text-[10px] font-bold text-navy-950 rounded-lg cursor-pointer hover:bg-slate-100 transition-colors">
                    Re-upload Document
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) => {
                        if (e.target.files[0]) setIdDocumentName(e.target.files[0].name)
                      }}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-2.5 border border-border text-navy-950 text-xs font-bold rounded-xl cursor-pointer hover:bg-slate-100"
                >
                  ← Back to Trip Details
                </button>

                <button
                  type="submit"
                  className="px-6 py-3 bg-navy-950 hover:bg-navy-900 text-white text-xs font-bold rounded-xl shadow cursor-pointer transition-all flex items-center gap-2"
                >
                  <span>Proceed to Payment</span>
                  <span>→</span>
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: PAYMENT UI */}
          {step === 3 && (
            <form onSubmit={handleCompletePayment} className="space-y-6">
              
              <div className="flex flex-col md:flex-row gap-6">
                
                {/* Payment Options Left Column */}
                <div className="md:w-7/12 space-y-4">
                  <h3 className="text-lg font-bold text-navy-950">Select Payment Method</h3>

                  {/* Payment Tabs */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                        paymentMethod === 'card'
                          ? 'bg-navy-950 text-white border-navy-950 shadow-sm'
                          : 'bg-surface text-text-secondary border-border hover:bg-slate-100'
                      }`}
                    >
                      <span>💳</span> Credit/Debit Card
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('upi')}
                      className={`p-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                        paymentMethod === 'upi'
                          ? 'bg-navy-950 text-white border-navy-950 shadow-sm'
                          : 'bg-surface text-text-secondary border-border hover:bg-slate-100'
                      }`}
                    >
                      <span>⚡</span> UPI / QR Code
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('netbanking')}
                      className={`p-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                        paymentMethod === 'netbanking'
                          ? 'bg-navy-950 text-white border-navy-950 shadow-sm'
                          : 'bg-surface text-text-secondary border-border hover:bg-slate-100'
                      }`}
                    >
                      <span>🏛️</span> Net Banking
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('pickup')}
                      className={`p-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                        paymentMethod === 'pickup'
                          ? 'bg-navy-950 text-white border-navy-950 shadow-sm'
                          : 'bg-surface text-text-secondary border-border hover:bg-slate-100'
                      }`}
                    >
                      <span>💵</span> Pay at Pickup
                    </button>
                  </div>

                  {/* Card Form View */}
                  {paymentMethod === 'card' && (
                    <div className="p-4 rounded-xl bg-surface border border-border space-y-3 animate-fadeIn">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1">
                          Card Number
                        </label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-border bg-white text-navy-950 text-xs font-mono font-bold outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-border bg-white text-navy-950 text-xs font-mono font-bold outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1">
                            CVV / CVC
                          </label>
                          <input
                            type="password"
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-border bg-white text-navy-950 text-xs font-mono font-bold outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* UPI View */}
                  {paymentMethod === 'upi' && (
                    <div className="p-4 rounded-xl bg-surface border border-border text-center space-y-3 animate-fadeIn">
                      <div className="w-24 h-24 bg-white border border-border rounded-lg mx-auto flex items-center justify-center p-2">
                        <div className="w-full h-full bg-slate-900 rounded flex items-center justify-center text-white text-[10px] font-mono">
                          [QR CODE]
                        </div>
                      </div>
                      <p className="text-xs font-bold text-navy-950">Scan QR Code or Enter VPA</p>
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="username@upi"
                        className="w-full px-3 py-2 rounded-lg border border-border bg-white text-navy-950 text-xs font-bold outline-none"
                      />
                    </div>
                  )}

                  {/* Pay at Pickup View */}
                  {paymentMethod === 'pickup' && (
                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs space-y-1 animate-fadeIn">
                      <p className="font-bold">Pay ₹{totalPrice.toLocaleString('en-IN')} at Pickup</p>
                      <p className="text-[11px] text-emerald-700">You can pay using Cash, Credit Card, or UPI directly when picking up your vehicle at {pickupLoc}.</p>
                    </div>
                  )}
                </div>

                {/* Right Column: Pricing Breakdown Box */}
                <div className="md:w-5/12 bg-surface rounded-xl border border-border p-4 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy-950 border-b border-border pb-2">
                    Booking Summary
                  </h4>

                  <div className="text-xs space-y-2 text-text-secondary">
                    <div className="flex justify-between">
                      <span>Vehicle</span>
                      <span className="font-bold text-navy-950">{car.brand} {car.model}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Duration</span>
                      <span className="font-bold text-navy-950">{daysCount} day(s)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Rental Rate</span>
                      <span className="font-bold text-navy-950">₹{baseCost.toLocaleString('en-IN')}</span>
                    </div>
                    {withInsurance && (
                      <div className="flex justify-between">
                        <span>Insurance</span>
                        <span className="font-bold text-navy-950">₹{insuranceCost.toLocaleString('en-IN')}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>GST (5%)</span>
                      <span className="font-bold text-navy-950">₹{taxAmount.toLocaleString('en-IN')}</span>
                    </div>

                    <div className="pt-2 border-t border-border flex justify-between text-sm font-extrabold text-navy-950">
                      <span>Total Amount</span>
                      <span className="text-accent">₹{totalPrice.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-5 py-2.5 border border-border text-navy-950 text-xs font-bold rounded-xl cursor-pointer hover:bg-slate-100"
                >
                  ← Back
                </button>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="px-8 py-3.5 bg-navy-950 hover:bg-navy-900 text-white text-xs font-bold rounded-xl shadow-lg cursor-pointer transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {isProcessing ? (
                    <span>Processing Payment...</span>
                  ) : (
                    <span>Pay ₹{totalPrice.toLocaleString('en-IN')} & Confirm</span>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: BOOKING CONFIRMATION */}
          {step === 4 && (
            <div className="text-center py-6 space-y-6 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-3xl shadow-sm">
                ✓
              </div>

              <div>
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-extrabold rounded-full uppercase tracking-wider">
                  Booking Confirmed
                </span>
                <h2 className="text-2xl font-extrabold text-navy-950 mt-2">
                  Thank You for Booking with OpenRide!
                </h2>
                <p className="text-xs text-text-muted mt-1">
                  Booking Reference Number: <span className="font-mono font-bold text-navy-950">{confirmedBookingId}</span>
                </p>
              </div>

              {/* Confirmation Details Card */}
              <div className="max-w-md mx-auto bg-surface rounded-xl border border-border p-4 text-left space-y-3 text-xs">
                <div className="flex items-center gap-3 pb-3 border-b border-border">
                  <img src={car.image} alt={car.model} className="w-16 h-12 object-contain bg-white rounded p-1" />
                  <div>
                    <h4 className="font-bold text-navy-950">{car.brand} {car.model}</h4>
                    <p className="text-text-muted">{car.category} • {car.transmission}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-text-secondary">
                  <div>
                    <span className="text-text-muted block">Pickup Location</span>
                    <span className="font-bold text-navy-950">{pickupLoc}</span>
                  </div>
                  <div>
                    <span className="text-text-muted block">Return Location</span>
                    <span className="font-bold text-navy-950">{dropLoc}</span>
                  </div>
                  <div>
                    <span className="text-text-muted block">Dates</span>
                    <span className="font-bold text-navy-950">{pickupDate} to {returnDate}</span>
                  </div>
                  <div>
                    <span className="text-text-muted block">Total Paid</span>
                    <span className="font-bold text-emerald-600">₹{totalPrice.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <button
                  onClick={() => {
                    onClose()
                    navigate('/my-bookings')
                  }}
                  className="px-6 py-3 bg-navy-950 hover:bg-navy-900 text-white text-xs font-bold rounded-xl shadow cursor-pointer transition-all"
                >
                  View in My Bookings
                </button>
                <button
                  onClick={() => {
                    toast.success('Invoice receipt downloaded PDF!')
                  }}
                  className="px-6 py-3 bg-surface hover:bg-slate-100 border border-border text-navy-950 text-xs font-bold rounded-xl cursor-pointer transition-all"
                >
                  Download PDF Invoice
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

export default CheckoutModal
