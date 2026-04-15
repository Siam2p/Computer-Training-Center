import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Monitor, ChevronRight } from 'lucide-react'
/* eslint-disable no-unused-vars */
import { motion, AnimatePresence } from 'framer-motion'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'হোম', path: '/' },
    { name: 'কোর্সসমূহ', path: '/courses' },
    { 
      name: 'গ্যালারি', 
      isDropdown: true,
      subLinks: [
        { name: 'ফটো গ্যালারী', path: '/gallery' },
        { name: 'ভিডিও গ্যালারী', path: '/video-gallery' }
      ]
    },
    { name: 'ইন্সট্রাক্টর', path: '/instructors' },
    { 
      name: 'আমাদের সম্পর্কে', 
      isDropdown: true,
      subLinks: [
        { name: 'আমাদের কথা', path: '/about' },
        { name: 'মিশন-ভিশন', path: '/mission-vision' },
        { name: 'স্ট্র্যাটেজি', path: '/strategy' },
        { name: 'সাফল্য', path: '/success' }
      ]
    },
    { name: 'যোগাযোগ', path: '/contact' },
  ]

  const navBg = scrolled 
    ? 'bg-white/80 backdrop-blur-md text-slate-800' 
    : 'bg-gray-800/30 text-white'

  const logoTextColor = scrolled ? 'text-blue-900' : 'text-white'

  const iconBg = scrolled ? 'bg-blue-600 text-white' : 'bg-white text-blue-600'

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 shadow-lg py-2 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className={`p-2 rounded-lg transition-colors ${iconBg}`}>
              <Monitor size={28} />
            </div>
            <span className={`text-2xl font-bold tracking-tight transition-colors ${logoTextColor}`}>
              সিয়াম <span className="text-blue-500 italic">আইটি</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, idx) => (
              link.isDropdown ? (
                <div key={idx} className="relative group">
                  <button
                    className={`flex items-center gap-1 relative font-semibold transition-colors hover:text-blue-500 py-1 group ${
                      link.subLinks.some(sub => sub.path === location.pathname)
                        ? (scrolled ? 'text-blue-600' : 'text-white font-bold') 
                        : (scrolled ? 'text-slate-700' : 'text-white/90')
                    }`}
                  >
                    {link.name}
                    <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full ${link.subLinks.some(sub => sub.path === location.pathname) ? 'w-full' : ''}`}></span>
                  </button>
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white text-slate-800 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-slate-100 flex flex-col py-2 overflow-hidden">
                    {link.subLinks.map((subLink, subIdx) => (
                      <Link
                        key={subIdx}
                        to={subLink.path}
                        className={`px-4 py-2.5 font-semibold transition-colors border-l-4 ${
                          location.pathname === subLink.path ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-transparent text-slate-600 hover:bg-slate-50 hover:text-blue-500 hover:border-blue-300'
                        }`}
                      >
                        {subLink.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative font-semibold transition-colors hover:text-blue-500 py-1 group ${
                    location.pathname === link.path 
                      ? (scrolled ? 'text-blue-600' : 'text-white font-bold') 
                      : (scrolled ? 'text-slate-700' : 'text-white/90')
                  }`}
                >
                  {link.name}
                  <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full ${location.pathname === link.path ? 'w-full' : ''}`}></span>
                </Link>
              )
            ))}
            <Link 
              to="/enroll" 
              className={`px-6 py-2 rounded-full font-semibold transition-all transform hover:scale-105 ${
                !scrolled 
                ? 'bg-white text-blue-600 hover:bg-blue-50'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md'
              }`}
            >
              ভর্তি হোন
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md transition-colors ${!scrolled ? 'text-white hover:bg-white/10' : 'text-slate-800 hover:bg-slate-100'}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link, idx) => (
                link.isDropdown ? (
                  <div key={idx} className="space-y-1 pb-2">
                    <div className="px-4 py-2 text-slate-400 font-bold uppercase text-sm tracking-wider">{link.name}</div>
                    <div className="pl-4 border-l-2 border-slate-100 ml-4 space-y-1">
                      {link.subLinks.map((subLink, subIdx) => (
                        <Link
                          key={subIdx}
                          to={subLink.path}
                          onClick={() => setIsOpen(false)}
                          className={`block px-4 py-2.5 rounded-xl text-lg font-medium transition-all ${
                            location.pathname === subLink.path 
                            ? 'bg-blue-50 text-blue-600' 
                            : 'text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            {subLink.name}
                            <ChevronRight size={18} className={location.pathname === subLink.path ? 'opacity-100' : 'opacity-0' } />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-lg font-medium transition-all ${
                      location.pathname === link.path 
                      ? 'bg-blue-50 text-blue-600' 
                      : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      {link.name}
                      <ChevronRight size={18} className={location.pathname === link.path ? 'opacity-100' : 'opacity-0' } />
                    </div>
                  </Link>
                )
              ))}
              <div className="pt-4 px-4">
                <Link
                  to="/enroll"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg"
                >
                  ভর্তি হোন
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
