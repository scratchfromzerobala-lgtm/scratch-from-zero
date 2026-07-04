import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi'
import toast from 'react-hot-toast'
import { useAuth } from '@/context/AuthContext'

export default function LoginPage() {
  const [form,     setForm]     = useState({ email: '', password: '' })
  const [showPwd,  setShowPwd]  = useState(false)
  const [loading,  setLoading]  = useState(false)
  const { login } = useAuth()
  const navigate   = useNavigate()

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      const user = await login(form.email, form.password)
      toast.success(`Welcome back, ${user.name}!`)
      navigate(`/${user.role}/dashboard`, { replace: true })
    } catch {
      // handled by interceptor
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Helmet><title>Login | Scratch From Zero</title></Helmet>
      <div className="min-h-screen bg-hero-gradient flex items-center justify-center px-4 py-12 relative">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-brand-600/15 rounded-full blur-3xl" />

        <div className="relative z-10 w-full max-w-md">

          {/* Header */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <img src="/logo.svg" alt="Scratch From Zero" className="w-10 h-10 rounded-xl" />
              <span className="font-heading font-bold text-white">Scratch From Zero</span>
            </Link>
            <h1 className="font-heading font-bold text-white text-2xl mb-1">Welcome back</h1>
            <p className="text-slate-400 text-sm">Sign in to your account</p>
          </div>

          {/* Form */}
          <div className="card p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-slate-400 text-xs mb-1.5 font-medium">Email Address</label>
                <input
                  name="email" type="email" value={form.email}
                  onChange={handleChange} required
                  placeholder="you@example.com"
                  className="input-field"
                  autoComplete="email"
                />
              </div>
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-slate-400 text-xs font-medium">Password</label>
                  <Link to="/forgot-password" className="text-brand-400 text-xs hover:underline">Forgot password?</Link>
                </div>
                <div className="relative">
                  <input
                    name="password" type={showPwd ? 'text' : 'password'} value={form.password}
                    onChange={handleChange} required
                    placeholder="••••••••"
                    className="input-field pr-11"
                    autoComplete="current-password"
                  />
                  <button type="button" onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                    {showPwd ? <HiOutlineEyeOff className="w-5 h-5" /> : <HiOutlineEye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button type="submit" disabled={loading}
                className="btn-primary w-full justify-center text-base py-3 mt-2 disabled:opacity-60">
                {loading ? 'Signing in...' : 'Sign In →'}
              </button>
            </form>

            <p className="text-center text-slate-500 text-sm mt-5">
              Don't have an account?{' '}
              <Link to="/register" className="text-brand-400 hover:underline font-medium">Create one free</Link>
            </p>
          </div>

          <p className="text-center text-slate-600 text-xs mt-6">
            By signing in, you agree to our{' '}
            <Link to="/terms" className="text-slate-400 hover:text-white">Terms</Link> &amp;{' '}
            <Link to="/privacy" className="text-slate-400 hover:text-white">Privacy Policy</Link>
          </p>
        </div>
      </div>
    </>
  )
}