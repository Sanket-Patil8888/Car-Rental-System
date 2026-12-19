import React, { useState } from 'react'
import { motion as Motion } from 'motion/react'
import { toast } from 'react-hot-toast'

const Newsletter = () => {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      toast.success('Thank you for subscribing!')
      setEmail('')
    }
  }

  return (
    <Motion.div
    initial={{y:30, opacity:0}}
    whileInView={{y:0, opacity:1}}
    transition={{duration:0.6, ease: "easeInOut"}} 
    viewport={{ once: true, amount: 0.3 }}

    className="flex flex-col items-center justify-center text-center space-y-2 max-md:px-4 my-10 mb-40">
    <Motion.h1
    initial={{y:20, opacity:0}}
    whileInView={{y:0, opacity:1}}
    transition={{duration:0.5, delay: 0.2}}

     className="md:text-4xl text-2xl font-bold text-gray-900">Never Miss a Deal!</Motion.h1>
    <Motion.p
    initial={{y:20, opacity:0}}
    whileInView={{y:0, opacity:1}}
    transition={{duration:0.5, delay: 0.3}}
     className="md:text-lg text-gray-700 pb-8">
        Subscribe to get the latest offers, new arrivals, and exclusive discounts
    </Motion.p>

    <Motion.form 
    onSubmit={handleSubmit}
    initial={{y:20, opacity:0}}
    whileInView={{y:0, opacity:1}}
    transition={{duration:0.5, delay: 0.4}}
    
    className="flex items-center justify-between max-w-2xl w-full md:h-13 h-12">
        <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border-2 border-gray-300 bg-white text-gray-900 rounded-lg h-full border-r-0 outline-none w-full rounded-r-none px-4 placeholder-gray-500 focus:border-primary transition-all"
            type="email"
            placeholder="Enter your email id"
            required
        />
        <button type="submit" className="md:px-12 px-8 h-full text-white bg-primary hover:bg-primary-dull transition-all cursor-pointer rounded-lg rounded-l-none shadow-md hover:shadow-xl font-semibold transform hover:scale-105">
            Subscribe
        </button>
    </Motion.form>
</Motion.div>
  )
}

export default Newsletter
