import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Star, MapPin, Calendar, Users, Car, Snowflake, Shield, Clock, CheckCircle } from 'lucide-react'

const CarDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedDuration, setSelectedDuration] = useState('1')
  const [selectedImage, setSelectedImage] = useState(0) // State untuk gambar yang dipilih

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Data mobil (dalam praktik nyata ini akan dari API)
  const carData = {
    1: {
      id: 1,
      name: 'Toyota Avanza',
      price: 350000,
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      ],
      features: ['AC', 'Driver', 'Full Tank', 'GPS', 'Insurance'],
      specs: {
        seats: '7 Seats',
        transmission: 'Automatic',
        fuel: 'Petrol',
        year: '2022',
        mileage: '50,000 km'
      },
      rating: 4.8,
      reviews: 156,
      description: 'Toyota Avanza adalah MPV yang nyaman dan efisien untuk perjalanan keluarga. Dilengkapi dengan fitur modern dan keamanan terbaik.',
      location: 'Manado City Center',
      available: true
    },
    2: {
      id: 2,
      name: 'Toyota Innova',
      price: 450000,
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      ],
      features: ['AC', 'Driver', 'Full Tank', '7 Seats', 'GPS', 'Insurance'],
      specs: {
        seats: '7 Seats',
        transmission: 'Automatic',
        fuel: 'Diesel',
        year: '2023',
        mileage: '30,000 km'
      },
      rating: 4.9,
      reviews: 203,
      description: 'Toyota Innova adalah MPV premium yang memberikan kenyamanan maksimal untuk perjalanan bisnis maupun keluarga.',
      location: 'Manado City Center',
      available: true
    }
  }

  const car = carData[id] || carData[1]

  const calculateTotalPrice = () => {
    return car.price * parseInt(selectedDuration)
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR'
    }).format(price)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button 
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft size={20} />
              <span>Kembali</span>
            </button>
            <h1 className="text-xl font-bold text-gray-800">Detail Mobil</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Car Images */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="relative h-96">
                <img 
                  src={car.images[selectedImage]} 
                  alt={car.name}
                  className="w-full h-full object-cover transition-all duration-300"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                  <Star size={16} className="text-yellow-400 fill-current" />
                  <span className="text-sm font-semibold">{car.rating}</span>
                </div>
              </div>
              
              {/* Thumbnail Images */}
              <div className="p-4 flex gap-4 overflow-x-auto">
                {car.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden transition-all duration-200 ${
                      selectedImage === index 
                        ? 'ring-2 ring-blue-500 ring-offset-2' 
                        : 'hover:opacity-80'
                    }`}
                  >
                    <img 
                      src={img} 
                      alt={`${car.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Car Info */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">{car.name}</h1>
                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin size={16} />
                      <span>{car.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star size={16} className="text-yellow-400 fill-current" />
                      <span>{car.rating} ({car.reviews} ulasan)</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-blue-600">{formatPrice(car.price)}</p>
                  <p className="text-gray-500">per hari</p>
                </div>
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed">{car.description}</p>

              {/* Features */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Fitur Utama</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {car.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-green-500" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specifications */}
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Spesifikasi</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Car size={24} className="text-blue-600 mx-auto mb-2" />
                    <p className="font-semibold text-gray-800">{car.specs.seats}</p>
                    <p className="text-sm text-gray-500">Kapasitas</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Snowflake size={24} className="text-blue-600 mx-auto mb-2" />
                    <p className="font-semibold text-gray-800">{car.specs.transmission}</p>
                    <p className="text-sm text-gray-500">Transmisi</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Shield size={24} className="text-blue-600 mx-auto mb-2" />
                    <p className="font-semibold text-gray-800">{car.specs.year}</p>
                    <p className="text-sm text-gray-500">Tahun</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Clock size={24} className="text-blue-600 mx-auto mb-2" />
                    <p className="font-semibold text-gray-800">{car.specs.mileage}</p>
                    <p className="text-sm text-gray-500">Kilometer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Pesan Sekarang</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tanggal Mulai
                  </label>
                  <input 
                    type="date" 
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Durasi Sewa
                  </label>
                  <select 
                    value={selectedDuration}
                    onChange={(e) => setSelectedDuration(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="1">1 Hari</option>
                    <option value="2">2 Hari</option>
                    <option value="3">3 Hari</option>
                    <option value="7">1 Minggu</option>
                    <option value="14">2 Minggu</option>
                    <option value="30">1 Bulan</option>
                  </select>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Harga per hari</span>
                    <span className="font-semibold">{formatPrice(car.price)}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Durasi</span>
                    <span className="font-semibold">{selectedDuration} hari</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between">
                      <span className="text-lg font-bold text-gray-800">Total</span>
                      <span className="text-lg font-bold text-blue-600">{formatPrice(calculateTotalPrice())}</span>
                    </div>
                  </div>
                </div>

                <button className="w-full btn btn-primary text-lg py-4 font-bold">
                  Pesan Sekarang
                </button>

                <div className="text-center">
                  <p className="text-sm text-gray-500">
                    Gratis pembatalan hingga 24 jam sebelum sewa
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CarDetail
