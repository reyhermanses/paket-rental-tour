import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Star, MapPin, Calendar, Users, Clock, CheckCircle, Heart, Share2 } from 'lucide-react'

const TourDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedParticipants, setSelectedParticipants] = useState('2')
  const [isFavorite, setIsFavorite] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0) // State untuk gambar yang dipilih

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Data paket tour (dalam praktik nyata ini akan dari API)
  const tourData = {
    1: {
      id: 1,
      name: 'EXPLORE - JUMP START DAY',
      price: 250000,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      ],
      duration: '1 Hari',
      participants: '2-8 Orang',
      rating: 4.9,
      reviews: 234,
      description: 'Jelajahi keindahan Manado dengan paket wisata sehari penuh yang mencakup destinasi terbaik. Nikmati pengalaman wisata yang tak terlupakan dengan pemandu lokal yang berpengalaman.',
      highlights: ['Bunaken Island', 'City Tour', 'Local Food', 'Snorkeling', 'Sunset View'],
      itinerary: [
        {
          time: '08:00',
          activity: 'Meeting Point di Hotel',
          description: 'Penjemputan dari hotel dan briefing perjalanan'
        },
        {
          time: '09:00',
          activity: 'Perjalanan ke Bunaken',
          description: 'Naik kapal menuju Pulau Bunaken'
        },
        {
          time: '10:30',
          activity: 'Snorkeling di Bunaken',
          description: 'Menikmati keindahan bawah laut Bunaken'
        },
        {
          time: '12:00',
          activity: 'Makan Siang',
          description: 'Makan siang dengan hidangan lokal'
        },
        {
          time: '14:00',
          activity: 'City Tour Manado',
          description: 'Mengunjungi tempat-tempat menarik di Manado'
        },
        {
          time: '17:00',
          activity: 'Sunset di Pantai',
          description: 'Menikmati sunset sambil bersantai'
        },
        {
          time: '18:30',
          activity: 'Kembali ke Hotel',
          description: 'Perjalanan kembali ke hotel'
        }
      ],
      includes: ['Transportasi', 'Makan Siang', 'Snorkeling Gear', 'Pemandu Lokal', 'Asuransi', 'Air Mineral'],
      excludes: ['Tiket Pesawat', 'Hotel', 'Makan Pagi & Malam', 'Tips Pemandu'],
      location: 'Manado & Bunaken',
      available: true
    },
    2: {
      id: 2,
      name: 'EXPLORE - SNORKELING',
      price: 350000,
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      ],
      duration: '1 Hari',
      participants: '2-6 Orang',
      rating: 4.8,
      reviews: 189,
      description: 'Nikmati keindahan bawah laut Bunaken dengan snorkeling di spot terbaik. Pengalaman snorkeling yang aman dan menyenangkan dengan pemandu profesional.',
      highlights: ['Snorkeling Gear', 'Boat Trip', 'Lunch', 'Professional Guide', 'Safety Equipment'],
      itinerary: [
        {
          time: '07:00',
          activity: 'Meeting Point',
          description: 'Penjemputan dan briefing snorkeling'
        },
        {
          time: '08:00',
          activity: 'Perjalanan ke Bunaken',
          description: 'Naik kapal menuju spot snorkeling'
        },
        {
          time: '09:30',
          activity: 'Snorkeling Session 1',
          description: 'Snorkeling di spot pertama'
        },
        {
          time: '11:30',
          activity: 'Makan Siang',
          description: 'Makan siang di atas kapal'
        },
        {
          time: '13:00',
          activity: 'Snorkeling Session 2',
          description: 'Snorkeling di spot kedua'
        },
        {
          time: '15:00',
          activity: 'Kembali ke Manado',
          description: 'Perjalanan kembali ke dermaga'
        }
      ],
      includes: ['Snorkeling Gear', 'Boat Trip', 'Lunch', 'Professional Guide', 'Safety Equipment', 'Photos'],
      excludes: ['Hotel', 'Transportasi dari Hotel', 'Tips', 'Personal Items'],
      location: 'Bunaken Marine Park',
      available: true
    }
  }

  const tour = tourData[id] || tourData[1]

  const calculateTotalPrice = () => {
    return tour.price * parseInt(selectedParticipants)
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
            <h1 className="text-xl font-bold text-gray-800">Detail Paket Tour</h1>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setIsFavorite(!isFavorite)}
                className={`p-2 rounded-lg transition-colors ${isFavorite ? 'text-red-500 bg-red-50' : 'text-gray-600 hover:text-red-500'}`}
              >
                <Heart size={20} className={isFavorite ? 'fill-current' : ''} />
              </button>
              <button className="p-2 text-gray-600 hover:text-blue-600 transition-colors rounded-lg">
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Tour Images */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="relative h-96">
                <img 
                  src={tour.images[selectedImage]} 
                  alt={tour.name}
                  className="w-full h-full object-cover transition-all duration-300"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                  <Star size={16} className="text-yellow-400 fill-current" />
                  <span className="text-sm font-semibold">{tour.rating}</span>
                </div>
              </div>
              
              {/* Thumbnail Images */}
              <div className="p-4 flex gap-4 overflow-x-auto">
                {tour.images.map((img, index) => (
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
                      alt={`${tour.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Tour Info */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">{tour.name}</h1>
                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin size={16} />
                      <span>{tour.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star size={16} className="text-yellow-400 fill-current" />
                      <span>{tour.rating} ({tour.reviews} ulasan)</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-blue-600">{formatPrice(tour.price)}</p>
                  <p className="text-gray-500">per orang</p>
                </div>
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed">{tour.description}</p>

              {/* Highlights */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Highlights</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {tour.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-green-500" />
                      <span className="text-gray-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Itinerary */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Itinerary</h3>
                <div className="space-y-4">
                  {tour.itinerary.map((item, index) => (
                    <div key={index} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="text-center min-w-[60px]">
                        <p className="font-bold text-blue-600">{item.time}</p>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800 mb-1">{item.activity}</h4>
                        <p className="text-gray-600 text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Includes & Excludes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Yang Termasuk</h3>
                  <div className="space-y-2">
                    {tour.includes.map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle size={16} className="text-green-500" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Yang Tidak Termasuk</h3>
                  <div className="space-y-2">
                    {tour.excludes.map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-red-500 rounded-full flex items-center justify-center">
                          <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                        </div>
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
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
                    Tanggal Tour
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
                    Jumlah Peserta
                  </label>
                  <select 
                    value={selectedParticipants}
                    onChange={(e) => setSelectedParticipants(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="1">1 Orang</option>
                    <option value="2">2 Orang</option>
                    <option value="3">3 Orang</option>
                    <option value="4">4 Orang</option>
                    <option value="5">5 Orang</option>
                    <option value="6">6 Orang</option>
                    <option value="7">7 Orang</option>
                    <option value="8">8 Orang</option>
                  </select>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Harga per orang</span>
                    <span className="font-semibold">{formatPrice(tour.price)}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Jumlah peserta</span>
                    <span className="font-semibold">{selectedParticipants} orang</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between">
                      <span className="text-lg font-bold text-gray-800">Total</span>
                      <span className="text-lg font-bold text-blue-600">{formatPrice(calculateTotalPrice())}</span>
                    </div>
                  </div>
                </div>

                <button className="w-full btn btn-secondary text-lg py-4 font-bold">
                  Pesan Sekarang
                </button>

                <div className="text-center">
                  <p className="text-sm text-gray-500">
                    Gratis pembatalan hingga 24 jam sebelum tour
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

export default TourDetail
