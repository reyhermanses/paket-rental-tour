import React from 'react'
import { Car, Award, FileText, DollarSign, Shield, Clock, Heart, Users } from 'lucide-react'

const WhyChooseUs = () => {
  const reasons = [
    {
      id: 1,
      icon: Car,
      title: 'Kendaraan Terpercaya',
      description: 'Semua kendaraan kami terawat dengan baik dan selalu dalam kondisi prima untuk perjalanan Anda',
      color: 'blue'
    },
    {
      id: 2,
      icon: Award,
      title: 'Layanan Profesional',
      description: 'Tim kami berpengalaman dan siap memberikan layanan terbaik dengan standar profesional tinggi',
      color: 'green'
    },
    {
      id: 3,
      icon: FileText,
      title: 'Proses Mudah',
      description: 'Booking dan pembayaran yang mudah, cepat, dan aman dengan berbagai metode pembayaran',
      color: 'purple'
    },
    {
      id: 4,
      icon: DollarSign,
      title: 'Harga Terjangkau',
      description: 'Kami menawarkan harga terbaik dengan kualitas layanan yang tidak diragukan lagi',
      color: 'yellow'
    },
    {
      id: 5,
      icon: Shield,
      title: 'Keamanan Terjamin',
      description: 'Asuransi perjalanan dan keamanan penuh untuk memberikan ketenangan pikiran Anda',
      color: 'red'
    },
    {
      id: 6,
      icon: Clock,
      title: 'Tepat Waktu',
      description: 'Kami selalu tepat waktu dan menghargai setiap menit dari jadwal perjalanan Anda',
      color: 'indigo'
    }
  ]

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      yellow: 'bg-yellow-100 text-yellow-600',
      red: 'bg-red-100 text-red-600',
      indigo: 'bg-indigo-100 text-indigo-600'
    }
    return colors[color] || colors.blue
  }

  return (
    <section id="tentang" className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Kenapa Memilih Kami?
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Kami berkomitmen memberikan pengalaman perjalanan terbaik dengan layanan berkualitas tinggi
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason) => (
            <div key={reason.id} className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 group">
              <div className={`w-16 h-16 ${getColorClasses(reason.color)} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <reason.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{reason.title}</h3>
              <p className="text-blue-100 leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-white mb-2">500+</div>
                <p className="text-blue-100">Pelanggan Puas</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">50+</div>
                <p className="text-blue-100">Destinasi Wisata</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">5+</div>
                <p className="text-blue-100">Tahun Pengalaman</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">24/7</div>
                <p className="text-blue-100">Layanan Support</p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Preview */}
        <div className="mt-16 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Heart className="w-6 h-6 text-red-400 fill-current" />
              <span className="text-white font-semibold">Testimoni Pelanggan</span>
              <Heart className="w-6 h-6 text-red-400 fill-current" />
            </div>
            <blockquote className="text-xl text-blue-100 italic mb-6 max-w-3xl mx-auto">
              "Perjalanan yang luar biasa! Tim Manado Trans sangat profesional dan ramah. 
              Mobil bersih, driver berpengalaman, dan harga sangat terjangkau. 
              Pasti akan menggunakan jasa mereka lagi!"
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <p className="text-white font-semibold">Sarah Johnson</p>
                <p className="text-blue-200 text-sm">Pelanggan dari Jakarta</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
