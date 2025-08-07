import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Search, User, Facebook, Instagram, MessageCircle } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const isHomePage = location.pathname === '/'

  const scrollToSection = (sectionId) => {
    if (isHomePage) {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  const navigateToSection = (sectionId) => {
    if (isHomePage) {
      // Jika sudah di home, langsung scroll ke section
      scrollToSection(sectionId)
    } else {
      // Jika di halaman lain, navigate ke home dulu, lalu scroll ke section
      navigate('/')
      // Delay sedikit agar halaman home sudah ter-render
      setTimeout(() => {
        const element = document.getElementById(sectionId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    }
  }

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">MT</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Manado Trans</h1>
              <p className="text-sm text-gray-600 -mt-1">Travel & Tour</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {isHomePage ? (
              <>
                <button 
                  onClick={() => scrollToSection('home')} 
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
                >
                  Home
                </button>
                <button 
                  onClick={() => scrollToSection('paket-tour')} 
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
                >
                  Paket Tour
                </button>
                <button 
                  onClick={() => scrollToSection('rental-mobil')} 
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
                >
                  Rental Mobil
                </button>
                <button 
                  onClick={() => scrollToSection('tentang')} 
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
                >
                  Tentang Kami
                </button>
                <button 
                  onClick={() => scrollToSection('kontak')} 
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
                >
                  Kontak Kami
                </button>
              </>
            ) : (
              <>
                <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
                  Home
                </Link>
                <button 
                  onClick={() => navigateToSection('paket-tour')}
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
                >
                  Paket Tour
                </button>
                <button 
                  onClick={() => navigateToSection('rental-mobil')}
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
                >
                  Rental Mobil
                </button>
                <button 
                  onClick={() => navigateToSection('tentang')}
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
                >
                  Tentang Kami
                </button>
                <button 
                  onClick={() => navigateToSection('kontak')}
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
                >
                  Kontak Kami
                </button>
              </>
            )}
          </nav>

          {/* Social Icons & Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="#" className="text-blue-600 hover:text-blue-800 transition-colors duration-200 p-2 rounded-lg hover:bg-blue-50">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-pink-600 hover:text-pink-800 transition-colors duration-200 p-2 rounded-lg hover:bg-pink-50">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-green-600 hover:text-green-800 transition-colors duration-200 p-2 rounded-lg hover:bg-green-50">
              <MessageCircle size={20} />
            </a>
            <button className="p-2 text-gray-600 hover:text-blue-600 transition-colors duration-200 rounded-lg hover:bg-gray-50">
              <Search size={20} />
            </button>
            <button className="p-2 text-gray-600 hover:text-blue-600 transition-colors duration-200 rounded-lg hover:bg-gray-50">
              <User size={20} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-blue-600 transition-colors duration-200 rounded-lg hover:bg-gray-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 bg-white">
            <nav className="flex flex-col space-y-4 px-4">
              {isHomePage ? (
                <>
                  <button 
                    onClick={() => {
                      scrollToSection('home')
                      setIsMenuOpen(false)
                    }} 
                    className="text-left text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                  >
                    Home
                  </button>
                  <button 
                    onClick={() => {
                      scrollToSection('paket-tour')
                      setIsMenuOpen(false)
                    }} 
                    className="text-left text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                  >
                    Paket Tour
                  </button>
                  <button 
                    onClick={() => {
                      scrollToSection('rental-mobil')
                      setIsMenuOpen(false)
                    }} 
                    className="text-left text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                  >
                    Rental Mobil
                  </button>
                  <button 
                    onClick={() => {
                      scrollToSection('tentang')
                      setIsMenuOpen(false)
                    }} 
                    className="text-left text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                  >
                    Tentang Kami
                  </button>
                  <button 
                    onClick={() => {
                      scrollToSection('kontak')
                      setIsMenuOpen(false)
                    }} 
                    className="text-left text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                  >
                    Kontak Kami
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    to="/" 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                  >
                    Home
                  </Link>
                  <button 
                    onClick={() => {
                      navigateToSection('paket-tour')
                      setIsMenuOpen(false)
                    }}
                    className="text-left text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                  >
                    Paket Tour
                  </button>
                  <button 
                    onClick={() => {
                      navigateToSection('rental-mobil')
                      setIsMenuOpen(false)
                    }}
                    className="text-left text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                  >
                    Rental Mobil
                  </button>
                  <button 
                    onClick={() => {
                      navigateToSection('tentang')
                      setIsMenuOpen(false)
                    }}
                    className="text-left text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                  >
                    Tentang Kami
                  </button>
                  <button 
                    onClick={() => {
                      navigateToSection('kontak')
                      setIsMenuOpen(false)
                    }}
                    className="text-left text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                  >
                    Kontak Kami
                  </button>
                </>
              )}
            </nav>
            <div className="flex items-center space-x-4 mt-6 pt-6 border-t border-gray-200 px-4">
              <a href="#" className="text-blue-600 hover:text-blue-800 transition-colors duration-200 p-2 rounded-lg hover:bg-blue-50">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-pink-600 hover:text-pink-800 transition-colors duration-200 p-2 rounded-lg hover:bg-pink-50">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-green-600 hover:text-green-800 transition-colors duration-200 p-2 rounded-lg hover:bg-green-50">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
