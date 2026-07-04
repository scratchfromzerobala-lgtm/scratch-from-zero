import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
export default function InternshipPage() {
  return (
    <>
      <Helmet><title>Internship & Live Projects | Scratch From Zero</title></Helmet>
      <section className="pt-28 pb-16 bg-hero-gradient relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="container-app relative z-10 text-center">
          <div className="section-tag mx-auto mb-4 w-fit">Live Project Experience</div>
          <h1 className="section-title mb-4">Internship & Live Projects</h1>
          <p className="section-subtitle mx-auto">Work on real client projects as an intern. Add genuine work experience to your resume while you're still learning.</p>
          <div className="mt-8 flex justify-center gap-4">
            <Link to="/contact" className="btn-primary">Apply for Internship</Link>
          </div>
        </div>
      </section>
      <section className="py-20 bg-dark-900">
        <div className="container-app">
          <div className="grid md:grid-cols-3 gap-6">
            {['Real Client Projects','Certificate of Internship','Mentored by Seniors','Add to Your Resume','Team Collaboration','Agile Methodology'].map(f => (
              <div key={f} className="card p-5 text-center">
                <p className="text-brand-400 text-2xl mb-2">✦</p>
                <p className="font-heading font-semibold text-white text-sm">{f}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
