import React from 'react'
import Title from './Title'
import { testimonialData } from '../assets/assets'

const Testimonial = () => {
  return (
    <section className="py-20 md:py-28 bg-white border-t border-border-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Title
          title="Loved by Drivers & Businesses"
          subTitle="See how OpenRide is helping customers and fleet managers worldwide."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 md:mt-16">
          {testimonialData.map((item, idx) => (
            <div
              key={idx}
              className="bg-surface rounded-2xl p-6 md:p-8 border border-border flex flex-col justify-between transition-all duration-300 hover:shadow-md"
            >
              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Review Quote */}
                <p className="text-text-secondary text-sm sm:text-base leading-relaxed italic">
                  "{item.review}"
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3.5 mt-6 pt-6 border-t border-border-light">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-11 h-11 rounded-full object-cover border border-border"
                />
                <div>
                  <h4 className="text-sm font-bold text-navy-950">{item.name}</h4>
                  <p className="text-xs text-text-muted">
                    {item.role} • <span className="text-navy-950 font-medium">{item.company}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonial
