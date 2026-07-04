import { HiStar } from 'react-icons/hi'

const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    role: 'Java Developer @ Infosys',
    course: 'Java Full Stack',
    text: 'I had zero coding knowledge. After 6 months at Scratch From Zero, I got placed at Infosys with a ₹5.2 LPA package. The live projects made all the difference.',
    avatar: 'PS',
    color: 'from-orange-500 to-red-600',
    rating: 5,
  },
  {
    name: 'Rahul Mehta',
    role: 'Data Analyst @ Deloitte',
    course: 'Data Analytics',
    text: 'The Data Analytics course was incredibly practical. Real datasets, Power BI dashboards, and SQL queries — I was interview-ready in 4 months. Got placed within 2 weeks of completing.',
    avatar: 'RM',
    color: 'from-pink-500 to-rose-600',
    rating: 5,
  },
  {
    name: 'Sneha Reddy',
    role: 'QA Engineer @ TCS',
    course: 'Automation Testing',
    text: 'Mock interviews here are REAL. They grilled me just like the actual interviews. The communication training helped me crack the HR round with confidence.',
    avatar: 'SR',
    color: 'from-green-500 to-emerald-600',
    rating: 5,
  },
  {
    name: 'Karthik Nair',
    role: '.NET Developer @ Wipro',
    course: '.NET Development',
    text: 'The trainers have real industry experience. Not theory teachers. My project is live in production and I added it to my resume. That is what got me the job.',
    avatar: 'KN',
    color: 'from-brand-500 to-violet-600',
    rating: 5,
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-dark-900">
      <div className="container-app">

        <div className="text-center mb-14">
          <div className="flex justify-center mb-4">
            <div className="section-tag">Student Stories</div>
          </div>
          <h2 className="section-title mb-4">
            Real People.{' '}
            <span className="gradient-text">Real Results.</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Don't take our word for it. Hear from students who started from zero and are now working at top companies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TESTIMONIALS.map(({ name, role, course, text, avatar, color, rating }) => (
            <div key={name} className="card p-6">
              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-4">
                {[...Array(rating)].map((_, i) => (
                  <HiStar key={i} className="w-4 h-4 text-yellow-400" />
                ))}
              </div>

              <p className="text-slate-300 text-sm leading-relaxed mb-5 italic">
                "{text}"
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0`}>
                  <span className="font-heading font-bold text-white text-xs">{avatar}</span>
                </div>
                <div>
                  <p className="font-heading font-semibold text-white text-sm">{name}</p>
                  <p className="text-slate-500 text-xs">{role}</p>
                </div>
                <span className="ml-auto badge badge-blue text-[10px]">{course}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
