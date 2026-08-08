import React from 'react'
import Title from './Title'
import CarCard from './CarCard'
import { featuredCars } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const FeaturedSection = () => {
  const navigate = useNavigate()

  return (
    <section className="py-20 md:py-28 bg-white border-t border-border-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Title
          title="Find your perfect ride"
          subTitle="Explore our top-rated fleet of cars tailored for business, leisure, and adventure."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12 md:mt-16">
          {featuredCars.slice(0, 6).map((car) => (
            <CarCard key={car._id} car={car} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => {
              navigate('/cars')
              window.scrollTo(0, 0)
            }}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-surface hover:bg-slate-100 text-navy-950 border border-border font-semibold text-sm rounded-xl transition-all shadow-sm hover:shadow cursor-pointer"
          >
            Explore All Vehicles
            <svg className="w-4 h-4 text-accent-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default FeaturedSection
