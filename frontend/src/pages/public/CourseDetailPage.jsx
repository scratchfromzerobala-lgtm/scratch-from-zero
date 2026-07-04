import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { HiArrowRight, HiCheckCircle } from 'react-icons/hi'
export default function CourseDetailPage() {
  const { slug } = useParams()
  const title = slug?.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
  return (
    <>
      <Helmet><title>{title} | Scratch From Zero</title></Helmet>
      <section className="pt-28 pb-16 bg-hero-gradient relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="container-app relative z-10">
          <div className="max-w-3xl">
            <div className="section-tag mb-4">Training Program</div>
            <h1 className="section-title mb-4">{title}</h1>
            <p className="section-subtitle mb-6">Industry-aligned, project-based course designed to make you job-ready. Learn from expert mentors with live project experience.</p>
            <div className="flex gap-4">
              <Link to="/contact"  className="btn-primary">Enroll Now <HiArrowRight className="w-4 h-4" /></Link>
              <Link to="/contact"  className="btn-secondary">Free Counselling</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-dark-900">
        <div className="container-app">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="font-heading font-bold text-white text-xl mb-6">What You'll Learn</h2>
              <div className="space-y-3">
                {['Core fundamentals and foundations','Hands-on project development','Industry tools and best practices','Interview preparation and DSA','Real-world case studies','Certification upon completion'].map(item => (
                  <div key={item} className="flex items-center gap-3 text-slate-300 text-sm">
                    <HiCheckCircle className="w-5 h-5 text-brand-400 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-6 h-fit">
              <p className="font-heading font-bold text-white text-lg mb-4">Course Details</p>
              <div className="space-y-3 text-sm">
                {[['Duration','3–6 Months'],['Mode','Online + Offline'],['Level','Beginner'],['Certificate','Yes'],['Placement','Included']].map(([k,v]) => (
                  <div key={k} className="flex justify-between border-b border-white/5 pb-2 last:border-0">
                    <span className="text-slate-500">{k}</span>
                    <span className="text-white font-medium">{v}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="btn-primary w-full justify-center mt-5">Get Started →</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
