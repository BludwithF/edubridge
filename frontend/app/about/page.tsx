import Link from 'next/link'
import { Target, Eye, Heart, Users, ArrowRight } from 'lucide-react'

const values = [
  {
    icon: Heart,
    title: 'Inklusif',
    desc: 'Pendidikan berkualitas adalah hak semua orang, tanpa batas geografis dan ekonomi.',
    color: 'bg-blush-50 text-blush-500',
  },
  {
    icon: Target,
    title: 'Berdampak',
    desc: 'Setiap sesi belajar dirancang untuk menghasilkan perubahan nyata dalam karier peserta.',
    color: 'bg-lavender-50 text-lavender-500',
  },
  {
    icon: Users,
    title: 'Kolaboratif',
    desc: 'Kami percaya belajar bersama lebih kuat daripada belajar sendiri.',
    color: 'bg-sage-50 text-sage-500',
  },
]

const team = [
  { name: 'Rina Kartika', role: 'CEO & Co-Founder', bg: 'from-blush-300 to-blush-400' },
  { name: 'Dimas Prasetyo', role: 'Head of Technology', bg: 'from-lavender-300 to-lavender-400' },
  { name: 'Sari Wulandari', role: 'Head of Education', bg: 'from-sage-300 to-sage-400' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="badge mb-4">Tentang EduBridge</span>
          <h1 className="section-title mb-6">
            Kami Hadir untuk Menutup{' '}
            <span className="text-blush-500">Kesenjangan Pendidikan</span>
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto">
            EduBridge lahir dari keyakinan bahwa setiap pelajar Indonesia berhak mendapatkan
            akses ke bimbingan belajar berkualitas tinggi, terlepas dari latar belakang mereka.
          </p>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Visi */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blush-50 to-blush-100 p-8 border border-blush-200">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blush-200 rounded-full -translate-y-1/2 translate-x-1/2 opacity-30" />
              <div className="relative">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-blush-500 mb-6">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Visi</h2>
                <p className="text-gray-600 leading-relaxed">
                  Menjadi platform edukasi profesional terdepan di Asia Tenggara yang
                  mendemokratisasi akses terhadap bimbingan belajar berkualitas, sehingga
                  setiap individu memiliki kesempatan yang sama untuk meraih karier impian mereka.
                </p>
              </div>
            </div>

            {/* Misi */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-lavender-50 to-lavender-100 p-8 border border-lavender-200">
              <div className="absolute top-0 right-0 w-32 h-32 bg-lavender-200 rounded-full -translate-y-1/2 translate-x-1/2 opacity-30" />
              <div className="relative">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-lavender-500 mb-6">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Misi</h2>
                <ul className="space-y-3 text-gray-600">
                  {[
                    'Menyediakan program bimbingan sertifikasi industri yang relevan dan terkini',
                    'Menghubungkan pelajar dengan mentor berpengalaman di bidangnya',
                    'Membantu persiapan beasiswa dalam dan luar negeri secara komprehensif',
                    'Mengembangkan ekosistem belajar yang inklusif dan kolaboratif',
                  ].map((m, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-lavender-500 text-white text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span className="text-sm leading-relaxed">{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-soft-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="badge mb-4">Cerita Kami</span>
          <h2 className="section-title mb-6">Dimulai dari Keresahan Nyata</h2>
          <p className="text-gray-500 leading-relaxed mb-6">
            Pada tahun 2022, para pendiri EduBridge menyaksikan langsung bagaimana banyak
            pelajar berbakat di daerah terpencil kesulitan mendapatkan akses ke bimbingan
            belajar yang setara dengan mereka di kota besar.
          </p>
          <p className="text-gray-500 leading-relaxed">
            Dari keresahan itu, lahirlah EduBridge — sebuah jembatan yang menghubungkan
            potensi tanpa batas dengan mentor terbaik, program terstruktur, dan komunitas
            yang saling mendukung.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="section-title">Nilai yang Kami Pegang</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div key={i} className="card-soft text-center">
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5 ${v.color}`}>
                  <v.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-soft-gradient">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="badge mb-4">Tim Kami</span>
            <h2 className="section-title">Orang-orang di Balik EduBridge</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {team.map((t, i) => (
              <div key={i} className="card-soft text-center">
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${t.bg} mx-auto mb-4 flex items-center justify-center`}>
                  <span className="text-2xl font-bold text-white">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div className="font-semibold text-gray-800">{t.name}</div>
                <div className="text-sm text-blush-500 mt-1">{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blush-500 to-lavender-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Bergabunglah dengan Kami</h2>
          <p className="text-blush-100 mb-8">Jadilah bagian dari komunitas pelajar EduBridge yang terus berkembang.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-blush-600 font-semibold px-8 py-4 rounded-full hover:bg-blush-50 transition-colors shadow-lg">
            Konsultasi Gratis <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  )
}
