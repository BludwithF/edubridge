import Link from 'next/link'
import { BookOpen, Mail, Phone, MapPin } from 'lucide-react'

const footerLinks = {
  platform: [
    { href: '/services', label: 'Kursus Next.js' },
    { href: '/services', label: 'Kursus Golang' },
    { href: '/services', label: 'Persiapan Beasiswa' },
    { href: '/contact',  label: 'Konsultasi Gratis' },
  ],
  company: [
    { href: '/about',  label: 'Tentang Kami' },
    { href: '/why-us', label: 'Kenapa Kami' },
    { href: '/blog',   label: 'Blog & Artikel' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-white border-t border-blush-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blush-400 to-lavender-400 flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-semibold text-gray-800">
                Edu<span className="text-blush-500">Bridge</span>
              </span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed mb-5">
              Mendemokratisasi akses bimbingan belajar berkualitas untuk semua pelajar Indonesia.
            </p>
            <div className="space-y-2.5 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blush-400" />
                <span>hello@edubridge.id</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blush-400" />
                <span>+62 812-3456-7890</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blush-400" />
                <span>Jakarta, Indonesia</span>
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-4">Platform</h3>
            <ul className="space-y-2.5">
              {footerLinks.platform.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-sm text-gray-500 hover:text-blush-500 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-4">Perusahaan</h3>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-sm text-gray-500 hover:text-blush-500 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter CTA */}
          <div>
            <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-4">Mulai Sekarang</h3>
            <p className="text-sm text-gray-500 mb-4 leading-relaxed">
              Dapatkan panduan belajar gratis dan info program terbaru.
            </p>
            <Link href="/contact" className="btn-primary text-sm inline-block">
              Konsultasi Gratis
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-blush-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-400">
          <p>© 2025 EduBridge. Hak Cipta Dilindungi.</p>
          <p className="text-blush-400">Jembatan Menuju Karier Impianmu</p>
        </div>
      </div>
    </footer>
  )
}
