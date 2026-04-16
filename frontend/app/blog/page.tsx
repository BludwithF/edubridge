import Link from 'next/link'
import { Clock, ArrowRight, Tag } from 'lucide-react'

const articles = [
  {
    category: 'Tips Belajar',
    title: '7 Strategi Efektif Belajar Programming dari Nol',
    excerpt: 'Banyak orang merasa belajar programming itu sulit. Padahal dengan strategi yang tepat, siapa pun bisa menguasainya. Berikut 7 strategi yang terbukti berhasil bagi ribuan alumni EduBridge.',
    readTime: '5 menit',
    date: '10 Apr 2025',
    color: 'bg-blush-50 text-blush-600',
    borderColor: 'border-blush-200',
  },
  {
    category: 'Beasiswa',
    title: 'Panduan Lengkap Mendaftar Beasiswa LPDP 2025',
    excerpt: 'LPDP adalah salah satu beasiswa paling bergengsi di Indonesia. Artikel ini membahas timeline, dokumen yang dibutuhkan, tips lolos seleksi berkas, hingga persiapan wawancara.',
    readTime: '8 menit',
    date: '7 Apr 2025',
    color: 'bg-sage-50 text-sage-600',
    borderColor: 'border-sage-200',
  },
  {
    category: 'Teknologi',
    title: 'Next.js 14 vs Nuxt 3: Mana yang Lebih Baik untuk 2025?',
    excerpt: 'Memilih framework yang tepat adalah kunci kesuksesan project web modern. Kami membandingkan Next.js 14 dan Nuxt 3 dari sisi performa, DX, ekosistem, dan peluang karier.',
    readTime: '6 menit',
    date: '3 Apr 2025',
    color: 'bg-lavender-50 text-lavender-600',
    borderColor: 'border-lavender-200',
  },
  {
    category: 'Karier',
    title: 'Roadmap Menjadi Backend Developer dengan Golang',
    excerpt: 'Go semakin populer di industri teknologi. Artikel ini memetakan perjalanan belajar dari dasar hingga level senior, lengkap dengan resource gratis dan berbayar terbaik.',
    readTime: '7 menit',
    date: '28 Mar 2025',
    color: 'bg-blush-50 text-blush-600',
    borderColor: 'border-blush-200',
  },
  {
    category: 'Tips Belajar',
    title: 'Cara Membangun Portofolio yang Menarik HRD Tech',
    excerpt: 'Portofolio adalah kartu nama terpenting bagi developer. Pelajari cara menyusun proyek, menulis README yang menarik, dan mempresentasikan karya terbaikmu kepada rekruter.',
    readTime: '4 menit',
    date: '22 Mar 2025',
    color: 'bg-sage-50 text-sage-600',
    borderColor: 'border-sage-200',
  },
  {
    category: 'Beasiswa',
    title: 'Daftar Beasiswa S2 Luar Negeri yang Masih Buka 2025',
    excerpt: 'Impian melanjutkan studi ke luar negeri bisa diraih dengan beasiswa. Kami merangkum 15 beasiswa internasional bergengsi yang masih membuka pendaftaran tahun ini.',
    readTime: '10 menit',
    date: '15 Mar 2025',
    color: 'bg-lavender-50 text-lavender-600',
    borderColor: 'border-lavender-200',
  },
]

const categories = ['Semua', 'Tips Belajar', 'Beasiswa', 'Teknologi', 'Karier']

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="badge mb-4">Blog & Edukasi</span>
          <h1 className="section-title mb-6">
            Insight & Tips untuk{' '}
            <span className="text-blush-500">Perjalanan Belajarmu</span>
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto">
            Artikel berkualitas tentang teknologi, beasiswa, tips belajar, dan
            strategi karier ditulis oleh tim mentor EduBridge.
          </p>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="py-8 bg-white border-b border-blush-100 sticky top-16 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((cat, i) => (
              <button
                key={i}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  i === 0
                    ? 'bg-blush-500 text-white'
                    : 'bg-blush-50 text-gray-600 hover:bg-blush-100 hover:text-blush-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 bg-soft-gradient">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((a, i) => (
              <article key={i} className={`bg-white rounded-2xl border ${a.borderColor} overflow-hidden hover:shadow-md transition-shadow duration-200`}>
                {/* Article Color Bar */}
                <div className={`h-2 ${a.color.replace('text-', 'bg-').split(' ')[0]}`} />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full ${a.color} border ${a.borderColor}`}>
                      <Tag className="w-3 h-3" />
                      {a.category}
                    </span>
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800 mb-3 leading-snug">
                    {a.title}
                  </h2>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5 line-clamp-3">
                    {a.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {a.readTime} baca
                    </div>
                    <span>{a.date}</span>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button className="text-sm font-medium text-blush-500 hover:text-blush-600 flex items-center gap-1 transition-colors">
                    Baca Selengkapnya <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-10">
            <button className="btn-secondary">
              Muat Artikel Lainnya
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div className="card-soft p-10">
            <span className="badge mb-4">Newsletter</span>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Jangan Lewatkan Artikel Terbaru
            </h2>
            <p className="text-gray-500 mb-6 text-sm">
              Dapatkan artikel edukasi, tips karier, dan info program terbaru langsung di inbox-mu.
            </p>
            <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
              Berlangganan via Form Konsultasi <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
