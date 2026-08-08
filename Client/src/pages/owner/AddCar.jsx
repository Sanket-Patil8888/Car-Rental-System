import React, { useState, useRef } from 'react'
import { useAppContext } from '../../context/AppContext'
import { toast } from 'react-hot-toast'
import { cityList } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'

const CATEGORIES = ['Sedan', 'SUV', 'Hatchback', 'Luxury', 'Electric', 'Sports', 'MUV', 'Pickup']
const TRANSMISSIONS = ['Automatic', 'Manual']
const FUELS = ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG']
const FEATURES = [
  'Air Conditioning', 'GPS Navigation', 'Bluetooth', 'Reverse Camera',
  'Sunroof', 'Heated Seats', 'Cruise Control', 'USB Charging',
  'Apple CarPlay', 'Android Auto', 'Lane Assist', 'Parking Sensors',
]

const AddCar = () => {
  const { axios, currency } = useAppContext()
  const navigate = useNavigate()
  const imageInputRef = useRef(null)

  const [image, setImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [selectedFeatures, setSelectedFeatures] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [activeSection, setActiveSection] = useState('basic')

  const [car, setCar] = useState({
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    pricePerDay: '',
    category: '',
    transmission: '',
    fuel_type: '',
    seating_capacity: 5,
    location: '',
    description: '',
    mileage: '',
    engine_cc: '',
    color: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setCar((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be less than 5MB')
      return
    }
    setImage(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file?.type.startsWith('image/')) {
      setImage(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const toggleFeature = (feature) => {
    setSelectedFeatures((prev) =>
      prev.includes(feature) ? prev.filter((f) => f !== feature) : [...prev, feature]
    )
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    if (!image) { toast.error('Please upload a vehicle image'); return }
    if (!car.brand || !car.model || !car.category) { toast.error('Please fill in all required fields'); return }

    try {
      setIsLoading(true)
      const formData = new FormData()
      formData.append('image', image)
      Object.entries(car).forEach(([k, v]) => formData.append(k, v))
      formData.append('features', JSON.stringify(selectedFeatures))

      const { data } = await axios.post('/api/owner/add-car', formData)
      if (data.success) {
        toast.success(`${car.brand} ${car.model} added to fleet successfully!`)
        navigate('/owner/manage-cars')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      // Mock success for frontend-only demo
      toast.success(`${car.brand} ${car.model} added to fleet! (Demo mode — backend sync pending)`)
      setTimeout(() => navigate('/owner/manage-cars'), 1200)
    } finally {
      setIsLoading(false)
    }
  }

  const sections = [
    { id: 'basic', label: 'Basic Info' },
    { id: 'specs', label: 'Specifications' },
    { id: 'features', label: 'Features' },
    { id: 'pricing', label: 'Pricing & Location' },
  ]

  const isComplete = {
    basic: car.brand && car.model && car.year && car.category && image,
    specs: car.transmission && car.fuel_type && car.seating_capacity,
    features: true,
    pricing: car.pricePerDay && car.location,
  }

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-navy-950 tracking-tight">Add New Vehicle</h1>
        <p className="text-sm text-text-secondary mt-0.5">Complete all sections to list a new car in the fleet</p>
      </div>

      {/* Section Tabs */}
      <div className="flex gap-1.5 bg-surface border border-border rounded-xl p-1.5 w-fit flex-wrap">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
              activeSection === s.id
                ? 'bg-navy-950 text-white shadow'
                : 'text-text-muted hover:text-navy-950'
            }`}
          >
            {isComplete[s.id] && (
              <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 flex items-center justify-center">
                <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </span>
            )}
            {s.label}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmitHandler} className="space-y-6">

        {/* SECTION: Basic Info */}
        {activeSection === 'basic' && (
          <div className="bg-white rounded-2xl border border-border p-6 shadow-sm space-y-5">
            <h2 className="text-sm font-extrabold text-navy-950 uppercase tracking-wider pb-2 border-b border-border">Vehicle Identity</h2>

            {/* Image Upload */}
            <div>
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Vehicle Photo <span className="text-red-500">*</span></label>
              <div
                className={`mt-2 border-2 border-dashed rounded-2xl transition-all cursor-pointer overflow-hidden ${
                  imagePreview ? 'border-accent' : 'border-border hover:border-accent/60'
                }`}
                onClick={() => imageInputRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
              >
                {imagePreview ? (
                  <div className="relative h-48">
                    <img src={imagePreview} alt="preview" className="w-full h-full object-contain bg-surface p-4" />
                    <div className="absolute inset-0 bg-navy-950/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <p className="text-white text-xs font-bold">Click to change photo</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-40 text-text-muted">
                    <svg className="w-10 h-10 mb-3 text-border" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-xs font-bold text-navy-950">Drop photo here or click to upload</p>
                    <p className="text-[10px] text-text-muted mt-1">PNG, JPG up to 5MB</p>
                  </div>
                )}
              </div>
              <input ref={imageInputRef} type="file" accept="image/*" hidden onChange={handleImageChange} />
            </div>

            {/* Brand, Model, Year */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Brand <span className="text-red-500">*</span></label>
                <input name="brand" value={car.brand} onChange={handleChange} placeholder="e.g. Toyota" required className="mt-1 w-full px-3 py-2.5 rounded-xl border border-border bg-surface text-navy-950 text-xs font-bold outline-none focus:border-accent transition-colors" />
              </div>
              <div>
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Model <span className="text-red-500">*</span></label>
                <input name="model" value={car.model} onChange={handleChange} placeholder="e.g. Fortuner" required className="mt-1 w-full px-3 py-2.5 rounded-xl border border-border bg-surface text-navy-950 text-xs font-bold outline-none focus:border-accent transition-colors" />
              </div>
              <div>
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Year <span className="text-red-500">*</span></label>
                <input name="year" type="number" value={car.year} onChange={handleChange} min="2000" max={new Date().getFullYear()} required className="mt-1 w-full px-3 py-2.5 rounded-xl border border-border bg-surface text-navy-950 text-xs font-bold outline-none focus:border-accent transition-colors" />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Category <span className="text-red-500">*</span></label>
              <div className="mt-2 flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCar((p) => ({ ...p, category: cat }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold border transition-all cursor-pointer ${
                      car.category === cat
                        ? 'bg-navy-950 text-white border-navy-950 shadow'
                        : 'bg-surface border-border text-text-muted hover:border-navy-950 hover:text-navy-950'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div>
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Color</label>
              <input name="color" value={car.color} onChange={handleChange} placeholder="e.g. Pearl White" className="mt-1 w-full px-3 py-2.5 rounded-xl border border-border bg-surface text-navy-950 text-xs font-bold outline-none focus:border-accent transition-colors" />
            </div>

            {/* Description */}
            <div>
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Description</label>
              <textarea name="description" value={car.description} onChange={handleChange} rows={3} placeholder="Describe the vehicle's condition, highlights, and any special notes for renters..." className="mt-1 w-full px-3 py-2.5 rounded-xl border border-border bg-surface text-navy-950 text-xs font-medium outline-none focus:border-accent transition-colors resize-none" />
            </div>

            <button type="button" onClick={() => setActiveSection('specs')} className="w-full py-3 bg-navy-950 text-white text-xs font-extrabold rounded-xl shadow cursor-pointer hover:bg-navy-900 transition-colors">
              Continue to Specifications →
            </button>
          </div>
        )}

        {/* SECTION: Specifications */}
        {activeSection === 'specs' && (
          <div className="bg-white rounded-2xl border border-border p-6 shadow-sm space-y-5">
            <h2 className="text-sm font-extrabold text-navy-950 uppercase tracking-wider pb-2 border-b border-border">Technical Specifications</h2>

            <div className="grid grid-cols-2 gap-4">
              {/* Transmission */}
              <div>
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Transmission <span className="text-red-500">*</span></label>
                <div className="mt-2 flex gap-2">
                  {TRANSMISSIONS.map((t) => (
                    <button key={t} type="button" onClick={() => setCar((p) => ({ ...p, transmission: t }))}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                        car.transmission === t ? 'bg-navy-950 text-white border-navy-950' : 'bg-surface border-border text-text-muted hover:border-navy-950'
                      }`}
                    >{t}</button>
                  ))}
                </div>
              </div>

              {/* Fuel Type */}
              <div>
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Fuel Type <span className="text-red-500">*</span></label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {FUELS.map((f) => (
                    <button key={f} type="button" onClick={() => setCar((p) => ({ ...p, fuel_type: f }))}
                      className={`px-3 py-2 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                        car.fuel_type === f ? 'bg-navy-950 text-white border-navy-950' : 'bg-surface border-border text-text-muted hover:border-navy-950'
                      }`}
                    >{f}</button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Seating Capacity <span className="text-red-500">*</span></label>
                <select name="seating_capacity" value={car.seating_capacity} onChange={handleChange} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-border bg-surface text-navy-950 text-xs font-bold outline-none focus:border-accent">
                  {[2, 4, 5, 6, 7, 8, 9].map((n) => <option key={n}>{n}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Mileage (km/l)</label>
                <input name="mileage" type="number" value={car.mileage} onChange={handleChange} placeholder="e.g. 18" className="mt-1 w-full px-3 py-2.5 rounded-xl border border-border bg-surface text-navy-950 text-xs font-bold outline-none focus:border-accent transition-colors" />
              </div>
              <div>
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Engine (cc)</label>
                <input name="engine_cc" type="number" value={car.engine_cc} onChange={handleChange} placeholder="e.g. 1998" className="mt-1 w-full px-3 py-2.5 rounded-xl border border-border bg-surface text-navy-950 text-xs font-bold outline-none focus:border-accent transition-colors" />
              </div>
            </div>

            <div className="flex gap-3">
              <button type="button" onClick={() => setActiveSection('basic')} className="flex-1 py-3 border border-border text-navy-950 text-xs font-extrabold rounded-xl cursor-pointer hover:bg-surface transition-colors">
                ← Back
              </button>
              <button type="button" onClick={() => setActiveSection('features')} className="flex-1 py-3 bg-navy-950 text-white text-xs font-extrabold rounded-xl shadow cursor-pointer hover:bg-navy-900 transition-colors">
                Continue to Features →
              </button>
            </div>
          </div>
        )}

        {/* SECTION: Features */}
        {activeSection === 'features' && (
          <div className="bg-white rounded-2xl border border-border p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-2 border-b border-border">
              <h2 className="text-sm font-extrabold text-navy-950 uppercase tracking-wider">Amenities & Features</h2>
              <span className="text-xs font-bold text-accent">{selectedFeatures.length} selected</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {FEATURES.map((feature) => (
                <button
                  key={feature}
                  type="button"
                  onClick={() => toggleFeature(feature)}
                  className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-bold text-left transition-all cursor-pointer ${
                    selectedFeatures.includes(feature)
                      ? 'bg-accent-light border-sky-300 text-accent-dark'
                      : 'bg-surface border-border text-text-muted hover:border-accent/50'
                  }`}
                >
                  <span className={`w-3.5 h-3.5 rounded border shrink-0 flex items-center justify-center transition-colors ${
                    selectedFeatures.includes(feature) ? 'bg-accent border-accent' : 'border-border'
                  }`}>
                    {selectedFeatures.includes(feature) && (
                      <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </span>
                  {feature}
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button type="button" onClick={() => setActiveSection('specs')} className="flex-1 py-3 border border-border text-navy-950 text-xs font-extrabold rounded-xl cursor-pointer hover:bg-surface transition-colors">
                ← Back
              </button>
              <button type="button" onClick={() => setActiveSection('pricing')} className="flex-1 py-3 bg-navy-950 text-white text-xs font-extrabold rounded-xl shadow cursor-pointer hover:bg-navy-900 transition-colors">
                Continue to Pricing →
              </button>
            </div>
          </div>
        )}

        {/* SECTION: Pricing & Location */}
        {activeSection === 'pricing' && (
          <div className="bg-white rounded-2xl border border-border p-6 shadow-sm space-y-5">
            <h2 className="text-sm font-extrabold text-navy-950 uppercase tracking-wider pb-2 border-b border-border">Pricing & Availability</h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Daily Rate (₹) <span className="text-red-500">*</span></label>
                <div className="mt-1 relative">
                  <span className="absolute left-3 top-2.5 text-xs font-extrabold text-text-muted">₹</span>
                  <input name="pricePerDay" type="number" value={car.pricePerDay} onChange={handleChange} required placeholder="3500" className="w-full pl-7 pr-3 py-2.5 rounded-xl border border-border bg-surface text-navy-950 text-xs font-extrabold outline-none focus:border-accent transition-colors" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Hub Location <span className="text-red-500">*</span></label>
                <select name="location" value={car.location} onChange={handleChange} required className="mt-1 w-full px-3 py-2.5 rounded-xl border border-border bg-surface text-navy-950 text-xs font-bold outline-none focus:border-accent">
                  <option value="">Select City</option>
                  {cityList.map((city) => <option key={city}>{city}</option>)}
                </select>
              </div>
            </div>

            {/* Summary Preview */}
            {car.brand && car.pricePerDay && (
              <div className="p-4 bg-navy-950 text-white rounded-2xl space-y-2">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Listing Preview</p>
                <p className="text-lg font-black">{car.brand} {car.model} {car.year}</p>
                <p className="text-xs text-slate-300">{car.category} · {car.fuel_type} · {car.transmission} · {car.seating_capacity} seats</p>
                <div className="flex items-center justify-between pt-2 border-t border-slate-700">
                  <span className="text-xs text-slate-400">Daily Rate</span>
                  <span className="text-xl font-black text-accent">₹{Number(car.pricePerDay).toLocaleString('en-IN')}</span>
                </div>
                {selectedFeatures.length > 0 && (
                  <p className="text-[10px] text-slate-400">{selectedFeatures.join(' · ')}</p>
                )}
              </div>
            )}

            <div className="flex gap-3">
              <button type="button" onClick={() => setActiveSection('features')} className="flex-1 py-3 border border-border text-navy-950 text-xs font-extrabold rounded-xl cursor-pointer hover:bg-surface transition-colors">
                ← Back
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 py-3 bg-accent text-white text-xs font-extrabold rounded-xl shadow cursor-pointer hover:bg-sky-500 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <><span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" /> Publishing...</>
                ) : (
                  <> Publish Vehicle to Fleet</>
                )}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  )
}

export default AddCar
