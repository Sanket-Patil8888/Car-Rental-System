import React, { useState } from 'react'
import Title from './Title'
import CarCard from './CarCard'
import { featuredCars } from '../assets/assets'

const AIRecommendation = () => {
  const [userNeed, setUserNeed] = useState(
    'I need a comfortable car for a 3-day family trip.'
  )
  const [recommendations, setRecommendations] = useState(featuredCars.slice(0, 3))
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerateRecommendation = (e) => {
    e.preventDefault()
    if (!userNeed.trim()) return

    setIsGenerating(true)
    setTimeout(() => {
      // Shuffle or pick based on query length/content
      const need = userNeed.toLowerCase()
      if (need.includes('luxury') || need.includes('business')) {
        setRecommendations([featuredCars[3], featuredCars[5], featuredCars[0]])
      } else if (need.includes('offroad') || need.includes('adventure')) {
        setRecommendations([featuredCars[4], featuredCars[1], featuredCars[2]])
      } else {
        setRecommendations([featuredCars[1], featuredCars[2], featuredCars[0]])
      }
      setIsGenerating(false)
    }, 700)
  }

  return (
    <section className="py-20 md:py-28 bg-white border-t border-border-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Title
          title="Not sure which car to choose?"
          subTitle="Tell us what you need and let AI recommend the best vehicles for your trip."
        />

        <div className="max-w-3xl mx-auto mt-10">
          <form onSubmit={handleGenerateRecommendation} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={userNeed}
              onChange={(e) => setUserNeed(e.target.value)}
              placeholder="e.g. I need a comfortable car for a 3-day family trip."
              className="flex-1 px-4 py-3.5 rounded-xl border border-border bg-surface text-navy-950 text-base font-medium focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
            />
            <button
              type="submit"
              disabled={isGenerating}
              className="px-6 py-3.5 bg-navy-950 hover:bg-navy-900 text-white font-semibold text-sm rounded-xl shadow transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-70"
            >
              {isGenerating ? (
                <span>Generating...</span>
              ) : (
                <>
                  <span>Get AI Recommendations</span>
                  <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Recommendation Output Cards */}
        <div className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-navy-950 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
              Recommended for your trip
            </h3>
            <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">
              AI Match Score: 98%
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {recommendations.map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AIRecommendation
