import React from 'react'
import { assets } from '../assets/assets'
import { motion as Motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/appContext.js'
import { toast } from 'react-hot-toast'

const Banner = () => {
  const navigate = useNavigate()
  const {user, setShowLogin, isOwner, axios, setIsOwner} = useAppContext()

  const handleListCar = async () => {
    if (!user) {
      setShowLogin(true)
      toast.error('Please login to list your car')
      return
    }

    if (isOwner) {
      navigate('/owner/add-car')
      window.scrollTo(0, 0)
    } else {
      try {
        const ownerCode = window.prompt('Enter your owner invite code')
        if (!ownerCode) return
        const {data} = await axios.post('/api/owner/change-role', { ownerCode })
        if(data.success) {
          setIsOwner(true)
          toast.success(data.message)
          navigate('/owner/add-car')
          window.scrollTo(0, 0)
        } else {
          toast.error(data.message)
        }
      } catch (error) {
        console.error('Error changing role:', error)
        toast.error(error.response?.data?.message || error.message || 'Failed to change role')
      }
    }
  }

  return (
    <Motion.div
    initial={{opacity:0, y: 50}}
    whileInView={{opacity:1, y: 0}}
    transition={{duration: 0.6}}
     className='relative flex flex-col md:flex-row md:items-center items-center justify-between px-10 md:px-16 py-12 md:py-16 bg-linear-to-br from-[#0558FE] via-[#2d71fe] to-[#A9CFFF] max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-2xl'>\n      
      {/* Decorative circles */}
      <div className='absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl'></div>
      <div className='absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/3 blur-3xl'></div>
      
      <div className='relative z-10 max-w-xl'>
        <Motion.h2 
          initial={{opacity:0, x:-30}}
          whileInView={{opacity:1, x:0}}
          transition={{duration: 0.6, delay: 0.2}}
          className='text-4xl md:text-5xl font-bold text-white leading-tight'
        >
          Do You Own a <span className='text-yellow-300'>Luxury Car?</span>
        </Motion.h2>
        
        <Motion.p 
          initial={{opacity:0, x:-30}}
          whileInView={{opacity:1, x:0}}
          transition={{duration: 0.6, delay: 0.3}}
          className='mt-4 text-xl text-white/95 font-medium'
        >
          Monetize your vehicle effortlessly by listing it on CarRental
        </Motion.p>
        
        <Motion.p 
          initial={{opacity:0, x:-30}}
          whileInView={{opacity:1, x:0}}
          transition={{duration: 0.6, delay: 0.4}}
          className='mt-3 text-white/80 leading-relaxed'
        >
          We take care of insurance, driver verification and secure payments - so you can earn passive income, stress-free.
        </Motion.p>

        <Motion.button
          onClick={handleListCar}
          initial={{opacity:0, y:20}}
          whileInView={{opacity:1, y:0}}
          transition={{duration: 0.6, delay: 0.5}}
          whileHover={{scale: 1.05, boxShadow: "0 10px 40px rgba(0,0,0,0.2)"}}
          whileTap={{scale: 0.95}}
          className='px-8 py-4 bg-white hover:bg-gray-50 transition-all text-primary rounded-xl font-bold text-lg mt-8 shadow-lg cursor-pointer'
        >
          List Your Car Today
        </Motion.button>
      </div>

      <Motion.img
        initial={{opacity:0, x: 50, scale: 0.8}}
        whileInView={{opacity:1, x: 0, scale: 1}}
        transition={{duration: 0.6, delay: 0.4}}
        src={assets.banner_car_image} 
        alt="car" 
        className='relative z-10 max-h-72 md:max-h-80 mt-10 md:mt-0 drop-shadow-2xl'
      />

    </Motion.div>
  )
} 

export default Banner
