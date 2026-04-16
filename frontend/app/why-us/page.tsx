import Link from 'next/link'
import { Star, Video, Users, BookOpen, Shield, Zap, ArrowRight } from 'lucide-react'

const testimonials = [
  {
    name: 'Anisa Rahmadhani',
    role: 'Alumni Kursus Next.js · Now Frontend Dev @ Tokopedia',
    text: 'Sebelum ikut EduBridge, saya stuck bertahun-tahun cuma bisa membuat website statis. Setelah 8 minggu belajar Next.js, saya langsung dapat kerja impian. Mentor-nya sabar banget, materi-nya langsung ke praktik nyata.',
    rating: 5,
    bg: 'from-blush-200 to-blush-300',
  },
  {
    name: 'Bagas Firmansyah',
    role: 'Alumni Kursus Golang · Now Backend Engineer @ Gojek',
    text: 'Go terasa intimidating di awal, tapi EduBridge punya cara mengajar yang sangat sistematis. Dari nol sampai bisa bikin REST API yang production-ready dalam 10 minggu. Worth every rupiah!',
    rating: 5,
    bg: 'from-lavender-200 to-lavender-300',
  },
  {
    name: 'Citra Maharani',
    role: 'Alumni Persiapan Beasiswa · LPDP Awardee 2024',
    text: 'Tim EduBridge membantu saya merevisi essay hingga 7 kali sampai sempurna. Mock interview-nya juga sangat membantu. Alhamdulillah, saya lolos LPDP periode pertama!',
    rating: 5,
    bg: 'from-sage-200 to-sage-300',
  },
  {
    name: 'Dendra Kusuma',
    role: 'Alumni Kursus Next.js · Now Fullstack Dev Freelance',
    text: 'Komunitas alumni EduBridge itu luar biasa. Bahkan setelah program selesai, saya masih aktif diskusi dan dapat project dari sesama alumni. Return on investment-nya nyata banget.',
    rating: 5,
    bg: 'from-blush-200 to-lavender-200',
  },
]

const methods = [
  {
    icon: Video,
    title: 'Live Mentoring',
    desc: 'Sesi live 2x seminggu langsung dengan mentor. Tanya jawab real-time, bukan rekaman lama.',
    color: 'bg-blush-50 text-blush-500',
  },
  {
    icon: Users,
    title: 'Small Group Class',
    desc: 'Maksimal 10 orang per kelas, memastikan setiap peserta mendapat perhatian penuh.',
    color: 'bg-lavender-50 text-lavender-500',
  },
  {
    icon: BookOpen,
    title: 'Project-Based Learning',
    desc: 'Setiap modul menghasilkan project nyata yang bisa langsung masuk portofolio.',
    color: 'bg-sage-50 text-sage-500',
  },
  {
    icon: Shield,
    title: 'Garansi Kepuasan',
    desc: 'Tidak puas dalam 14 hari? Uang kembali penuh, tanpa pertanyaan.',
    color: 'bg-blush-50 text-blush-500',
  },
  {
    icon: Zap,
    title: 'Career Support',
    desc: 'Review CV, mock interview, dan referral ke jaringan perusahaan partner kami.',
    color: 'bg-lavender-50 text-lavender-500',
  },
  {
    icon: Star,
    title: 'Alumni Network',
    desc: 'Bergabung dengan 2.400+ alumni aktif yang saling support dan berbagi peluang.',
    color: 'bg-sage-50 text-sage-500',
  },
]

export default function WhyUsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="badge mb-4">Kenapa Memilih Kami</span>
          <h1 className="section-title mb-6">
            Bukan Sekadar Kursus,{' '}
            <span className="text-blush-500">Investasi Karier</span>
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto">
            Kami mengutamakan hasil nyata — bukan sekadar jam belajar. Lihat apa yang
            membedakan EduBridge dari platform belajar lainnya.
          </p>
        </div>
      </section>

      {/* Method */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="badge mb-4">Metode Belajar</span>
            <h2 className="section-title">Metode "Live Mentoring" Kami</h2>
            <p className="section-subtitle mt-4 max-w-2xl mx-auto">
              Kombinasi interaksi langsung, pembelajaran berbasis proyek, dan dukungan komunitas
              yang terbukti menghasilkan alumni sukses.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {methods.map((m, i) => (
              <div key={i} className="card-soft">
                <div className={`inline-flex w-12 h-12 rounded-2xl items-center justify-center mb-4 ${m.color}`}>
                  <m.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{m.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-14 bg-gradient-to-r from-blush-50 to-lavender-50 border-y border-blush-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '95%', label: 'Peserta menyelesaikan program' },
              { value: '87%', label: 'Mendapat pekerjaan baru dalam 3 bulan' },
              { value: '4.9★', label: 'Rating rata-rata dari 2.400+ ulasan' },
              { value: '12+', label: 'Perusahaan partner untuk rekrutmen' },
            ].map((s, i) => (
              <div key={i}>
                <div className="text-3xl font-bold text-blush-500 mb-2">{s.value}</div>
                <div className="text-sm text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-soft-gradient">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="badge mb-4">Testimoni</span>
            <h2 className="section-title">Kata Mereka yang Sudah Membuktikan</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="card-soft">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.bg} flex items-center justify-center text-white font-bold text-lg`}>
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">{t.name}</div>
                    <div className="text-xs text-blush-500">{t.role}</div>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-3">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed italic">"{t.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blush-500 to-lavender-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Jadilah Alumni Sukses Berikutnya</h2>
          <p className="text-blush-100 mb-8">Ribuan pelajar sudah membuktikan. Kapan giliranmu?</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-blush-600 font-semibold px-8 py-4 rounded-full hover:bg-blush-50 transition-colors shadow-lg">
            Mulai Sekarang <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  )
}
