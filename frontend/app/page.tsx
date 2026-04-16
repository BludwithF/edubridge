import Link from 'next/link'
import {
  Users, Star, BookOpen, Award, ArrowRight, CheckCircle,
  TrendingUp, Globe, Clock
} from 'lucide-react'

const stats = [
  { icon: Users,     value: '2.400+', label: 'Alumni Sukses' },
  { icon: Star,      value: '4.9/5',  label: 'Rating Platform' },
  { icon: BookOpen,  value: '12+',    label: 'Program Aktif' },
  { icon: Award,     value: '95%',    label: 'Tingkat Kelulusan' },
]

const highlights = [
  {
    icon: TrendingUp,
    title: 'Sertifikasi Industri',
    desc: 'Persiapan intensif menuju sertifikat yang diakui perusahaan teknologi terkemuka.',
    color: 'bg-blush-50 text-blush-500',
  },
  {
    icon: Globe,
    title: 'Kursus Teknologi',
    desc: 'Kuasai Next.js dan Golang bersama mentor berpengalaman di industri nyata.',
    color: 'bg-lavender-50 text-lavender-500',
  },
  {
    icon: Award,
    title: 'Beasiswa Global',
    desc: 'Bimbingan lengkap pendaftaran beasiswa dalam dan luar negeri.',
    color: 'bg-sage-50 text-sage-500',
  },
]

const features = [
  'Live Mentoring 1-on-1 dengan praktisi',
  'Materi kurikulum up-to-date sesuai industri',
  'Komunitas alumni yang aktif & suportif',
  'Sertifikat digital yang diakui HRD',
  'Akses rekaman sesi selamanya',
  'Jaminan uang kembali 14 hari',
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient min-h-[90vh] flex items-center">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge mb-6 inline-block">
                ✨ Platform Edukasi #1 Indonesia
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight mb-6">
                Jembatan Menuju{' '}
                <span className="text-blush-500">Karier Impianmu</span>
              </h1>
              <p className="section-subtitle mb-8">
                Raih sertifikasi industri, beasiswa impian, dan kuasai teknologi masa depan
                bersama mentor terbaik EduBridge.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/contact" className="btn-primary inline-flex items-center gap-2 justify-center">
                  Mulai Konsultasi Gratis
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/services" className="btn-secondary inline-flex items-center gap-2 justify-center">
                  Lihat Program
                </Link>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="flex justify-center">
              <div className="relative w-80 h-80">
                <div className="absolute inset-0 bg-gradient-to-br from-blush-200 to-lavender-200 rounded-3xl rotate-6 opacity-60" />
                <div className="absolute inset-0 bg-white rounded-3xl shadow-xl flex flex-col items-center justify-center gap-4 p-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blush-400 to-lavender-400 flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gray-800">EduBridge</div>
                    <div className="text-sm text-gray-500 mt-1">Learn. Grow. Succeed.</div>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <div className="bg-blush-50 rounded-xl px-4 py-2 text-sm text-blush-600 font-medium">
                    2.400+ Alumni Sukses
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-16 border-b border-blush-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blush-50 mb-3">
                  <s.icon className="w-6 h-6 text-blush-500" />
                </div>
                <div className="text-3xl font-bold text-gray-800">{s.value}</div>
                <div className="text-sm text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-soft-gradient">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="badge mb-4">Program Unggulan</span>
            <h2 className="section-title">Apa yang Kami Tawarkan?</h2>
            <p className="section-subtitle mt-4 max-w-xl mx-auto">
              Tiga jalur utama menuju karier impian yang telah dipercaya ribuan alumni.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((h, i) => (
              <div key={i} className="card-soft text-center">
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5 ${h.color}`}>
                  <h.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{h.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge mb-4">Keunggulan Platform</span>
              <h2 className="section-title mb-6">Semua yang Kamu Butuhkan Ada di Sini</h2>
              <div className="grid grid-cols-1 gap-3">
                {features.map((f, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-sage-500 shrink-0" />
                    <span className="text-gray-600 text-sm">{f}</span>
                  </div>
                ))}
              </div>
              <Link href="/why-us" className="btn-primary inline-flex items-center gap-2 mt-8">
                Lihat Testimoni Alumni
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Clock,  label: 'Belajar Fleksibel', desc: 'Jadwal menyesuaikan kesibukanmu' },
                { icon: Users,  label: 'Komunitas Aktif',   desc: '2.400+ anggota saling support' },
                { icon: Award,  label: 'Mentor Expert',     desc: 'Praktisi industri berpengalaman' },
                { icon: Star,   label: 'Rating Tinggi',     desc: '4.9/5 kepuasan peserta' },
              ].map((item, i) => (
                <div key={i} className="card-soft text-center p-5">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-lavender-50 mb-3">
                    <item.icon className="w-5 h-5 text-lavender-500" />
                  </div>
                  <div className="text-sm font-semibold text-gray-800 mb-1">{item.label}</div>
                  <div className="text-xs text-gray-500">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-blush-500 to-lavender-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Siap Memulai Perjalananmu?
          </h2>
          <p className="text-blush-100 text-lg mb-8">
            Konsultasi gratis dengan mentor kami dan temukan program terbaik untukmu.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-blush-600 font-semibold px-8 py-4 rounded-full hover:bg-blush-50 transition-colors shadow-lg"
          >
            Konsultasi Sekarang
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  )
}
