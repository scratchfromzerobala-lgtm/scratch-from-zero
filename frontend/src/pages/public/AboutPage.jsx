// AboutPage.jsx
import { Helmet } from 'react-helmet-async'
export default function AboutPage() {
  return (
    <>
      <Helmet><title>About Us | Scratch From Zero</title></Helmet>
      <section className="pt-28 pb-16 bg-hero-gradient relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="container-app relative z-10 text-center">
          <div className="section-tag mx-auto mb-4 w-fit">Our Story</div>
          <h1 className="section-title mb-4">About Scratch From Zero</h1>
          <p className="section-subtitle mx-auto">
            Built by developers, for developers. We started because we saw a gap — millions of aspiring tech professionals with no clear path from zero to employed.
          </p>
        </div>
      </section>
      <section className="py-20 bg-dark-900">
        <div className="container-app">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <div className="section-tag mb-4">Our Mission</div>
              <h2 className="section-title mb-5">We Exist to <span className="gradient-text">Democratize Tech Careers</span></h2>
              <p className="text-slate-400 leading-relaxed mb-4">Scratch From Zero was founded with a singular mission: make world-class tech education accessible, practical, and placement-focused. No fluff. No theory-only courses. Real mentors, real projects, real jobs.</p>
              <p className="text-slate-400 leading-relaxed">We are a hybrid platform — part training institute, part software company. That means our students don't just learn; they work on actual client projects while studying, building portfolios that employers notice.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Founded',           value: '2024' },
                { label: 'Students Trained',  value: '500+' },
                { label: 'Placement Rate',    value: '95%' },
                { label: 'Courses Offered',   value: '8+' },
              ].map(({ label, value }) => (
                <div key={label} className="card p-6 text-center">
                  <p className="font-heading font-extrabold text-3xl gradient-text mb-1">{value}</p>
                  <p className="text-slate-400 text-sm">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
