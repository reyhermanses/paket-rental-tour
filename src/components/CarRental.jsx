import React from 'react'
import { Link } from 'react-router-dom'
import { Car, Snowflake, User, Star } from 'lucide-react'

const CarRental = () => {
  const cars = [
    {
      id: 1,
      name: 'Toyota Avanza',
      price: 'Rp 350.000',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['AC', 'Driver', 'Full Tank'],
      rating: 4.8,
      reviews: 156
    },
    {
      id: 2,
      name: 'Toyota Innova',
      price: 'Rp 450.000',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['AC', 'Driver', 'Full Tank', '7 Seats'],
      rating: 4.9,
      reviews: 203
    },
    {
      id: 3,
      name: 'Toyota Rush',
      price: 'Rp 400.000',
      image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['AC', 'Driver', 'SUV'],
      rating: 4.7,
      reviews: 89
    },
    {
      id: 4,
      name: 'Toyota Hiace',
      price: 'Rp 550.000',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['AC', 'Driver', '12 Seats', 'Group Tour'],
      rating: 4.6,
      reviews: 67
    }
  ]

  return (
    <section id="rental-mobil" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="section-title">Layanan Rental Mobil Kami</h2>
          <p className="section-subtitle">
            Pilihan mobil berkualitas dengan harga terjangkau untuk perjalanan Anda di Manado
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cars.map((car) => (
            <div key={car.id} className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 overflow-hidden group">
              {/* Car Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Car size={24} />
                    <span className="font-bold text-lg">{car.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star size={18} className="text-yellow-300 fill-current" />
                    <span className="text-sm font-semibold">{car.rating}</span>
                  </div>
                </div>
              </div>

              {/* Car Image */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={car.image} 
                  alt={car.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>

              {/* Features */}
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-6">
                  {car.features.map((feature, index) => (
                    <span 
                      key={index}
                      className="px-3 py-2 bg-blue-100 text-blue-700 text-sm rounded-full font-semibold"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Rating & Reviews */}
                <div className="flex items-center justify-between mb-6 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Star size={16} className="text-yellow-400 fill-current" />
                    <span className="font-semibold">{car.rating}</span>
                    <span>({car.reviews} ulasan)</span>
                  </div>
                </div>

                {/* Price & Button */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold text-gray-800">{car.price}</p>
                    <p className="text-sm text-gray-500">per hari</p>
                  </div>
                  <Link 
                    to={`/car/${car.id}`}
                    className="btn btn-primary text-sm px-6 py-3 font-bold"
                  >
                    Lihat Detail
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-20 text-center">
          <div className="bg-white rounded-3xl shadow-xl p-12 max-w-6xl mx-auto">
            <h3 className="text-3xl font-bold text-gray-800 mb-8">Mengapa Memilih Rental Mobil Kami?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <Snowflake className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">AC Dingin</h4>
                  <p className="text-gray-600">Semua mobil dilengkapi AC yang nyaman</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center">
                  <User className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Driver Profesional</h4>
                  <p className="text-gray-600">Driver berpengalaman dan ramah</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center">
                  <Star className="w-8 h-8 text-yellow-600" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Terpercaya</h4>
                  <p className="text-gray-600">Layanan terbaik dengan harga terjangkau</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CarRental
