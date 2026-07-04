import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import api from '@/utils/api'
import { HiOutlineBadgeCheck, HiOutlineXCircle } from 'react-icons/hi'

export default function VerifyCertificate() {
  const { certNumber } = useParams()
  const [result,  setResult]  = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get(`/certificates/verify/${certNumber}`)
      .then(r => setResult({ valid: true,  ...r.data.certificate }))
      .catch(() => setResult({ valid: false }))
      .finally(() => setLoading(false))
  }, [certNumber])

  return (
    <>
      <Helmet><title>Verify Certificate | Scratch From Zero</title></Helmet>
      <div className="min-h-screen bg-hero-gradient flex items-center justify-center px-4 relative">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="relative z-10 w-full max-w-lg">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm transition-colors">
              ← Back to Home
            </Link>
          </div>

          {loading ? (
            <div className="card p-12 text-center">
              <div className="w-10 h-10 border-2 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-slate-400">Verifying certificate...</p>
            </div>
          ) : result?.valid ? (
            <div className="card p-8 text-center border-green-500/30">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mx-auto mb-5 shadow-lg">
                <HiOutlineBadgeCheck className="w-10 h-10 text-white" />
              </div>
              <div className="badge badge-green mx-auto mb-4 text-sm px-3 py-1">✓ Certificate Verified</div>
              <h1 className="font-heading font-bold text-white text-2xl mb-1">{result.student_name}</h1>
              <p className="text-slate-400 text-sm mb-5">has successfully completed</p>
              <div className="p-4 glass rounded-xl border border-green-500/20 mb-5">
                <p className="font-heading font-bold text-white text-lg">{result.course_title}</p>
              </div>
              <div className="space-y-1.5 text-sm text-slate-500">
                <p>Certificate No: <span className="font-mono text-brand-400">{result.cert_number}</span></p>
                <p>Issued on: <span className="text-slate-300">{new Date(result.issued_at).toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' })}</span></p>
                <p>Issued by: <span className="text-slate-300">Scratch From Zero</span></p>
              </div>
            </div>
          ) : (
            <div className="card p-8 text-center border-red-500/30">
              <div className="w-20 h-20 rounded-2xl bg-red-500/15 border border-red-500/20 flex items-center justify-center mx-auto mb-5">
                <HiOutlineXCircle className="w-10 h-10 text-red-400" />
              </div>
              <div className="badge text-red-300 bg-red-500/20 border border-red-500/30 mx-auto mb-4 text-sm px-3 py-1">✗ Invalid Certificate</div>
              <h1 className="font-heading font-bold text-white text-xl mb-2">Certificate Not Found</h1>
              <p className="text-slate-400 text-sm mb-6">The certificate number <span className="font-mono text-red-400">{certNumber}</span> does not exist or may have been revoked.</p>
              <Link to="/" className="btn-secondary">Go to Home</Link>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
