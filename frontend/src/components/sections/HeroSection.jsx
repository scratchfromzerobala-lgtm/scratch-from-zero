import { Link } from 'react-router-dom'
import { HiArrowRight, HiPlay } from 'react-icons/hi'
import { FaCode, FaBriefcase, FaRocket } from 'react-icons/fa'

const HIGHLIGHTS = [
  { icon: FaCode,      label: 'Industry-Ready Courses' },
  { icon: FaBriefcase, label: 'Placement Support' },
  { icon: FaRocket,    label: 'Live Projects' },
]

const TECH_BADGES = [
  'Java', 'Python', '.NET', 'React', 'SQL', 'Testing', 'Data Analytics', 'UI/UX'
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-hero-gradient overflow-hidden pt-16">

      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="container-app relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center">

          {/* Tag */}
          <div className="flex justify-center mb-6">
            <div className="section-tag animate-fade-up">
              🚀 India's #1 Tech Career Platform
            </div>
          </div>

          {/* Headline */}
          <h1 className="font-heading font-extrabold text-white leading-[1.1] mb-6 animate-fade-up animate-delay-100"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
            Build Skills.{' '}
            <span className="gradient-text">Build Career.</span>
            <br />
            Start From Zero.
          </h1>

          {/* Subheading */}
          <p className="text-slate-400 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto animate-fade-up animate-delay-200">
            A hybrid platform combining <strong className="text-slate-200">Tech Training</strong>,{' '}
            <strong className="text-slate-200">Software Development</strong>, and{' '}
            <strong className="text-slate-200">Career Building</strong>.
            Zero experience required — we take you from scratch to job-ready.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap justify-center gap-4 mb-10 animate-fade-up animate-delay-300">
            <Link to="/courses"  className="btn-primary text-base px-8 py-3.5">
              Explore Courses
              <HiArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/contact" className="btn-secondary text-base px-8 py-3.5">
              <HiPlay className="w-5 h-5" />
              Free Counselling
            </Link>
          </div>

          {/* Highlights */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-up animate-delay-400">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 px-4 py-2 glass rounded-full text-sm text-slate-300">
                <Icon className="w-4 h-4 text-brand-400" />
                {label}
              </div>
            ))}
          </div>

          {/* Tech badges */}
          <div className="animate-fade-up animate-delay-500">
            <p className="text-slate-600 text-xs uppercase tracking-widest mb-4 font-heading">Technologies We Teach</p>
            <div className="flex flex-wrap justify-center gap-2">
              {TECH_BADGES.map(tech => (
                <span key={tech} className="px-3 py-1.5 glass rounded-lg text-xs font-mono text-slate-400 border border-white/5 hover:border-brand-500/30 hover:text-brand-300 transition-all cursor-default">
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent pointer-events-none" />
    </section>
  )
}
