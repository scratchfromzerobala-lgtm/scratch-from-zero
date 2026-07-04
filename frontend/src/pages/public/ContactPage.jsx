import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineClock } from 'react-icons/hi'
import toast from 'react-hot-toast'
import api from '@/utils/api'

const CONTACT_INFO = [
  { icon: HiOutlineMail,           label: 'Email Us',     value: 'Scratchfromzero01@gmail.com', href: 'mailto:Scratchfromzero01@gmail.com' },
  { icon: HiOutlinePhone,          label: 'Call Us',      value: '+91 80728 36322',           href: 'tel:+918072836322' },
  { icon: HiOutlineLocationMarker, label: 'Visit Us',     value: '4th Street, Jayalakshmi Nagar, Kattupakkam, Chennai 600056', href: 'https://maps.google.com/?q=Jayalakshmi+Nagar+Kattupakkam+Chennai+600056' },
  { icon: HiOutlineClock,          label: 'Working Hours',value: 'Mon–Sat, 9 AM – 7 PM',      href: null },
]

export default function ContactPage() {
  const [form,    setForm]    = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/contact', form)
      toast.success('Message sent! We\'ll get back to you within 24 hours.')
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    } catch {
      // Error handled by interceptor
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Helmet>
        <title>Contact Us | Scratch From Zero</title>
      </Helmet>

      {/* Hero */}
      <section className="pt-28 pb-16 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="container-app relative z-10 text-center">
          <div className="section-tag mx-auto mb-4 w-fit">Free Counselling Available</div>
          <h1 className="section-title mb-4">Get in Touch</h1>
          <p className="section-subtitle mx-auto">
            Have questions about courses, services, or career guidance? We're here to help. Reach out and we'll respond within 24 hours.
          </p>
        </div>
      </section>

      <section className="py-20 bg-dark-900">
        <div className="container-app">
          <div className="grid lg:grid-cols-2 gap-12">

            {/* Info Cards */}
            <div>
              <h2 className="font-heading font-bold text-white text-2xl mb-6">Contact Information</h2>
              <div className="space-y-4 mb-8">
                {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="card p-4 flex items-center gap-4">
                    <div className="w-10 h-10 bg-brand-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-brand-400" />
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs mb-0.5">{label}</p>
                      {href ? (
                        <a href={href} className="text-white text-sm font-medium hover:text-brand-400 transition-colors">{value}</a>
                      ) : (
                        <p className="text-white text-sm font-medium">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick links */}
              <div className="card p-5">
                <p className="text-white font-heading font-semibold text-sm mb-3">Quick Links</p>
                <div className="space-y-2 text-sm text-slate-400">
                  <p>📚 Want to enroll? → <a href="/courses" className="text-brand-400 hover:underline">Browse Courses</a></p>
                  <p>💼 Need software? → <a href="/services" className="text-brand-400 hover:underline">View Services</a></p>
                  <p>🎯 Career help? → <a href="/career"   className="text-brand-400 hover:underline">Career Programs</a></p>
                  <p>🏗️ Internships?  → <a href="/internship" className="text-brand-400 hover:underline">Live Projects</a></p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="card p-8">
              <h2 className="font-heading font-bold text-white text-2xl mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 text-xs mb-1.5">Full Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-xs mb-1.5">Phone</label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 ..." className="input-field" />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 text-xs mb-1.5">Email Address *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" className="input-field" />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs mb-1.5">Subject *</label>
                  <select name="subject" value={form.subject} onChange={handleChange} required className="input-field">
                    <option value="" disabled>Select a topic...</option>
                    <option value="Course Inquiry">Course Inquiry</option>
                    <option value="Career Counselling">Career Counselling</option>
                    <option value="Software Services">Software Services</option>
                    <option value="Internship">Internship / Live Projects</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 text-xs mb-1.5">Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Tell us about your goals or questions..." className="input-field resize-none" />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full justify-center text-base py-3.5 disabled:opacity-60">
                  {loading ? 'Sending...' : 'Send Message →'}
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}