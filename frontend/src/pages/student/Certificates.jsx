import { Helmet } from 'react-helmet-async'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { PageLoader, EmptyState } from '@/components/ui'
import { useCertificates } from '@/hooks/useData'
import { HiOutlineDownload, HiOutlineBadgeCheck, HiOutlineExternalLink } from 'react-icons/hi'

export default function Certificates() {
  const { data, loading } = useCertificates()
  const certs = data?.certificates || []

  return (
    <DashboardShell>
      <Helmet><title>Certificates | Student Portal</title></Helmet>
      <h1 className="font-heading font-bold text-white text-2xl mb-6">My Certificates</h1>

      {loading ? <PageLoader /> : certs.length === 0 ? (
        <EmptyState icon="🏆" title="No certificates yet"
          description="Complete a course to automatically receive your certificate of completion." />
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {certs.map(c => (
            <div key={c.id} className="card p-6 relative overflow-hidden">
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl pointer-events-none" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center mb-4 shadow-lg">
                  <HiOutlineBadgeCheck className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-heading font-bold text-white text-base mb-1 leading-snug">{c.course_title}</h3>
                <p className="text-slate-500 text-xs mb-1">Issued to: <span className="text-slate-300">{c.student_name}</span></p>
                <p className="text-slate-500 text-xs mb-4">
                  {new Date(c.issued_at).toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' })}
                </p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-mono text-brand-400 text-xs">{c.cert_number}</span>
                </div>
                <div className="flex gap-2">
                  <a href={`/verify/${c.cert_number}`} target="_blank" rel="noreferrer"
                    className="btn-secondary text-xs px-3 py-2 gap-1.5">
                    <HiOutlineExternalLink className="w-3.5 h-3.5" /> Verify
                  </a>
                  <button className="btn-primary text-xs px-3 py-2 gap-1.5">
                    <HiOutlineDownload className="w-3.5 h-3.5" /> Download
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 card p-5 flex items-center gap-3">
        <span className="text-2xl">💡</span>
        <p className="text-slate-400 text-sm">Certificates are auto-issued when you complete 100% of a course. Share your certificate number with employers to verify authenticity.</p>
      </div>
    </DashboardShell>
  )
}
