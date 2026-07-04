import { Link } from 'react-router-dom'
import { HiArrowRight, HiOutlinePhone } from 'react-icons/hi'

export default function CTASection() {
  return (
    <section className="py-24 bg-dark-800">
      <div className="container-app">
        <div className="relative rounded-3xl overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-700/40 via-dark-700 to-accent-600/30" />
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-brand-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent-500/20 rounded-full blur-3xl" />

          <div className="relative z-10 py-16 px-8 md:px-16 text-center">
            <div className="section-tag mx-auto mb-6 w-fit">🎯 Free Counselling Available</div>
            <h2 className="font-heading font-extrabold text-white leading-tight mb-4"
                style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
              Don't Know Where to Start?
              <br />
              <span className="gradient-text">We'll Guide You From Zero.</span>
            </h2>
            <p className="text-slate-300 text-base md:text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              Book a free 30-minute career counselling session. We'll assess your background and recommend the right path for you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact"  className="btn-primary text-base px-8 py-3.5">
                Book Free Session <HiArrowRight className="w-5 h-5" />
              </Link>
              <a href="tel:+919999999999" className="btn-secondary text-base px-8 py-3.5">
                <HiOutlinePhone className="w-5 h-5" />
                Call Us Now
              </a>
            </div>
            <p className="text-slate-500 text-xs mt-5">No credit card. No commitment. Just a conversation.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
