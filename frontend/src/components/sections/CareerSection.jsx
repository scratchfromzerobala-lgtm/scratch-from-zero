// CareerSection.jsx
import { Link } from 'react-router-dom'
import { HiArrowRight, HiOutlineDocumentText, HiOutlineVideoCamera, HiOutlineClipboardList, HiOutlineBriefcase } from 'react-icons/hi'

const STEPS = [
  { icon: HiOutlineClipboardList, step: '01', title: 'Enroll & Learn',       desc: 'Join a course and start learning with live sessions, recordings, and hands-on projects.' },
  { icon: HiOutlineDocumentText,  step: '02', title: 'Build Your Resume',    desc: 'Use our resume builder, get expert review, and craft a profile that stands out.' },
  { icon: HiOutlineVideoCamera,   step: '03', title: 'Mock Interviews',      desc: 'Practice with trainers, get real feedback, improve communication and confidence.' },
  { icon: HiOutlineBriefcase,     step: '04', title: 'Get Placed',           desc: 'Apply to partner companies, attend job drives, and land your first tech job.' },
]

export default function CareerSection() {
  return (
    <section className="py-24 bg-dark-800">
      <div className="container-app">
        <div className="text-center mb-14">
          <div className="flex justify-center mb-4">
            <div className="section-tag">Career Building</div>
          </div>
          <h2 className="section-title mb-4">
            Your Journey From{' '}
            <span className="gradient-text">Zero to Employed</span>
          </h2>
          <p className="section-subtitle mx-auto">
            A structured 4-step career system that takes you from complete beginner to placed professional.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-brand-500/0 via-brand-500/50 to-brand-500/0 z-0" />

          {STEPS.map(({ icon: Icon, step, title, desc }) => (
            <div key={step} className="card p-6 text-center relative z-10">
              <div className="relative inline-flex mb-4">
                <div className="w-14 h-14 rounded-2xl bg-brand-500/15 border border-brand-500/20 flex items-center justify-center mx-auto">
                  <Icon className="w-7 h-7 text-brand-400" />
                </div>
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-brand-500 text-white text-[10px] font-heading font-bold flex items-center justify-center">
                  {step}
                </span>
              </div>
              <h3 className="font-heading font-semibold text-white text-sm mb-2">{title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/career" className="btn-primary">
            Explore Career Programs <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
