import { useNavigate } from 'react-router-dom'

const CarCard = ({ car }) => {
  const navigate = useNavigate()

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    for (let i = 0; i < 5; i++) {
      stars.push(
        <svg
          key={i}
          className={`w-4 h-4 ${i < fullStars ? 'text-amber-400' : 'text-gray-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      )
    }
    return stars
  }

  return (
    <div className="group bg-white rounded-xl border border-border hover:border-accent/30 overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      {/* Image */}
      <div className="relative overflow-hidden bg-surface aspect-[16/10]">
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
        />
        {car.fuel_type === 'Electric' && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-lg border border-emerald-200">
            ⚡ Electric
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Brand & Model */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <p className="text-sm text-text-muted font-medium">{car.brand}</p>
            <h3 className="text-lg font-bold text-navy-950">{car.model}</h3>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {renderStars(car.rating || 4.5)}
            <span className="text-sm font-semibold text-navy-950 ml-1">{car.rating || '4.5'}</span>
          </div>
        </div>

        {/* Specs row */}
        <div className="flex items-center gap-4 text-sm text-text-secondary mb-4">
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {car.seating_capacity} Seats
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {car.transmission}
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            {car.fuel_type}
          </span>
        </div>

        {/* Divider */}
        <div className="border-t border-border-light mb-4"></div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-navy-950">₹{car.pricePerDay?.toLocaleString('en-IN')}</span>
            <span className="text-sm text-text-muted font-medium">/day</span>
          </div>
          <button
            onClick={() => {
              navigate(`/car-details/${car._id}`)
              window.scrollTo(0, 0)
            }}
            className="px-5 py-2.5 bg-navy-950 hover:bg-navy-800 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  )
}

export default CarCard
