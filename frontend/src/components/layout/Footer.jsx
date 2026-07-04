import { Link } from 'react-router-dom'
import {
  HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker
} from 'react-icons/hi'
import {
  FaLinkedinIn, FaInstagram, FaYoutube, FaGithub
} from 'react-icons/fa'

const FOOTER_LINKS = {
  Platform: [
    { label: 'Courses',     to: '/courses' },
    { label: 'Services',    to: '/services' },
    { label: 'Portfolio',   to: '/portfolio' },
    { label: 'Internship',  to: '/internship' },
    { label: 'Career Guide',to: '/career' },
  ],
  Company: [
    { label: 'About Us',   to: '/about' },
    { label: 'Contact',    to: '/contact' },
    { label: 'Blog',       to: '/blog' },
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms',      to: '/terms' },
  ],
  Courses: [
    { label: 'Java Full Stack',    to: '/courses/java-full-stack' },
    { label: 'Python Dev',         to: '/courses/python' },
    { label: '.NET Dev',           to: '/courses/dotnet' },
    { label: 'Manual Testing',     to: '/courses/manual-testing' },
    { label: 'Data Analytics',     to: '/courses/data-analytics' },
  ],
}

const SOCIALS = [
  { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
  { icon: FaInstagram,  href: '#', label: 'Instagram' },
  { icon: FaYoutube,    href: '#', label: 'YouTube' },
  { icon: FaGithub,     href: '#', label: 'GitHub' },
]

export default function Footer() {
  return (
    <footer className="bg-dark-800 border-t border-white/5 mt-auto">
      {/* CTA Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-brand-700/30 via-dark-700 to-accent-600/20 border-b border-white/5">
        <div className="container-app py-12 text-center">
          <h2 className="font-heading font-bold text-white text-2xl md:text-3xl mb-3">
            Ready to Start From Zero?
          </h2>
          <p className="text-slate-400 text-sm mb-6">
            Join 500+ students who already transformed their careers.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/courses"  className="btn-primary">Explore Courses</Link>
            <Link to="/contact"  className="btn-secondary">Talk to Us</Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-app py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <img src="/logo.png" alt="Scratch From Zero" className="w-10 h-10 rounded-xl" />
              <div>
                <p className="font-heading font-bold text-white leading-tight">Scratch From Zero</p>
                <p className="text-slate-500 text-xs">Build Skills. Build Career.</p>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-5 max-w-xs">
              India's hybrid tech training institute and software company. We train, build, and launch careers from zero.
            </p>

            {/* Contact */}
            <div className="space-y-2.5">
              <a href="mailto:Scratchfromzero01@gmail.com" className="flex items-center gap-2.5 text-slate-400 hover:text-brand-400 text-sm transition-colors">
                <HiOutlineMail className="w-4 h-4 shrink-0" />
                Scratchfromzero01@gmail.com
              </a>
              <a href="tel:+918072836322" className="flex items-center gap-2.5 text-slate-400 hover:text-brand-400 text-sm transition-colors">
                <HiOutlinePhone className="w-4 h-4 shrink-0" />
                +91 80728 36322
              </a>
              <div className="flex items-start gap-2.5 text-slate-400 text-sm">
                <HiOutlineLocationMarker className="w-4 h-4 shrink-0 mt-0.5" />
                <span>4th Street, Jayalakshmi Nagar, Kattupakkam, Chennai 600056</span>
              </div>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-2 mt-5">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-500/20 hover:border-brand-500/30 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-heading font-semibold text-white text-sm mb-4 uppercase tracking-wider">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-slate-400 hover:text-white text-sm transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 py-5">
        <div className="container-app flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Scratch From Zero. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-slate-300 transition-colors">Privacy</Link>
            <Link to="/terms"   className="hover:text-slate-300 transition-colors">Terms</Link>
            <a href="/sitemap.xml" className="hover:text-slate-300 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}