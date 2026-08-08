import React from 'react'

const CTA = () => {
  return (
    <section className="py-20 md:py-24 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 text-white relative overflow-hidden border-t border-border-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
          Ready to build your rental business?
        </h2>
        <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
          Deploy OpenRide today or start exploring available cars for your next trip.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <button className="px-8 py-4 bg-accent hover:bg-accent-hover text-white font-bold text-base rounded-xl shadow-lg transition-all cursor-pointer">
            Get Started
          </button>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="px-8 py-4 bg-white/10 hover:bg-white/15 text-white font-bold text-base rounded-xl border border-white/20 transition-all"
          >
            Explore GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default CTA
