import Link from 'next/link';
import Layout from '@/components/layout/Layout';

export default function HomePage() {
  return (
    <Layout className="bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Buat Undangan Digital
            <span className="block text-purple-600">Yang Tak Terlupakan</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Hadirkan momen spesial Anda dengan undangan digital yang elegan, mudah dibagikan, 
            dan ramah lingkungan. Mulai dalam hitungan menit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              href="/register"
              className="bg-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-purple-700 transition-colors shadow-lg"
            >
              🎉 Buat Undangan Gratis
            </Link>
            <Link 
              href="/templates"
              className="border border-purple-600 text-purple-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-purple-50 transition-colors"
            >
              👀 Lihat Template
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Mengapa Memilih UndanganDigital?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Platform undangan digital dengan fitur terlengkap untuk kebutuhan spesial Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            Siap Membuat Undangan Anda?
          </h2>
          <p className="text-purple-100 text-lg mb-8">
            Bergabung dengan ribuan pengguna yang telah mempercayakan undangan spesial mereka kepada kami
          </p>
          <Link 
            href="/register"
            className="bg-white text-purple-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-purple-50 transition-colors inline-block"
          >
            Mulai Sekarang - Gratis!
          </Link>
        </div>
      </section>
    </Layout>
  );
}

const features = [
  {
    icon: '⚡',
    title: 'Cepat & Mudah',
    description: 'Buat undangan profesional dalam 5 menit tanpa perlu skill desain'
  },
  {
    icon: '🎨',
    title: 'Template Menarik',
    description: 'Pilih dari berbagai template elegan yang bisa disesuaikan'
  },
  {
    icon: '📱',
    title: 'Responsive',
    description: 'Tampil sempurna di semua device - desktop, tablet, dan mobile'
  },
  {
    icon: '🔗',
    title: 'Mudah Dibagikan',
    description: 'Bagikan via WhatsApp, Instagram, email dengan satu klik'
  },
  {
    icon: '🌱',
    title: 'Ramah Lingkungan',
    description: 'Kurangi penggunaan kertas, selamatkan lingkungan'
  },
  {
    icon: '💰',
    title: 'Hemat Biaya',
    description: 'Lebih ekonomis dibanding undangan konvensional'
  }
];