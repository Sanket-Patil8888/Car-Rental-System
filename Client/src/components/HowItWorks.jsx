import React from 'react'
import Title from './Title'
import { howItWorksSteps } from '../assets/assets'

const HowItWorks = () => {
  const icons = [
    // Search icon
    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>,
    // Book icon
    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>,
    // Drive icon
    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>,
  ]

  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-white border-t border-border-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Title
          title="How It Works"
          subTitle="Rent your ideal vehicle in three effortless steps."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 md:mt-16">
          {howItWorksSteps.map((stepItem, index) => (
            <div
              key={stepItem.step}
              className="relative bg-surface rounded-2xl p-8 border border-border transition-all duration-300 hover:shadow-md hover:border-accent/30 group"
            >
              {/* Number Badge */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-3xl font-black text-slate-300 group-hover:text-accent transition-colors">
                  {stepItem.step}
                </span>
                <div className="w-12 h-12 rounded-xl bg-white border border-border flex items-center justify-center shadow-sm">
                  {icons[index]}
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-bold text-navy-950 mb-3">
                {stepItem.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {stepItem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
