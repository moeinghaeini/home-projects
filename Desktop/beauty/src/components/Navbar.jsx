import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FiMenu, FiX } from 'react-icons/fi'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (path) => location.pathname === path

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/98 backdrop-blur-md shadow-lg' 
        : 'bg-white/95 backdrop-blur-sm shadow-md'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="text-3xl font-bold gradient-text">
            Beautiful
          </Link>
          
          <button
            className="lg:hidden text-dark hover:text-primary transition-colors"
            onClick={() => setExpanded(!expanded)}
            aria-label="Toggle menu"
          >
            {expanded ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>

          <div className={`lg:flex items-center gap-2 ${
            expanded ? 'absolute top-20 left-0 right-0 bg-white shadow-lg flex flex-col p-4 lg:static lg:shadow-none lg:bg-transparent' : 'hidden'
          }`}>
            <NavLink to="/" isActive={isActive('/')} onClick={() => setExpanded(false)}>
              Home
            </NavLink>
            <NavLink to="/about" isActive={isActive('/about')} onClick={() => setExpanded(false)}>
              About
            </NavLink>
            <NavLink to="/gallery" isActive={isActive('/gallery')} onClick={() => setExpanded(false)}>
              Gallery
            </NavLink>
            <NavLink to="/social" isActive={isActive('/social')} onClick={() => setExpanded(false)}>
              Social
            </NavLink>
            <NavLink to="/contact" isActive={isActive('/contact')} onClick={() => setExpanded(false)}>
              Contact
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  )
}

const NavLink = ({ to, children, isActive, onClick }) => {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`relative px-4 py-2 font-medium transition-all duration-300 ${
        isActive 
          ? 'text-primary' 
          : 'text-dark hover:text-primary'
      }`}
    >
      {children}
      {isActive && (
        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#667eea] to-[#764ba2]"></span>
      )}
    </Link>
  )
}

export default Navbar
