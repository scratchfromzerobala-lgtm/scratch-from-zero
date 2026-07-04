import { Helmet } from 'react-helmet-async'
export default function PortfolioPage() {
  const projects = [
    { title: 'EduTrack LMS', category: 'Web App', tech: ['React', 'Node.js', 'PostgreSQL'], desc: 'A full-featured learning management system for a coaching institute.' },
    { title: 'HealthDesk CRM', category: 'Software', tech: ['.NET', 'SQL Server', 'React'], desc: 'Patient management system for a multi-specialty clinic.' },
    { title: 'ShopNow E-commerce', category: 'E-commerce', tech: ['Next.js', 'Stripe', 'MongoDB'], desc: 'Full e-commerce platform with inventory management.' },
    { title: 'LogiTrack Dashboard', category: 'Dashboard', tech: ['React', 'Power BI', 'Python'], desc: 'Real-time logistics tracking dashboard with analytics.' },
  ]
  return (
    <>
      <Helmet><title>Portfolio | Scratch From Zero</title></Helmet>
      <section className="pt-28 pb-16 bg-hero-gradient relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="container-app relative z-10 text-center">
          <div className="section-tag mx-auto mb-4 w-fit">Our Work</div>
          <h1 className="section-title mb-4">Projects We've Built</h1>
          <p className="section-subtitle mx-auto">Real client projects delivered by our team. Our students contributed to each of these.</p>
        </div>
      </section>
      <section className="py-20 bg-dark-900">
        <div className="container-app grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map(p => (
            <div key={p.title} className="card p-6">
              <span className="badge badge-blue text-xs mb-3 block w-fit">{p.category}</span>
              <h3 className="font-heading font-bold text-white text-lg mb-2">{p.title}</h3>
              <p className="text-slate-400 text-sm mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-2">{p.tech.map(t => <span key={t} className="badge badge-purple text-xs">{t}</span>)}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
