import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi'
import toast from 'react-hot-toast'
import { useAuth } from '@/context/AuthContext'

export default function RegisterPage() {
  const [form,    setForm]    = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' })
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }
    if (form.password.length < 8) {
      toast.error('Password must be at least 8 characters')
      return
    }
    setLoading(true)
    try {
      const user = await register({ name: form.name, email: form.email, phone: form.phone, password: form.password })
      toast.success('Account created successfully!')
      navigate(`/${user.role}/dashboard`, { replace: true })
    } catch {
      // handled by interceptor
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Helmet><title>Register | Scratch From Zero</title></Helmet>
      <div className="min-h-screen bg-hero-gradient flex items-center justify-center px-4 py-12 relative">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl" />

        <div className="relative z-10 w-full max-w-md">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <img src="/logo.svg" alt="Scratch From Zero" className="w-10 h-10 rounded-xl" />
              <span className="font-heading font-bold text-white">Scratch From Zero</span>
            </Link>
            <h1 className="font-heading font-bold text-white text-2xl mb-1">Create your account</h1>
            <p className="text-slate-400 text-sm">Start your journey. It's free.</p>
          </div>

          <div className="card p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-slate-400 text-xs mb-1.5">Full Name *</label>
                <input name="name" value={form.name} onChange={handleChange} required placeholder="Your full name" className="input-field" />
              </div>
              <div>
                <label className="block text-slate-400 text-xs mb-1.5">Email Address *</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" className="input-field" />
              </div>
              <div>
                <label className="block text-slate-400 text-xs mb-1.5">Phone Number</label>
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 ..." className="input-field" />
              </div>
              <div>
                <label className="block text-slate-400 text-xs mb-1.5">Password *</label>
                <div className="relative">
                  <input name="password" type={showPwd ? 'text' : 'password'} value={form.password} onChange={handleChange} required placeholder="Min 8 characters" className="input-field pr-11" />
                  <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                    {showPwd ? <HiOutlineEyeOff className="w-5 h-5" /> : <HiOutlineEye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-slate-400 text-xs mb-1.5">Confirm Password *</label>
                <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} required placeholder="Repeat password" className="input-field" />
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full justify-center text-base py-3 mt-2 disabled:opacity-60">
                {loading ? 'Creating account...' : 'Create Account →'}
              </button>
            </form>

            <p className="text-center text-slate-500 text-sm mt-5">
              Already have an account?{' '}
              <Link to="/login" className="text-brand-400 hover:underline font-medium">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}