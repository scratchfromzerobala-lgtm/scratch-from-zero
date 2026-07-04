import {
  HiOutlineLightningBolt, HiOutlineUsers, HiOutlineBriefcase,
  HiOutlineChip, HiOutlineSupport, HiOutlineBadgeCheck
} from 'react-icons/hi'

const REASONS = [
  {
    icon: HiOutlineLightningBolt,
    color: 'text-yellow-400',
    bg:    'bg-yellow-400/10',
    title: 'Learn by Doing',
    desc:  'Every course is project-based. Build real applications from day one, not just theory.',
  },
  {
    icon: HiOutlineUsers,
    color: 'text-brand-400',
    bg:    'bg-brand-400/10',
    title: 'Expert Mentors',
    desc:  'Learn from working professionals with 5+ years of industry experience in top companies.',
  },
  {
    icon: HiOutlineBriefcase,
    color: 'text-accent-400',
    bg:    'bg-accent-400/10',
    title: 'Placement Support',
    desc:  'Resume review, mock interviews, HR preparation and direct job referrals to our partner companies.',
  },
  {
    icon: HiOutlineChip,
    color: 'text-green-400',
    bg:    'bg-green-400/10',
    title: 'Live Project Exposure',
    desc:  'Work on real client projects as an intern. Add actual work experience to your resume.',
  },
  {
    icon: HiOutlineSupport,
    color: 'text-purple-400',
    bg:    'bg-purple-400/10',
    title: '1-on-1 Guidance',
    desc:  'Dedicated career counsellor for every student. We track your growth individually.',
  },
  {
    icon: HiOutlineBadgeCheck,
    color: 'text-pink-400',
    bg:    'bg-pink-400/10',
    title: 'Verified Certificates',
    desc:  'Industry-recognized certificates that employers value. Verifiable on our platform.',
  },
]

export default function WhyUsSection() {
  return (
    <section className="py-24 bg-dark-800">
      <div className="container-app">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>
            <div className="section-tag mb-4">Why Scratch From Zero?</div>
            <h2 className="section-title mb-5">
              Not Just Training —<br />
              <span className="gradient-text">A Complete Career System</span>
            </h2>
            <p className="section-subtitle mb-8">
              We don't just teach you to code. We build job-ready professionals with real project experience, strong communication skills, and direct placement support.
            </p>

            {/* Progress bars */}
            <div className="space-y-4">
              {[
                { label: 'Placement Success Rate',  value: 95 },
                { label: 'Student Satisfaction',    value: 98 },
                { label: 'Course Completion Rate',  value: 92 },
              ].map(({ label, value }) => (
                <div key={label}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-300 font-body">{label}</span>
                    <span className="text-brand-400 font-heading font-semibold">{value}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500"
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {REASONS.map(({ icon: Icon, color, bg, title, desc }) => (
              <div key={title} className="card p-5">
                <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <h3 className="font-heading font-semibold text-white text-sm mb-1.5">{title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
