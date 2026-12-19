import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAppContext } from '../context/appContext.js'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const location = useLocation()
  const dropdownRef = useRef(null)

  const { user, logout, openAuthModal, isOwner, navigate } = useAppContext()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Cars', href: '/cars' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Documentation', href: '#docs' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-border shadow-sm py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-navy-950 flex items-center justify-center text-white font-black text-xl shadow-md group-hover:bg-accent transition-colors">
              O
            </div>
            <span className="text-xl font-bold tracking-tight text-navy-950">
              Open<span className="text-accent">Ride</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link, idx) => {
              const isHash = link.href.startsWith('#')
              return isHash ? (
                <a
                  key={idx}
                  href={link.href}
                  className="text-sm font-medium text-text-secondary hover:text-navy-950 transition-colors"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={idx}
                  to={link.href}
                  className={`text-sm font-medium transition-colors ${
                    location.pathname === link.href
                      ? 'text-accent font-semibold'
                      : 'text-text-secondary hover:text-navy-950'
                  }`}
                >
                  {link.name}
                </Link>
              )
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              /* Logged In User Avatar & Dropdown */
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-border bg-surface hover:bg-slate-100 transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full bg-navy-950 text-white flex items-center justify-center font-bold text-sm overflow-hidden">
                    {user.image ? (
                      <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                      user.name ? user.name.charAt(0).toUpperCase() : 'U'
                    )}
                  </div>
                  <span className="text-sm font-semibold text-navy-950 max-w-28 truncate">
                    {user.name}
                  </span>
                  <svg
                    className={`w-4 h-4 text-text-muted transition-transform ${profileOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-border py-2 z-50 animate-fadeIn">
                    <div className="px-4 py-3 border-b border-border-light">
                      <p className="text-sm font-bold text-navy-950 truncate">{user.name}</p>
                      <p className="text-xs text-text-muted truncate">{user.email}</p>
                      <span className="inline-block mt-1.5 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-accent-light text-accent-dark">
                        {user.role === 'owner' ? '👑 Fleet Owner' : '🚗 Customer'}
                      </span>
                    </div>

                    <div className="py-1">
                      <button
                        onClick={() => {
                          setProfileOpen(false)
                          navigate('/dashboard')
                        }}
                        className="w-full text-left px-4 py-2 text-sm font-semibold text-navy-950 hover:bg-surface flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <span>📊</span> Customer Dashboard
                      </button>

                      <button
                        onClick={() => {
                          setProfileOpen(false)
                          navigate('/profile')
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-text-secondary hover:text-navy-950 hover:bg-surface flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <span>👤</span> Profile & Settings
                      </button>

                      <button
                        onClick={() => {
                          setProfileOpen(false)
                          navigate(isOwner ? '/owner' : '/profile')
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-text-secondary hover:text-navy-950 hover:bg-surface flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <span>👑</span> {isOwner ? 'Owner Dashboard' : 'Fleet Management'}
                      </button>
                    </div>

                    <div className="pt-1 border-t border-border-light">
                      <button
                        onClick={() => {
                          setProfileOpen(false)
                          logout()
                        }}
                        className="w-full text-left px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <span>🚪</span> Log Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Not Logged In Actions */
              <>
                <button
                  onClick={() => openAuthModal('login')}
                  className="text-sm font-semibold text-text-secondary hover:text-navy-950 px-3 py-2 transition-colors cursor-pointer"
                >
                  Log In
                </button>
                <button
                  onClick={() => openAuthModal('register')}
                  className="text-sm font-semibold text-white bg-navy-950 hover:bg-navy-800 px-4 py-2.5 rounded-lg shadow-sm transition-all cursor-pointer"
                >
                  Get Started
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-text-secondary hover:text-navy-950 transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-border px-4 pt-2 pb-6 shadow-xl">
          <div className="flex flex-col gap-4">
            {navLinks.map((link, idx) => {
              const isHash = link.href.startsWith('#')
              return isHash ? (
                <a
                  key={idx}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-text-secondary hover:text-navy-950 py-1"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={idx}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-text-secondary hover:text-navy-950 py-1"
                >
                  {link.name}
                </Link>
              )
            })}

            <div className="pt-4 border-t border-border flex flex-col gap-3">
              {user ? (
                <>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false)
                      navigate('/profile')
                    }}
                    className="w-full text-center text-sm font-semibold text-navy-950 py-2.5 border border-border rounded-lg"
                  >
                    My Profile ({user.name})
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false)
                      logout()
                    }}
                    className="w-full text-center text-sm font-semibold text-red-600 bg-red-50 py-2.5 rounded-lg"
                  >
                    Log Out
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false)
                      openAuthModal('login')
                    }}
                    className="w-full text-center text-sm font-semibold text-navy-950 py-2.5 border border-border rounded-lg"
                  >
                    Log In
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false)
                      openAuthModal('register')
                    }}
                    className="w-full text-center text-sm font-semibold text-white bg-navy-950 py-2.5 rounded-lg"
                  >
                    Get Started
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
