import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import toast from 'react-hot-toast'
import api from '@/utils/api'
export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true)
    try { await api.post('/auth/forgot-password', { email }); setSent(true); toast.success('Reset link sent!') }
    catch {} finally { setLoading(false) }
  }
  return (
    <>
      <Helmet><title>Forgot Password | Scratch From Zero</title></Helmet>
      <div className="min-h-screen bg-hero-gradient flex items-center justify-center px-4 relative">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="relative z-10 w-full max-w-md">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <img src="/logo.svg" alt="Scratch From Zero" className="w-10 h-10 rounded-xl" />
            </Link>
            <h1 className="font-heading font-bold text-white text-2xl mb-1">Reset Password</h1>
            <p className="text-slate-400 text-sm">Enter your email and we'll send a reset link.</p>
          </div>
          <div className="card p-8">
            {sent ? (
              <div className="text-center py-4">
                <p className="text-4xl mb-4">📧</p>
                <p className="font-heading font-semibold text-white mb-2">Check your email</p>
                <p className="text-slate-400 text-sm mb-6">We've sent a reset link to <strong className="text-white">{email}</strong></p>
                <Link to="/login" className="btn-primary">Back to Login</Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-slate-400 text-xs mb-1.5">Email Address</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com" className="input-field" />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3 disabled:opacity-60">{loading ? 'Sending...' : 'Send Reset Link'}</button>
                <p className="text-center text-sm text-slate-500"><Link to="/login" className="text-brand-400 hover:underline">← Back to login</Link></p>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  )
}