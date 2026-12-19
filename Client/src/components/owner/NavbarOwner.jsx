import React, { useState, useRef, useEffect } from 'react'
import { assets } from '../../assets/assets'
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/appContext.js';

const NavbarOwner = () => {

    const { user, logout } = useAppContext();
    const navigate = useNavigate()
    const [profileOpen, setProfileOpen] = useState(false)
    const dropdownRef = useRef(null)

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setProfileOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    return (
        <div className='flex items-center justify-between px-6 md:px-10 py-4 bg-white border-b border-gray-200 shadow-sm transition-all z-20 sticky top-0'>
            <div className='flex items-center gap-6'>
                <Link to='/' className='hover:opacity-80 transition-opacity'>
                    <img src={assets.logo} alt="" className='h-8 md:h-9' />
                </Link>
                <span className='px-3 py-1 bg-primary/10 text-primary font-bold text-xs rounded-full uppercase tracking-wider hidden sm:inline-block'>
                    Owner Portal
                </span>
            </div>

            <div className='flex items-center gap-4'>
                <button
                    onClick={() => navigate('/')}
                    className='px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-xl transition-all cursor-pointer border border-gray-200 flex items-center gap-2'
                >
                    <svg className='w-4 h-4 text-primary' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M10 19l-7-7m0 0l7-7m-7 7h18' />
                    </svg>
                    <span className='hidden sm:inline'>Customer View</span>
                </button>

                <div className='relative' ref={dropdownRef}>
                    <button
                        onClick={() => setProfileOpen(!profileOpen)}
                        className='flex items-center gap-2 p-1.5 rounded-full hover:bg-gray-100 transition-all cursor-pointer border border-gray-200'
                    >
                        <div className='w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold overflow-hidden shadow-inner'>
                            {user?.image ? (
                                <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
                            ) : (
                                user?.name ? user.name.charAt(0).toUpperCase() : "O"
                            )}
                        </div>
                        <p className='text-gray-700 font-medium text-sm max-sm:hidden px-1'>
                            {user?.name || "Owner"}
                        </p>
                        <svg className={`w-4 h-4 text-gray-500 transition-transform ${profileOpen ? 'rotate-180' : ''}`} fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
                        </svg>
                    </button>

                    {profileOpen && (
                        <div className='absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 p-2 space-y-1'>
                            <div className='p-3 bg-gray-50 rounded-xl border border-gray-100 mb-1'>
                                <p className='font-bold text-gray-900 text-sm truncate'>{user?.name}</p>
                                <p className='text-xs text-gray-500 truncate'>{user?.email}</p>
                            </div>

                            <button
                                onClick={() => {
                                    setProfileOpen(false)
                                    navigate('/my-bookings')
                                }}
                                className='w-full flex items-center gap-3 px-3.5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-xl transition-all cursor-pointer'
                            >
                                <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                                My Bookings
                            </button>

                            <button
                                onClick={() => {
                                    setProfileOpen(false)
                                    logout()
                                }}
                                className='w-full flex items-center gap-3 px-3.5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-xl transition-all cursor-pointer'
                            >
                                <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                                Log Out
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default NavbarOwner