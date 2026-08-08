import React, { useState } from 'react'

const SmartSearch = () => {
  const [query, setQuery] = useState(
    'Find me an automatic SUV under ₹2500 near Pune for 5 people'
  )
  const [extractedFilters, setExtractedFilters] = useState({
    location: 'Pune',
    type: 'SUV',
    transmission: 'Automatic',
    seats: '5',
    budget: '₹2500/day',
  })
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAiSearch = (e) => {
    e.preventDefault()
    if (!query.trim()) return

    setIsAnalyzing(true)
    setTimeout(() => {
      // Parse simple keywords from input or fallback
      const q = query.toLowerCase()
      setExtractedFilters({
        location: q.includes('mumbai') ? 'Mumbai' : q.includes('delhi') ? 'Delhi' : 'Pune',
        type: q.includes('sedan') ? 'Sedan' : q.includes('luxury') ? 'Luxury' : 'SUV',
        transmission: q.includes('manual') ? 'Manual' : 'Automatic',
        seats: q.includes('7') ? '7' : q.includes('4') ? '4' : '5',
        budget: q.includes('3000') ? '₹3000/day' : '₹2500/day',
      })
      setIsAnalyzing(false)
    }, 600)
  }

  return (
    <section className="py-20 md:py-24 bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-light text-accent-dark text-xs font-semibold uppercase tracking-wider mb-3 border border-sky-200">
              ✨ Natural Language Interface
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight">
              Smart AI Search
            </h2>
            <p className="mt-3 text-text-secondary text-base sm:text-lg">
              Describe your ideal vehicle in plain English and let AI extract precise filters.
            </p>
          </div>

          {/* Search Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-border shadow-lg">
            <form onSubmit={handleAiSearch} className="space-y-4">
              <div className="relative">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. Find me an automatic SUV under ₹2500 near Pune for 5 people"
                  className="w-full pl-4 pr-36 py-4 rounded-xl border border-border bg-surface text-navy-950 text-base font-medium focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                />
                <button
                  type="submit"
                  disabled={isAnalyzing}
                  className="absolute right-2 top-2 bottom-2 px-5 bg-navy-950 hover:bg-navy-900 text-white font-semibold text-sm rounded-lg transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  {isAnalyzing ? (
                    <span className="animate-spin text-accent">⏳</span>
                  ) : (
                    <span>Search with AI</span>
                  )}
                </button>
              </div>
            </form>

            {/* Extracted Filters Display */}
            <div className="mt-6 pt-6 border-t border-border-light">
              <p className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
                Extracted Parameters:
              </p>
              <div className="flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-navy-950">
                  <span className="text-text-muted">Location:</span>
                  <span className="font-semibold text-accent-dark">{extractedFilters.location}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-navy-950">
                  <span className="text-text-muted">Type:</span>
                  <span className="font-semibold text-accent-dark">{extractedFilters.type}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-navy-950">
                  <span className="text-text-muted">Transmission:</span>
                  <span className="font-semibold text-accent-dark">{extractedFilters.transmission}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-navy-950">
                  <span className="text-text-muted">Seats:</span>
                  <span className="font-semibold text-accent-dark">{extractedFilters.seats}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-navy-950">
                  <span className="text-text-muted">Budget:</span>
                  <span className="font-semibold text-accent-dark">{extractedFilters.budget}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SmartSearch
