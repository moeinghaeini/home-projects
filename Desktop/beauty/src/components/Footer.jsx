import React from 'react'
import { Link } from 'react-router-dom'
import { FiGithub, FiTwitter, FiLinkedin, FiInstagram } from 'react-icons/fi'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h4 className="text-3xl font-bold mb-4 gradient-text">
              Beautiful
            </h4>
            <p className="text-white/70 leading-relaxed">
              Creating beautiful, modern websites that captivate and inspire. 
              Built with passion and attention to detail.
            </p>
          </div>
          <div>
            <h5 className="text-lg font-bold mb-4">Links</h5>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-white/70 hover:text-white hover:pl-1 transition-all">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/70 hover:text-white hover:pl-1 transition-all">
                  About
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-white/70 hover:text-white hover:pl-1 transition-all">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/social" className="text-white/70 hover:text-white hover:pl-1 transition-all">
                  Social
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-lg font-bold mb-4">Resources</h5>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="text-white/70 hover:text-white hover:pl-1 transition-all">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-white hover:pl-1 transition-all">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-white hover:pl-1 transition-all">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-white hover:pl-1 transition-all">
                  Documentation
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-lg font-bold mb-4">Follow Us</h5>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white hover:bg-gradient-to-r hover:from-[#667eea] hover:to-[#764ba2] hover:-translate-y-1 transition-all" aria-label="GitHub">
                <FiGithub />
              </a>
              <a href="#" className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white hover:bg-gradient-to-r hover:from-[#667eea] hover:to-[#764ba2] hover:-translate-y-1 transition-all" aria-label="Twitter">
                <FiTwitter />
              </a>
              <a href="#" className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white hover:bg-gradient-to-r hover:from-[#667eea] hover:to-[#764ba2] hover:-translate-y-1 transition-all" aria-label="LinkedIn">
                <FiLinkedin />
              </a>
              <a href="#" className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white hover:bg-gradient-to-r hover:from-[#667eea] hover:to-[#764ba2] hover:-translate-y-1 transition-all" aria-label="Instagram">
                <FiInstagram />
              </a>
            </div>
          </div>
        </div>
        <div className="text-center pt-8 border-t border-white/10 text-white/60">
          <p>&copy; {currentYear} Beautiful. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
