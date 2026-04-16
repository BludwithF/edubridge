import Link from 'next/link'
import { Code2, Globe, Award, Clock, Users, CheckCircle, ArrowRight } from 'lucide-react'

const programs = [
  {
    icon: Globe,
    badge: 'Populer',
    title: 'Kursus Next.js',
    subtitle: 'Full-Stack Web Development',
    desc: 'Kuasai framework React terpopuler untuk membangun web modern yang cepat dan SEO-friendly.',
    duration: '8 Minggu',
    students: '850+',
    level: 'Intermediate',
    price: 'Rp 1.299.000',
    color: 'border-blush-300 bg-blush-50',
    badgeColor: 'bg-blush-500 text-white',
    iconBg: 'bg-blush-100 text-blush-600',
    modules: [
      'Dasar Next.js 14 & App Router',
      'Server & Client Components',
      'Data Fetching & Caching',
      'Authentication dengan NextAuth',
      'Database integrasi (Prisma/Drizzle)',
      'Deployment ke Vercel',
    ],
  },
  {
    icon: Code2,
    badge: 'Best Value',
    title: 'Kursus Golang',
    subtitle: 'Backend Engineering',
    desc: 'Pelajari Go untuk membangun backend yang cepat, efisien, dan siap skala produksi.',
    duration: '10 Minggu',
    students: '620+',
    level: 'Beginner–Intermediate',
    price: 'Rp 1.499.000',
    color: 'border-lavender-300 bg-lavender-50',
    badgeColor: 'bg-lavender-500 text-white',
    iconBg: 'bg-lavender-100 text-lavender-600',
    modules: [
      'Fundamental Go & Goroutine',
      'REST API dengan Gin Framework',
      'Database dengan GORM',
      'Unit Testing & Benchmarking',
      'Docker & Containerization',
      'Microservices Architecture',
    ],
  },
  {
    icon: Award,
    badge: 'Premium',
    title: 'Persiapan Beasiswa',
    subtitle: 'Scholarship Readiness Program',
    desc: 'Bimbingan komprehensif untuk mendapatkan beasiswa dalam dan luar negeri impianmu.',
    duration: '12 Minggu',
    students: '430+',
    level: 'Semua Level',
    price: 'Rp 1.799.000',
    color: 'border-sage-300 bg-sage-50',
    badgeColor: 'bg-sage-500 text-white',
    iconBg: 'bg-sage-100 text-sage-600',
    modules: [
      'Profil & personal branding',
      'Penulisan essay beasiswa',
      'Persiapan wawancara',
      'TOEFL/IELTS preparation',
      'Rekomendasi surat & dokumen',
      'Database beasiswa terkini',
    ],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="badge mb-4">Program Kami</span>
          <h1 className="section-title mb-6">
            Pilih Jalur{' '}
            <span className="text-blush-500">Kariermu</span>
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto">
            Tiga program unggulan yang dirancang bersama praktisi industri
            untuk mempersiapkan kamu di dunia kerja nyata.
          </p>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((p, i) => (
              <div key={i} className={`relative rounded-3xl border-2 p-7 ${p.color} flex flex-col`}>
                {/* Badge */}
                <div className={`absolute -top-3 right-6 px-4 py-1 rounded-full text-xs font-semibold ${p.badgeColor}`}>
                  {p.badge}
                </div>

                {/* Icon & Title */}
                <div className={`inline-flex w-12 h-12 rounded-2xl items-center justify-center mb-5 ${p.iconBg}`}>
                  <p.icon className="w-6 h-6" />
                </div>
                <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">{p.subtitle}</div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">{p.title}</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{p.desc}</p>

                {/* Meta */}
                <div className="flex flex-wrap gap-3 mb-5 text-xs">
                  <span className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full text-gray-600 border border-gray-100">
                    <Clock className="w-3.5 h-3.5" /> {p.duration}
                  </span>
                  <span className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full text-gray-600 border border-gray-100">
                    <Users className="w-3.5 h-3.5" /> {p.students} siswa
                  </span>
                  <span className="bg-white px-3 py-1.5 rounded-full text-gray-600 border border-gray-100">
                    {p.level}
                  </span>
                </div>

                {/* Modules */}
                <div className="mb-6 flex-1">
                  <div className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-3">Materi Utama</div>
                  <ul className="space-y-2">
                    {p.modules.map((m, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-sage-500 shrink-0" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price & CTA */}
                <div className="mt-auto">
                  <div className="text-2xl font-bold text-gray-800 mb-4">{p.price}</div>
                  <Link href="/contact" className="btn-primary w-full block text-center text-sm">
                    Daftar Sekarang
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-soft-gradient">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="badge mb-4">Cara Kerja</span>
            <h2 className="section-title">Mulai dalam 3 Langkah Mudah</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Konsultasi Gratis',  desc: 'Ceritakan tujuanmu. Kami bantu menentukan program yang paling tepat.' },
              { step: '02', title: 'Mulai Belajar',      desc: 'Akses materi, join sesi live mentoring, dan bergabung di komunitas.' },
              { step: '03', title: 'Raih Sertifikat',    desc: 'Selesaikan program dan dapatkan sertifikat digital yang diakui industri.' },
            ].map((s, i) => (
              <div key={i} className="card-soft text-center">
                <div className="text-5xl font-black text-blush-100 mb-4">{s.step}</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blush-500 to-lavender-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Masih Ragu Program Mana?</h2>
          <p className="text-blush-100 mb-8">Konsultasikan tujuanmu dengan mentor kami — gratis!</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-blush-600 font-semibold px-8 py-4 rounded-full hover:bg-blush-50 transition-colors shadow-lg">
            Konsultasi Sekarang <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  )
}
