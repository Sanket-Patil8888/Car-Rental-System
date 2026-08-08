import React from 'react'
import Hero from '../components/Hero'
import FeaturedSection from '../components/FeaturedSection'
import SmartSearch from '../components/SmartSearch'
import HowItWorks from '../components/HowItWorks'
import PlatformFeatures from '../components/PlatformFeatures'
import AIRecommendation from '../components/AIRecommendation'
import OpenSource from '../components/OpenSource'
import Testimonial from '../components/Testimonial'
import CTA from '../components/CTA'

const Home = () => {
  return (
    <main className="w-full min-h-screen bg-white">
      <Hero />
      <FeaturedSection />
      <SmartSearch />
      <HowItWorks />
      <PlatformFeatures />
      <AIRecommendation />
      <OpenSource />
      <Testimonial />
      <CTA />
    </main>
  )
}

export default Home
