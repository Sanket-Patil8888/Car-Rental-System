import React, { useState, useMemo } from 'react'
import Title from '../components/Title'
import CarCard from '../components/CarCard'
import { featuredCars, cityList } from '../assets/assets'
import { useAppContext } from '../context/AppContext'

const Cars = () => {
  const { cars: contextCars, currency } = useAppContext()
  
  // Use contextCars if available, otherwise fallback to our extended featuredCars mock dataset
  const allCars = useMemo(() => {
    return contextCars && contextCars.length > 0 ? contextCars : featuredCars
  }, [contextCars])

  // Filter & Search States
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('')
  const [priceMax, setPriceMax] = useState(10000)
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedBrands, setSelectedBrands] = useState([])
  const [selectedFuels, setSelectedFuels] = useState([])
  const [selectedTransmissions, setSelectedTransmissions] = useState([])
  const [selectedSeats, setSelectedSeats] = useState([])
  const [minRating, setMinRating] = useState(0)

  // Layout & Sorting States
  const [sortBy, setSortBy] = useState('recommended') // 'recommended' | 'price-low' | 'price-high' | 'rating' | 'newest'
  const [viewMode, setViewMode] = useState('list') // 'list' | 'map'
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [selectedMapCar, setSelectedMapCar] = useState(null)

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 6

  // Available Filter Options
  const categoriesList = ['Sedan', 'SUV', 'Hatchback', 'Luxury', 'Convertible']
  const brandsList = ['Tesla', 'Toyota', 'Hyundai', 'BMW', 'Mahindra', 'Mercedes', 'Audi', 'Tata', 'Ford', 'Kia', 'Honda', 'Volkswagen']
  const fuelsList = ['Electric', 'Petrol', 'Diesel', 'Hybrid']
  const transmissionsList = ['Automatic', 'Manual']
  const seatsList = [2, 4, 5, 7, 8]

  // Filter Logic
  const filteredCars = useMemo(() => {
    return allCars.filter((car) => {
      // Search term
      if (searchTerm) {
        const q = searchTerm.toLowerCase()
        const matchBrand = car.brand.toLowerCase().includes(q)
        const matchModel = car.model.toLowerCase().includes(q)
        const matchLocation = car.location.toLowerCase().includes(q)
        const matchCategory = car.category.toLowerCase().includes(q)
        if (!matchBrand && !matchModel && !matchLocation && !matchCategory) return false
      }

      // Location
      if (selectedLocation && car.location.toLowerCase() !== selectedLocation.toLowerCase()) {
        return false
      }

      // Price
      if (car.pricePerDay > priceMax) return false

      // Category
      if (selectedCategories.length > 0 && !selectedCategories.includes(car.category)) {
        return false
      }

      // Brand
      if (selectedBrands.length > 0 && !selectedBrands.includes(car.brand)) {
        return false
      }

      // Fuel
      if (selectedFuels.length > 0 && !selectedFuels.includes(car.fuel_type)) {
        return false
      }

      // Transmission
      if (selectedTransmissions.length > 0 && !selectedTransmissions.includes(car.transmission)) {
        return false
      }

      // Seats
      if (selectedSeats.length > 0 && !selectedSeats.includes(car.seating_capacity)) {
        return false
      }

      // Rating
      if (minRating > 0 && (car.rating || 4.5) < minRating) {
        return false
      }

      return true
    })
  }, [
    allCars,
    searchTerm,
    selectedLocation,
    priceMax,
    selectedCategories,
    selectedBrands,
    selectedFuels,
    selectedTransmissions,
    selectedSeats,
    minRating,
  ])

  // Sort Logic
  const sortedCars = useMemo(() => {
    const list = [...filteredCars]
    if (sortBy === 'price-low') {
      list.sort((a, b) => a.pricePerDay - b.pricePerDay)
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => b.pricePerDay - a.pricePerDay)
    } else if (sortBy === 'rating') {
      list.sort((a, b) => (b.rating || 4.5) - (a.rating || 4.5))
    } else if (sortBy === 'newest') {
      list.sort((a, b) => (b.year || 2024) - (a.year || 2024))
    }
    return list
  }, [filteredCars, sortBy])

  // Pagination Logic
  const totalPages = Math.ceil(sortedCars.length / itemsPerPage) || 1
  const paginatedCars = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return sortedCars.slice(start, start + itemsPerPage)
  }, [sortedCars, currentPage, itemsPerPage])

  // Helper toggle function
  const toggleArrayItem = (item, currentList, setList) => {
    setCurrentPage(1)
    if (currentList.includes(item)) {
      setList(currentList.filter((i) => i !== item))
    } else {
      setList([...currentList, item])
    }
  }

  // Clear all filters
  const handleClearFilters = () => {
    setSearchTerm('')
    setSelectedLocation('')
    setPriceMax(10000)
    setSelectedCategories([])
    setSelectedBrands([])
    setSelectedFuels([])
    setSelectedTransmissions([])
    setSelectedSeats([])
    setMinRating(0)
    setSortBy('recommended')
    setCurrentPage(1)
  }

  const activeFiltersCount =
    (searchTerm ? 1 : 0) +
    (selectedLocation ? 1 : 0) +
    (priceMax < 10000 ? 1 : 0) +
    selectedCategories.length +
    selectedBrands.length +
    selectedFuels.length +
    selectedTransmissions.length +
    selectedSeats.length +
    (minRating > 0 ? 1 : 0)

  return (
    <div className="min-h-screen bg-surface pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-light text-accent-dark text-xs font-semibold uppercase tracking-wider mb-2 border border-sky-200">
                Explore Fleet
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
                Car Listing & Search
              </h1>
              <p className="text-sm sm:text-base text-text-secondary mt-1">
                Discover and filter available vehicles for instant booking.
              </p>
            </div>

            {/* Total count badge + View Mode Toggle */}
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-2 bg-white rounded-xl border border-border text-xs font-bold text-navy-950 shadow-sm">
                🚗 <span className="text-accent font-extrabold">{sortedCars.length}</span> cars available
              </span>

              {/* Map/List Switch Buttons */}
              <div className="flex items-center p-1 bg-white rounded-xl border border-border shadow-sm">
                <button
                  onClick={() => setViewMode('list')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-navy-950 text-white shadow-sm'
                      : 'text-text-muted hover:text-navy-950'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                  </svg>
                  List View
                </button>
                <button
                  onClick={() => setViewMode('map')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    viewMode === 'map'
                      ? 'bg-navy-950 text-white shadow-sm'
                      : 'text-text-muted hover:text-navy-950'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  Map View
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          
          {/* DESKTOP FILTER SIDEBAR */}
          <div className="hidden lg:block lg:col-span-1 bg-white rounded-2xl border border-border p-6 shadow-sm space-y-6 sticky top-24">
            <div className="flex items-center justify-between pb-4 border-b border-border-light">
              <h3 className="font-bold text-navy-950 text-base flex items-center gap-2">
                <span>Filter Vehicles</span>
                {activeFiltersCount > 0 && (
                  <span className="w-5 h-5 rounded-full bg-accent text-white text-[10px] font-black flex items-center justify-center">
                    {activeFiltersCount}
                  </span>
                )}
              </h3>
              {activeFiltersCount > 0 && (
                <button
                  onClick={handleClearFilters}
                  className="text-xs font-semibold text-accent hover:underline cursor-pointer"
                >
                  Clear All
                </button>
              )}
            </div>

            {/* Location Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                Location
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => {
                  setSelectedLocation(e.target.value)
                  setCurrentPage(1)
                }}
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent outline-none"
              >
                <option value="">All Locations</option>
                {cityList.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-text-muted">
                  Max Price / Day
                </label>
                <span className="text-xs font-extrabold text-navy-950">₹{priceMax.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="1000"
                max="10000"
                step="500"
                value={priceMax}
                onChange={(e) => {
                  setPriceMax(Number(e.target.value))
                  setCurrentPage(1)
                }}
                className="w-full accent-accent cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-text-muted mt-1 font-semibold">
                <span>₹1,000</span>
                <span>₹10,000</span>
              </div>
            </div>

            {/* Car Type / Category */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                Car Category
              </label>
              <div className="space-y-1.5">
                {categoriesList.map((cat) => (
                  <label key={cat} className="flex items-center gap-2 text-xs font-medium text-text-secondary cursor-pointer hover:text-navy-950">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => toggleArrayItem(cat, selectedCategories, setSelectedCategories)}
                      className="rounded border-border text-accent focus:ring-accent w-4 h-4"
                    />
                    <span>{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Fuel Type */}
            <div className="pt-4 border-t border-border-light">
              <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                Fuel Type
              </label>
              <div className="space-y-1.5">
                {fuelsList.map((fuel) => (
                  <label key={fuel} className="flex items-center gap-2 text-xs font-medium text-text-secondary cursor-pointer hover:text-navy-950">
                    <input
                      type="checkbox"
                      checked={selectedFuels.includes(fuel)}
                      onChange={() => toggleArrayItem(fuel, selectedFuels, setSelectedFuels)}
                      className="rounded border-border text-accent focus:ring-accent w-4 h-4"
                    />
                    <span>{fuel}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Transmission */}
            <div className="pt-4 border-t border-border-light">
              <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                Transmission
              </label>
              <div className="space-y-1.5">
                {transmissionsList.map((trans) => (
                  <label key={trans} className="flex items-center gap-2 text-xs font-medium text-text-secondary cursor-pointer hover:text-navy-950">
                    <input
                      type="checkbox"
                      checked={selectedTransmissions.includes(trans)}
                      onChange={() => toggleArrayItem(trans, selectedTransmissions, setSelectedTransmissions)}
                      className="rounded border-border text-accent focus:ring-accent w-4 h-4"
                    />
                    <span>{trans}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Seating Capacity */}
            <div className="pt-4 border-t border-border-light">
              <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                Seats
              </label>
              <div className="flex flex-wrap gap-1.5">
                {seatsList.map((seat) => (
                  <button
                    key={seat}
                    type="button"
                    onClick={() => toggleArrayItem(seat, selectedSeats, setSelectedSeats)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                      selectedSeats.includes(seat)
                        ? 'bg-navy-950 text-white border-navy-950'
                        : 'bg-surface text-text-secondary border-border hover:bg-slate-100'
                    }`}
                  >
                    {seat} Seats
                  </button>
                ))}
              </div>
            </div>

            {/* Minimum Rating */}
            <div className="pt-4 border-t border-border-light">
              <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                Minimum Rating
              </label>
              <select
                value={minRating}
                onChange={(e) => {
                  setMinRating(Number(e.target.value))
                  setCurrentPage(1)
                }}
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium outline-none"
              >
                <option value={0}>Any Rating</option>
                <option value={4.5}>4.5 ★ & above</option>
                <option value={4.8}>4.8 ★ & above</option>
              </select>
            </div>
          </div>

          {/* RIGHT MAIN AREA */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Search Bar & Top Filter Controls */}
            <div className="bg-white rounded-2xl border border-border p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              
              {/* Text Search Input */}
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value)
                    setCurrentPage(1)
                  }}
                  placeholder="Search brand, model, city..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent outline-none"
                />
                <svg className="w-4 h-4 text-text-muted absolute left-3.5 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3 top-3 text-text-muted hover:text-navy-950 text-xs font-bold"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Sort & Mobile Filter Toggle */}
              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                {/* Mobile Filter Button */}
                <button
                  onClick={() => setShowMobileFilters(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-surface hover:bg-slate-100 border border-border rounded-xl text-xs font-bold text-navy-950 cursor-pointer"
                >
                  <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                  Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
                </button>

                {/* Sort Dropdown */}
                <div className="flex items-center gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-text-muted hidden sm:inline">
                    Sort:
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl border border-border bg-surface text-navy-950 text-xs font-bold outline-none cursor-pointer"
                  >
                    <option value="recommended">Recommended</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                    <option value="newest">Newest Models</option>
                  </select>
                </div>
              </div>
            </div>

            {/* LIST VIEW RENDERING */}
            {viewMode === 'list' && (
              <>
                {paginatedCars.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {paginatedCars.map((car) => (
                      <CarCard key={car._id} car={car} />
                    ))}
                  </div>
                ) : (
                  /* Empty state */
                  <div className="bg-white rounded-2xl border border-border p-12 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-slate-100 text-3xl flex items-center justify-center mx-auto">
                      🔎
                    </div>
                    <h3 className="text-xl font-bold text-navy-950">No cars found matching filters</h3>
                    <p className="text-sm text-text-secondary max-w-sm mx-auto">
                      Try broadening your search query or clearing active filters to see more vehicles.
                    </p>
                    <button
                      onClick={handleClearFilters}
                      className="px-5 py-2.5 bg-navy-950 hover:bg-navy-900 text-white font-semibold text-xs rounded-xl shadow cursor-pointer transition-all"
                    >
                      Clear All Filters
                    </button>
                  </div>
                )}

                {/* PAGINATION BAR */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between bg-white rounded-2xl border border-border p-4 shadow-sm">
                    <p className="text-xs text-text-secondary font-medium">
                      Showing Page <span className="font-bold text-navy-950">{currentPage}</span> of{' '}
                      <span className="font-bold text-navy-950">{totalPages}</span>
                    </p>

                    <div className="flex items-center gap-2">
                      <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                        className="px-3.5 py-1.5 rounded-lg border border-border bg-surface text-navy-950 text-xs font-semibold hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      >
                        Previous
                      </button>

                      {[...Array(totalPages)].map((_, idx) => {
                        const pageNum = idx + 1
                        return (
                          <button
                            key={pageNum}
                            onClick={() => setCurrentPage(pageNum)}
                            className={`w-8 h-8 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                              currentPage === pageNum
                                ? 'bg-navy-950 text-white shadow-sm'
                                : 'bg-surface text-text-secondary hover:bg-slate-100 border border-border'
                            }`}
                          >
                            {pageNum}
                          </button>
                        )
                      })}

                      <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                        className="px-3.5 py-1.5 rounded-lg border border-border bg-surface text-navy-950 text-xs font-semibold hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* MAP VIEW RENDERING */}
            {viewMode === 'map' && (
              <div className="bg-navy-950 rounded-2xl border border-slate-800 p-6 shadow-xl relative min-h-[550px] overflow-hidden flex flex-col justify-between">
                
                {/* Map Grid Top Controls */}
                <div className="flex items-center justify-between z-10 bg-navy-900/80 backdrop-blur-md p-3.5 rounded-xl border border-slate-800 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-mono text-slate-200">
                      Live Vehicle Locations ({sortedCars.length} Markers)
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">
                    Click pin to view vehicle details
                  </span>
                </div>

                {/* Simulated Map Canvas Background */}
                <div className="absolute inset-0 bg-slate-900 opacity-90">
                  <div className="w-full h-full opacity-10 bg-[radial-gradient(#38BDF8_1px,transparent_1px)] [background-size:24px_24px]" />
                </div>

                {/* Map Pin Markers */}
                <div className="relative w-full h-[400px] my-4">
                  {sortedCars.map((car) => {
                    const coords = car.mapCoords || { x: 50, y: 50 }
                    const isSelected = selectedMapCar?._id === car._id

                    return (
                      <button
                        key={car._id}
                        onClick={() => setSelectedMapCar(car)}
                        style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
                        className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 z-20 group cursor-pointer ${
                          isSelected ? 'scale-125 z-30' : 'hover:scale-110'
                        }`}
                      >
                        <div className={`px-2.5 py-1 rounded-full text-xs font-black shadow-lg flex items-center gap-1.5 border ${
                          isSelected 
                            ? 'bg-accent text-white border-white ring-4 ring-accent/30' 
                            : 'bg-navy-950 text-slate-200 border-slate-700 group-hover:bg-slate-800'
                        }`}>
                          <span>⚡</span>
                          <span>₹{car.pricePerDay}</span>
                        </div>
                      </button>
                    )
                  })}
                </div>

                {/* Selected Map Car Preview Card overlay */}
                {selectedMapCar ? (
                  <div className="z-10 bg-white rounded-xl p-4 border border-border shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-fadeIn">
                    <div className="flex items-center gap-4">
                      <img 
                        src={selectedMapCar.image} 
                        alt={selectedMapCar.model} 
                        className="w-20 h-16 object-contain bg-surface p-1 rounded-lg border border-border"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-navy-950 text-base">{selectedMapCar.brand} {selectedMapCar.model}</h4>
                          <span className="text-xs text-amber-500 font-bold">★ {selectedMapCar.rating || 4.5}</span>
                        </div>
                        <p className="text-xs text-text-muted mt-0.5">
                          {selectedMapCar.category} • {selectedMapCar.seating_capacity} Seats • {selectedMapCar.transmission} • {selectedMapCar.location}
                        </p>
                        <p className="text-sm font-extrabold text-navy-950 mt-1">
                          ₹{selectedMapCar.pricePerDay} <span className="text-xs font-normal text-text-muted">/day</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <button
                        onClick={() => setSelectedMapCar(null)}
                        className="px-3 py-2 text-xs font-bold text-text-muted hover:text-navy-950 border border-border rounded-lg cursor-pointer"
                      >
                        Close
                      </button>
                      <a
                        href={`/car-details/${selectedMapCar._id}`}
                        className="px-4 py-2 bg-navy-950 hover:bg-navy-900 text-white text-xs font-bold rounded-lg shadow cursor-pointer"
                      >
                        View Vehicle Details
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="z-10 bg-navy-900/60 backdrop-blur-md p-3 rounded-xl border border-slate-800 text-center text-xs text-slate-300">
                    💡 Click on any price marker above to select and view vehicle specs on map.
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>

      {/* MOBILE FILTERS DRAWER MODAL */}
      {showMobileFilters && (
        <div 
          onClick={() => setShowMobileFilters(false)} 
          className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-sm lg:hidden flex justify-end"
        >
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="w-full max-w-xs bg-white h-full overflow-y-auto p-6 space-y-6 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-4 border-b border-border">
              <h3 className="font-bold text-navy-950 text-base">Filter Vehicles</h3>
              <button 
                onClick={() => setShowMobileFilters(false)}
                className="p-1 rounded-lg text-text-muted hover:text-navy-950"
              >
                ✕
              </button>
            </div>

            {/* Location Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                Location
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => {
                  setSelectedLocation(e.target.value)
                  setCurrentPage(1)
                }}
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium outline-none"
              >
                <option value="">All Locations</option>
                {cityList.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-text-muted">
                  Max Price / Day
                </label>
                <span className="text-xs font-extrabold text-navy-950">₹{priceMax.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="1000"
                max="10000"
                step="500"
                value={priceMax}
                onChange={(e) => {
                  setPriceMax(Number(e.target.value))
                  setCurrentPage(1)
                }}
                className="w-full accent-accent cursor-pointer"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                Car Category
              </label>
              <div className="space-y-1.5">
                {categoriesList.map((cat) => (
                  <label key={cat} className="flex items-center gap-2 text-xs font-medium text-text-secondary cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => toggleArrayItem(cat, selectedCategories, setSelectedCategories)}
                      className="rounded border-border text-accent focus:ring-accent w-4 h-4"
                    />
                    <span>{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-border flex items-center gap-3">
              <button
                onClick={handleClearFilters}
                className="w-1/2 py-2.5 border border-border rounded-xl text-xs font-bold text-navy-950"
              >
                Reset
              </button>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="w-1/2 py-2.5 bg-navy-950 text-white rounded-xl text-xs font-bold"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cars
