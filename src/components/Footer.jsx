import React from 'react'
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, MessageCircle, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">MT</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold">Manado Trans</h3>
                <p className="text-gray-400">Travel & Tour</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Layanan rental mobil dan paket wisata terpercaya di Manado dan Bunaken. 
              Kami berkomitmen memberikan pengalaman perjalanan terbaik dengan layanan berkualitas tinggi.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-200">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors duration-200">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors duration-200">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6">Layanan Kami</h4>
            <ul className="space-y-3">
              <li><a href="#rental-mobil" className="text-gray-300 hover:text-white transition-colors duration-200">Rental Mobil</a></li>
              <li><a href="#paket-tour" className="text-gray-300 hover:text-white transition-colors duration-200">Paket Tour</a></li>
              <li><a href="#tentang" className="text-gray-300 hover:text-white transition-colors duration-200">Tentang Kami</a></li>
              <li><a href="#kontak" className="text-gray-300 hover:text-white transition-colors duration-200">Kontak</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Testimoni</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-6">Kontak Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin size={20} className="text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 text-sm">Jl. Sam Ratulangi No. 123</p>
                  <p className="text-gray-300 text-sm">Manado, Sulawesi Utara</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={20} className="text-green-400 flex-shrink-0" />
                <p className="text-gray-300 text-sm">+62 812-3456-7890</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={20} className="text-purple-400 flex-shrink-0" />
                <p className="text-gray-300 text-sm">info@manadotrans.com</p>
              </div>
              <div className="flex items-center space-x-3">
                <Clock size={20} className="text-yellow-400 flex-shrink-0" />
                <p className="text-gray-300 text-sm">07:00 - 22:00 WITA</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Manado Trans. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Terms of Service</a>
              <button 
                onClick={scrollToTop}
                className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-200"
              >
                <ArrowUp size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
