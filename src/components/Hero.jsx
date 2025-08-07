import React from 'react'
import { ArrowRight, MapPin, Calendar, Users } from 'lucide-react'

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-600/80">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80')`,
            filter: 'blur(2px)'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            Rental Mobil Manado & 
            <span className="block text-yellow-400 mt-2">Paket Tour Manado</span>
            <span className="block text-3xl md:text-4xl lg:text-5xl text-blue-200 mt-4">Bunaken</span>
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-blue-100 mb-12 max-w-4xl mx-auto leading-relaxed">
            Nikmati perjalanan tak terlupakan dengan layanan rental mobil terpercaya dan paket wisata eksklusif di Manado dan Bunaken
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <button className="btn btn-primary text-lg px-10 py-5 flex items-center gap-3 group text-xl font-bold">
            Lihat Harga
            <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>
          <button className="btn btn-secondary text-lg px-10 py-5 text-xl font-bold">
            Pesan Sekarang
          </button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
            <MapPin className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
            <h3 className="text-2xl font-bold mb-4">Lokasi Strategis</h3>
            <p className="text-blue-100 text-lg leading-relaxed">Berada di pusat kota Manado dengan akses mudah ke semua destinasi wisata</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
            <Calendar className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
            <h3 className="text-2xl font-bold mb-4">Fleksibel</h3>
            <p className="text-blue-100 text-lg leading-relaxed">Booking mudah, pembayaran aman, dan jadwal yang fleksibel sesuai kebutuhan Anda</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
            <Users className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
            <h3 className="text-2xl font-bold mb-4">Tim Profesional</h3>
            <p className="text-blue-100 text-lg leading-relaxed">Driver berpengalaman dan tim yang siap melayani perjalanan Anda dengan maksimal</p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-white rounded-full flex justify-center">
          <div className="w-2 h-4 bg-white rounded-full mt-3 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
