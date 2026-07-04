import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'

const STATS = [
  { value: 500,  suffix: '+', label: 'Students Trained',    desc: 'and growing every month' },
  { value: 95,   suffix: '%', label: 'Placement Rate',      desc: 'within 3 months of completion' },
  { value: 8,    suffix: '+', label: 'Tech Programs',       desc: 'industry-aligned courses' },
  { value: 50,   suffix: '+', label: 'Projects Delivered',  desc: 'for real clients worldwide' },
]

export default function StatsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section className="py-16 bg-dark-900 border-y border-white/5">
      <div className="container-app" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map(({ value, suffix, label, desc }, i) => (
            <div key={label} className="text-center p-6 card">
              <div className="font-heading font-extrabold text-4xl md:text-5xl text-white mb-1">
                {inView ? <CountUp end={value} duration={2} delay={i * 0.15} /> : '0'}
                <span className="gradient-text">{suffix}</span>
              </div>
              <p className="font-heading font-semibold text-slate-200 text-sm mt-1">{label}</p>
              <p className="text-slate-500 text-xs mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
