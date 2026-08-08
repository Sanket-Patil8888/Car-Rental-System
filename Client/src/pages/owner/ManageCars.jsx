import React, { useState, useMemo } from 'react'
import { featuredCars } from '../../assets/assets'
import { toast } from 'react-hot-toast'

const statusMap = {
  available: { label: 'Available', style: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  on_trip: { label: 'On Trip', style: 'bg-blue-50 text-blue-700 border-blue-200' },
  servicing: { label: 'Servicing', style: 'bg-amber-50 text-amber-700 border-amber-200' },
  inactive: { label: 'Inactive', style: 'bg-slate-100 text-slate-600 border-slate-200' },
}

const ManageCars = () => {
  // Augment the featuredCars mock with admin-specific status
  const [cars, setCars] = useState(() =>
    featuredCars.map((c, i) => ({
      ...c,
      status: i % 5 === 0 ? 'on_trip' : i % 7 === 0 ? 'servicing' : 'available',
      totalRentals: Math.floor(10 + Math.random() * 90),
      totalRevenue: c.pricePerDay * Math.floor(10 + Math.random() * 60),
      lastBooked: ['Aug 8', 'Aug 7', 'Aug 5', 'Aug 3', 'Aug 1'][i % 5],
    }))
  )

  const [searchQ, setSearchQ] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [selectedCar, setSelectedCar] = useState(null)

  const categories = ['all', ...new Set(featuredCars.map((c) => c.category))]

  const filteredCars = useMemo(() => {
    return cars.filter((c) => {
      if (filterStatus !== 'all' && c.status !== filterStatus) return false
      if (filterCategory !== 'all' && c.category !== filterCategory) return false
      if (searchQ) {
        const q = searchQ.toLowerCase()
        return c.brand.toLowerCase().includes(q) || c.model.toLowerCase().includes(q) || c.location.toLowerCase().includes(q)
      }
      return true
    })
  }, [cars, searchQ, filterStatus, filterCategory])

  const toggleStatus = (carId) => {
    setCars((prev) =>
      prev.map((c) => {
        if (c._id !== carId) return c
        const next = c.status === 'available' ? 'inactive' : 'available'
        toast.success(`${c.brand} ${c.model} set to ${next}`)
        return { ...c, status: next }
      })
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-navy-950 tracking-tight">Fleet Management</h1>
          <p className="text-sm text-text-secondary mt-0.5">Manage vehicle listings, availability status and pricing</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-text-muted">
          <span className="px-3 py-1 bg-white border border-border rounded-lg">{cars.filter(c => c.status === 'available').length} Available</span>
          <span className="px-3 py-1 bg-white border border-border rounded-lg">{cars.filter(c => c.status === 'on_trip').length} On Trip</span>
          <span className="px-3 py-1 bg-white border border-border rounded-lg">{cars.length} Total</span>
        </div>
      </div>

      {/* Filter Row */}
      <div className="bg-white rounded-2xl border border-border p-4 shadow-sm flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-48">
          <input
            type="text"
            value={searchQ}
            onChange={(e) => setSearchQ(e.target.value)}
            placeholder="Search by brand, model, or city..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-surface text-navy-950 text-xs font-medium outline-none"
          />
          <svg className="w-3.5 h-3.5 text-text-muted absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-3 py-2 rounded-lg border border-border bg-surface text-navy-950 text-xs font-bold outline-none"
        >
          <option value="all">All Status</option>
          <option value="available">Available</option>
          <option value="on_trip">On Trip</option>
          <option value="servicing">Servicing</option>
          <option value="inactive">Inactive</option>
        </select>

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-3 py-2 rounded-lg border border-border bg-surface text-navy-950 text-xs font-bold outline-none"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat}</option>
          ))}
        </select>

        <p className="text-xs text-text-muted font-medium ml-auto">{filteredCars.length} vehicle{filteredCars.length !== 1 ? 's' : ''} found</p>
      </div>

      {/* Cars Table */}
      <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-surface border-b border-border text-left">
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Vehicle</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Category</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Location</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Rate</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Status</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Rentals</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Revenue</th>
                <th className="px-4 py-3 font-extrabold uppercase tracking-wider text-text-muted">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light">
              {filteredCars.map((car) => {
                const statusInfo = statusMap[car.status] || statusMap.available
                return (
                  <tr key={car._id} className="hover:bg-surface/60 transition-colors">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <img src={car.image} alt={car.model} className="w-14 h-9 object-contain bg-surface p-0.5 rounded border border-border shrink-0" />
                        <div>
                          <p className="font-bold text-navy-950">{car.brand} {car.model}</p>
                          <p className="text-[10px] text-text-muted">{car.year} · {car.fuel_type} · {car.transmission}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="px-2 py-0.5 bg-slate-100 text-navy-950 font-bold rounded">{car.category}</span>
                    </td>
                    <td className="px-4 py-3.5 text-text-secondary font-medium">📍 {car.location}</td>
                    <td className="px-4 py-3.5 font-extrabold text-navy-950">₹{car.pricePerDay?.toLocaleString('en-IN')}<span className="text-text-muted font-normal">/day</span></td>
                    <td className="px-4 py-3.5">
                      <span className={`px-2 py-0.5 rounded border font-bold ${statusInfo.style}`}>{statusInfo.label}</span>
                    </td>
                    <td className="px-4 py-3.5 font-bold text-navy-950">{car.totalRentals}</td>
                    <td className="px-4 py-3.5 font-extrabold text-navy-950">₹{car.totalRevenue?.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedCar(car)}
                          className="px-2.5 py-1.5 bg-surface hover:bg-slate-100 border border-border text-navy-950 font-bold rounded-lg cursor-pointer transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => toggleStatus(car._id)}
                          className={`px-2.5 py-1.5 font-bold rounded-lg cursor-pointer transition-colors border ${
                            car.status === 'available'
                              ? 'bg-red-50 hover:bg-red-100 text-red-600 border-red-200'
                              : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200'
                          }`}
                        >
                          {car.status === 'available' ? 'Deactivate' : 'Activate'}
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {filteredCars.length === 0 && (
          <div className="text-center py-12 text-xs text-text-secondary">
            No vehicles match the current filters.
          </div>
        )}
      </div>

      {/* Edit Car Modal */}
      {selectedCar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl border border-border max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-border">
              <h3 className="text-base font-bold text-navy-950">Edit Vehicle: {selectedCar.brand} {selectedCar.model}</h3>
              <button onClick={() => setSelectedCar(null)} className="text-text-muted hover:text-navy-950 text-sm">✕</button>
            </div>

            <div className="flex items-center gap-4">
              <img src={selectedCar.image} alt="" className="w-24 h-16 object-contain bg-surface rounded-lg p-2 border" />
              <div className="text-xs text-text-secondary space-y-0.5">
                <p><strong className="text-navy-950">Category:</strong> {selectedCar.category}</p>
                <p><strong className="text-navy-950">Fuel:</strong> {selectedCar.fuel_type}</p>
                <p><strong className="text-navy-950">Transmission:</strong> {selectedCar.transmission}</p>
                <p><strong className="text-navy-950">Seats:</strong> {selectedCar.seating_capacity}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-text-muted mb-1">Daily Rate (₹)</label>
                <input
                  type="number"
                  defaultValue={selectedCar.pricePerDay}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-surface text-navy-950 text-xs font-bold outline-none"
                  onChange={(e) => {
                    setCars(prev => prev.map(c => c._id === selectedCar._id ? { ...c, pricePerDay: Number(e.target.value) } : c))
                  }}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-text-muted mb-1">Location Hub</label>
                <input
                  type="text"
                  defaultValue={selectedCar.location}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-surface text-navy-950 text-xs font-bold outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border">
              <button onClick={() => setSelectedCar(null)} className="px-4 py-2 border border-border text-navy-950 text-xs font-bold rounded-xl">Cancel</button>
              <button
                onClick={() => { toast.success(`${selectedCar.brand} ${selectedCar.model} updated successfully`); setSelectedCar(null) }}
                className="px-5 py-2 bg-navy-950 text-white text-xs font-bold rounded-xl shadow cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ManageCars
