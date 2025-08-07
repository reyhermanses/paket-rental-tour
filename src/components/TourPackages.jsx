import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Clock, Users, Star, ArrowRight } from 'lucide-react'

const TourPackages = () => {
  const packages = [
    {
      id: 1,
      name: 'EXPLORE - JUMP START DAY',
      price: 'Rp 250.000',
      duration: '1 Hari',
      participants: '2-8 Orang',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.9,
      reviews: 234,
      description: 'Jelajahi keindahan Manado dengan paket wisata sehari penuh yang mencakup destinasi terbaik',
      highlights: ['Bunaken Island', 'City Tour', 'Local Food']
    },
    {
      id: 2,
      name: 'EXPLORE - SNORKELING',
      price: 'Rp 350.000',
      duration: '1 Hari',
      participants: '2-6 Orang',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.8,
      reviews: 189,
      description: 'Nikmati keindahan bawah laut Bunaken dengan snorkeling di spot terbaik',
      highlights: ['Snorkeling Gear', 'Boat Trip', 'Lunch']
    },
    {
      id: 3,
      name: 'RENTAL - LONG BOAT',
      price: 'Rp 500.000',
      duration: '1 Hari',
      participants: '4-12 Orang',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      rating: 4.7,
      reviews: 156,
      description: 'Sewa kapal long boat untuk perjalanan laut yang nyaman dan eksklusif',
      highlights: ['Private Boat', 'Captain', 'Safety Equipment']
    }
  ]

  return (
    <section id="paket-tour" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Paket Wisata Manado</h2>
          <p className="section-subtitle">
            Pilihan paket wisata terbaik untuk menjelajahi keindahan Manado dan Bunaken
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group border border-gray-100">
              {/* Package Header */}
              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-4 text-white">
                <h3 className="font-bold text-lg">{pkg.name}</h3>
              </div>

              {/* Package Image */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={pkg.image} 
                  alt={pkg.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                
                {/* Rating Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                  <Star size={14} className="text-yellow-400 fill-current" />
                  <span className="text-sm font-semibold text-gray-800">{pkg.rating}</span>
                </div>
              </div>

              {/* Package Details */}
              <div className="p-6">
                <p className="text-gray-600 mb-4">{pkg.description}</p>
                
                {/* Highlights */}
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Highlights:</h4>
                  <div className="flex flex-wrap gap-2">
                    {pkg.highlights.map((highlight, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full font-medium"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Package Info */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock size={16} />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users size={16} />
                    <span>{pkg.participants}</span>
                  </div>
                </div>

                {/* Price & Button */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-gray-800">{pkg.price}</p>
                    <p className="text-sm text-gray-500">per orang</p>
                  </div>
                  <Link 
                    to={`/tour/${pkg.id}`}
                    className="btn btn-secondary text-sm px-4 py-2 flex items-center gap-2 group"
                  >
                    Lihat Detail
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Reviews */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>{pkg.reviews} ulasan</span>
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-yellow-400 fill-current" />
                      <span>{pkg.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Butuh Paket Khusus?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Kami juga menyediakan paket wisata custom sesuai kebutuhan Anda. 
              Hubungi kami untuk konsultasi dan mendapatkan penawaran terbaik.
            </p>
            <button className="btn bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
              Konsultasi Sekarang
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TourPackages
