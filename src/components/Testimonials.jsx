import React from 'react'
import { Play, Star, Quote } from 'lucide-react'

const Testimonials = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Pelanggan Setia Kami</h2>
          <p className="section-subtitle">
            Dengarkan pengalaman langsung dari pelanggan kami yang telah menggunakan layanan Manado Trans
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Testimonial Image */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Happy Customers"
                className="w-full h-96 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="text-sm text-gray-600 ml-2">5.0 (200+ ulasan)</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Tim Wisata dari Jakarta</h3>
                <p className="text-gray-600 text-sm">
                  "Pengalaman yang luar biasa! Tim Manado Trans sangat profesional dan ramah. 
                  Mobil bersih, driver berpengalaman, dan harga sangat terjangkau."
                </p>
              </div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
              ⭐ Pelanggan Puas
            </div>
          </div>

          {/* Video Testimonial */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="relative h-96 bg-gradient-to-br from-blue-600 to-blue-700">
                <img 
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Video Thumbnail"
                  className="w-full h-full object-cover opacity-50"
                />
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-20 h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all duration-300 transform hover:scale-110 shadow-lg group">
                    <Play className="w-8 h-8 text-blue-600 ml-1 group-hover:ml-2 transition-all duration-300" />
                  </button>
                </div>

                {/* Video Info */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                    <h3 className="font-semibold text-gray-800 mb-1">Manado Trans Travel & Tour</h3>
                    <p className="text-sm text-gray-600">Testimoni lengkap dari pelanggan kami</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Testimonials */}
            <div className="mt-8 space-y-4">
              <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-blue-500">
                <div className="flex items-start gap-3">
                  <Quote className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-700 text-sm mb-2">
                      "Driver sangat ramah dan tahu banyak tentang tempat wisata di Manado. 
                      Perjalanan jadi lebih menyenangkan!"
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">MJ</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">Michael Johnson</p>
                        <p className="text-xs text-gray-500">Pelanggan dari Surabaya</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-yellow-500">
                <div className="flex items-start gap-3">
                  <Quote className="w-6 h-6 text-yellow-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-700 text-sm mb-2">
                      "Paket wisata Bunaken yang kami pilih sangat worth it! 
                      Snorkeling di spot terbaik dengan pemandangan yang indah."
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">LS</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">Lisa Smith</p>
                        <p className="text-xs text-gray-500">Pelanggan dari Bandung</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Bergabunglah dengan Ribuan Pelanggan Puas</h3>
            <p className="text-blue-100 mb-6">
              Jangan ragu untuk merasakan pengalaman perjalanan terbaik bersama Manado Trans. 
              Booking sekarang dan dapatkan penawaran spesial!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
                Pesan Sekarang
              </button>
              <button className="btn border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3">
                Lihat Testimoni Lainnya
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
