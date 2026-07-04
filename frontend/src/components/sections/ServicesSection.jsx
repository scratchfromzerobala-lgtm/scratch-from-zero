import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi'
import {
  MdOutlineWebAsset, MdOutlineCode, MdOutlineDesignServices,
  MdOutlineDescription, MdOutlineCampaign
} from 'react-icons/md'

const SERVICES = [
  {
    icon: MdOutlineWebAsset,
    color: 'from-brand-500 to-brand-700',
    title: 'Website Development',
    desc:  'Responsive, fast, and SEO-optimized websites built with modern frameworks. From landing pages to full portals.',
    tags: ['React', 'Next.js', 'WordPress', 'SEO'],
    href: '/services#web',
  },
  {
    icon: MdOutlineCode,
    color: 'from-purple-500 to-violet-700',
    title: 'Software Development',
    desc:  'Custom web applications, APIs, and enterprise software solutions built with industry-standard architecture.',
    tags: ['.NET', 'Node.js', 'Java', 'PostgreSQL'],
    href: '/services#software',
  },
  {
    icon: MdOutlineDesignServices,
    color: 'from-pink-500 to-rose-600',
    title: 'UI/UX Design',
    desc:  'User-centered design that converts. Wireframes, prototypes, design systems, and full product UI.',
    tags: ['Figma', 'Wireframes', 'Prototyping', 'Design System'],
    href: '/services#uiux',
  },
  {
    icon: MdOutlineDescription,
    color: 'from-amber-500 to-orange-600',
    title: 'Documentation Services',
    desc:  'Professional technical writing, SRS, BRD, API docs, user manuals, and SOPs for your business.',
    tags: ['SRS', 'API Docs', 'User Guides', 'SOPs'],
    href: '/services#docs',
  },
  {
    icon: MdOutlineCampaign,
    color: 'from-teal-500 to-emerald-600',
    title: 'Marketing Services',
    desc:  'Digital marketing, social media strategy, content creation, and paid ad campaigns for business growth.',
    tags: ['SEO', 'Social Media', 'Content', 'Ads'],
    href: '/services#marketing',
  },
]

export default function ServicesSection() {
  return (
    <section className="py-24 bg-dark-900">
      <div className="container-app">

        <div className="text-center mb-14">
          <div className="flex justify-center mb-4">
            <div className="section-tag">Our Services</div>
          </div>
          <h2 className="section-title mb-4">
            We Don't Just Teach —
            <br />
            <span className="gradient-text">We Build Too</span>
          </h2>
          <p className="section-subtitle mx-auto">
            As a software company, we deliver real products for real clients. Our students work on these projects — gaining live experience while studying.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map(({ icon: Icon, color, title, desc, tags, href }) => (
            <Link key={title} to={href} className="card p-6 group flex flex-col">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 shadow-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-heading font-semibold text-white text-base mb-2 group-hover:text-brand-300 transition-colors">
                {title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-4">{desc}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {tags.map(t => (
                  <span key={t} className="badge badge-blue text-[10px] px-2 py-0.5">{t}</span>
                ))}
              </div>
              <div className="flex items-center gap-1 text-brand-400 text-sm font-heading font-semibold group-hover:gap-2 transition-all">
                Learn More <HiArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/services" className="btn-primary">
            View All Services <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  )
}
