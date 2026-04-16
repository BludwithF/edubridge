'use client'

import { useState } from 'react'
import { Send, CheckCircle, AlertCircle, Loader2, Mail, User, BookOpen, MessageSquare } from 'lucide-react'

type FormState = 'idle' | 'loading' | 'success' | 'error'

interface FormData {
  name: string
  email: string
  interest: string
  message: string
}

const BACKEND_URL = 'http://localhost:8080'

const interestOptions = [
  { value: '',                    label: 'Pilih bidang minat...' },
  { value: 'nextjs',             label: 'Kursus Next.js' },
  { value: 'golang',             label: 'Kursus Golang' },
  { value: 'scholarship',        label: 'Persiapan Beasiswa' },
  { value: 'certification',      label: 'Sertifikasi Industri' },
  { value: 'other',              label: 'Lainnya' },
]

export default function ContactPage() {
  const [form, setForm] = useState<FormData>({ name: '', email: '', interest: '', message: '' })
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [state, setState] = useState<FormState>('idle')
  const [serverMsg, setServerMsg] = useState('')

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {}
    if (!form.name.trim()) newErrors.name = 'Nama wajib diisi'
    if (!form.email.trim()) {
      newErrors.email = 'Email wajib diisi'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Format email tidak valid'
    }
    if (!form.interest) newErrors.interest = 'Pilih bidang minat'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setState('loading')
    setServerMsg('')

    try {
      const res = await fetch(`${BACKEND_URL}/api/consultation`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name:     form.name.trim(),
          email:    form.email.trim(),
          interest: form.interest,
          message:  form.message.trim(),
        }),
      })

      const data = await res.json()

      if (res.ok) {
        setState('success')
        setServerMsg(data.message || 'Konsultasi berhasil dikirim!')
        setForm({ name: '', email: '', interest: '', message: '' })
      } else {
        setState('error')
        setServerMsg(data.error || 'Terjadi kesalahan. Silakan coba lagi.')
      }
    } catch {
      setState('error')
      setServerMsg('Tidak dapat terhubung ke server. Pastikan backend berjalan.')
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="badge mb-4">Konsultasi Gratis</span>
          <h1 className="section-title mb-6">
            Ceritakan{' '}
            <span className="text-blush-500">Tujuanmu</span>
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto">
            Isi form di bawah ini. Tim mentor kami akan menghubungi kamu dalam 24 jam
            untuk memberikan rekomendasi program terbaik.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 bg-soft-gradient">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-5 gap-10">
            {/* Info Sidebar */}
            <div className="md:col-span-2">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Mengapa Konsultasi?</h2>
              <div className="space-y-5">
                {[
                  { icon: User,          title: 'Personal',     desc: 'Rekomendasi program disesuaikan dengan profilmu.' },
                  { icon: BookOpen,      title: 'Informatif',   desc: 'Dapatkan info lengkap kurikulum & jadwal terbaru.' },
                  { icon: MessageSquare, title: 'Bebas Tanya',  desc: 'Tidak ada pertanyaan yang terlalu basic.' },
                  { icon: CheckCircle,   title: 'Gratis 100%',  desc: 'Tidak ada biaya apapun untuk sesi konsultasi.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blush-100 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-blush-500" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-800 text-sm">{item.title}</div>
                      <div className="text-gray-500 text-sm mt-0.5">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Contact Alt */}
              <div className="mt-8 p-5 bg-white rounded-2xl border border-blush-100">
                <div className="text-sm font-medium text-gray-700 mb-3">Hubungi Langsung</div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Mail className="w-4 h-4 text-blush-400" />
                  hello@edubridge.id
                </div>
              </div>
            </div>

            {/* Form Card */}
            <div className="md:col-span-3">
              {state === 'success' ? (
                <div className="card-soft text-center py-16">
                  <div className="inline-flex w-16 h-16 rounded-full bg-sage-100 items-center justify-center mb-5">
                    <CheckCircle className="w-8 h-8 text-sage-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-3">Berhasil Dikirim!</h2>
                  <p className="text-gray-500 mb-6">{serverMsg}</p>
                  <p className="text-sm text-gray-400 mb-8">
                    Tim mentor kami akan menghubungi kamu dalam waktu 24 jam.
                  </p>
                  <button
                    onClick={() => setState('idle')}
                    className="btn-primary"
                  >
                    Kirim Konsultasi Lagi
                  </button>
                </div>
              ) : (
                <div className="card-soft">
                  <h2 className="text-xl font-semibold text-gray-800 mb-6">Form Konsultasi</h2>

                  {/* Error Alert */}
                  {state === 'error' && (
                    <div className="mb-5 flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl">
                      <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                      <p className="text-sm text-red-600">{serverMsg}</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {/* Nama */}
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Nama Lengkap <span className="text-blush-500">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Masukkan nama lengkapmu"
                        className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                          errors.name
                            ? 'border-red-300 bg-red-50 focus:border-red-400'
                            : 'border-blush-200 bg-white focus:border-blush-400 focus:ring-2 focus:ring-blush-100'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Alamat Email <span className="text-blush-500">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="nama@email.com"
                        className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${
                          errors.email
                            ? 'border-red-300 bg-red-50 focus:border-red-400'
                            : 'border-blush-200 bg-white focus:border-blush-400 focus:ring-2 focus:ring-blush-100'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Bidang Minat */}
                    <div>
                      <label htmlFor="interest" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Bidang Minat <span className="text-blush-500">*</span>
                      </label>
                      <select
                        id="interest"
                        name="interest"
                        value={form.interest}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors appearance-none ${
                          errors.interest
                            ? 'border-red-300 bg-red-50 focus:border-red-400'
                            : 'border-blush-200 bg-white focus:border-blush-400 focus:ring-2 focus:ring-blush-100'
                        } ${!form.interest ? 'text-gray-400' : 'text-gray-700'}`}
                      >
                        {interestOptions.map((opt) => (
                          <option key={opt.value} value={opt.value} disabled={opt.value === ''}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {errors.interest && (
                        <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.interest}
                        </p>
                      )}
                    </div>

                    {/* Pesan */}
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Pesan / Pertanyaan <span className="text-gray-400 font-normal">(opsional)</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Ceritakan lebih lanjut tentang tujuanmu, pengalaman saat ini, atau pertanyaan yang kamu miliki..."
                        className="w-full px-4 py-3 rounded-xl border border-blush-200 bg-white text-sm outline-none transition-colors focus:border-blush-400 focus:ring-2 focus:ring-blush-100 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={state === 'loading'}
                      className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {state === 'loading' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Mengirim...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Kirim Konsultasi
                        </>
                      )}
                    </button>

                    <p className="text-xs text-center text-gray-400">
                      Dengan mengirim form ini, kamu menyetujui bahwa data akan diproses
                      untuk keperluan konsultasi EduBridge.
                    </p>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
