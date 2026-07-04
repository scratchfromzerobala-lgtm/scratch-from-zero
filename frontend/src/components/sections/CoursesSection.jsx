import { Link } from 'react-router-dom'
import { HiArrowRight, HiClock, HiAcademicCap, HiStar } from 'react-icons/hi'
import { FaJava, FaPython, FaDatabase, FaWindows, FaChartBar } from 'react-icons/fa'
import { SiSelenium } from 'react-icons/si'
import { MdOutlineSchool } from 'react-icons/md'
import { BsBriefcaseFill } from 'react-icons/bs'

const COURSES = [
  { icon: FaJava,       color: 'from-orange-500 to-red-600',   badge: 'Most Popular', title: 'Java Full Stack Development', desc: 'Master Java, Spring Boot, React, and build enterprise-grade web apps from scratch.', duration: '6 Months', level: 'Beginner → Advanced', rating: 4.9, slug: 'java-full-stack' },
  { icon: FaPython,     color: 'from-blue-500 to-cyan-600',    badge: 'Hot 🔥',       title: 'Python Development',          desc: 'Django, Flask, scripting, and automation. Build real-world Python applications.',    duration: '4 Months', level: 'Beginner → Advanced', rating: 4.8, slug: 'python' },
  { icon: FaWindows,    color: 'from-purple-600 to-violet-700',badge: 'Enterprise',   title: '.NET Development',            desc: 'C#, ASP.NET Core, MVC, and RESTful APIs for enterprise software solutions.',         duration: '5 Months', level: 'Beginner → Advanced', rating: 4.7, slug: 'dotnet' },
  { icon: SiSelenium,   color: 'from-green-500 to-emerald-600',badge: 'High Demand',  title: 'Automation Testing',          desc: 'Selenium, TestNG, Cucumber, CI/CD integration. Become a QA Automation Engineer.',   duration: '3 Months', level: 'Intermediate',        rating: 4.8, slug: 'automation-testing' },
  { icon: FaDatabase,   color: 'from-yellow-500 to-orange-600',badge: 'Foundation',   title: 'SQL & Database',              desc: 'PostgreSQL, MySQL, query optimization, stored procedures and database design.',     duration: '2 Months', level: 'Beginner',            rating: 4.6, slug: 'sql-database' },
  { icon: FaChartBar,   color: 'from-pink-500 to-rose-600',   badge: 'Trending',     title: 'Data Analytics',              desc: 'Excel, SQL, Power BI, Python for data analysis. Become a Data Analyst.',            duration: '4 Months', level: 'Beginner → Mid',      rating: 4.9, slug: 'data-analytics' },
  { icon: BsBriefcaseFill, color: 'from-teal-500 to-cyan-600',badge: 'Career Boost', title: 'Interview Preparation',       desc: 'DSA, system design, aptitude, communication, HR rounds — full placement package.', duration: '6 Weeks',  level: 'All Levels',          rating: 5.0, slug: 'interview-prep' },
  { icon: MdOutlineSchool, color: 'from-indigo-500 to-blue-600',badge: 'New',         title: 'Manual Testing',              desc: 'SDLC, STLC, test planning, Jira, bug lifecycle. Master QA fundamentals.',          duration: '2 Months', level: 'Beginner',            rating: 4.7, slug: 'manual-testing' },
]

export default function CoursesSection() {
  return (
    <section className="py-24 bg-dark-900">
      <div className="container-app">
        <div className="text-center mb-14">
          <div className="flex justify-center mb-4">
            <div className="section-tag">Training Programs</div>
          </div>
          <h2 className="section-title mb-4">Industry-Aligned <span className="gradient-text">Tech Courses</span></h2>
          <p className="section-subtitle mx-auto">Hands-on, project-based programs designed to make you job-ready. Learn from industry experts with live mentorship.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COURSES.map(({ icon: Icon, color, badge, title, desc, duration, level, rating, slug }) => (
            <Link key={slug} to={`/courses/${slug}`} className="card p-5 flex flex-col group">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <span className="badge badge-blue text-[10px] w-fit mb-2">{badge}</span>
              <h3 className="font-heading font-semibold text-white text-sm mb-2 leading-snug group-hover:text-brand-300 transition-colors">{title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed flex-1 mb-4">{desc}</p>
              <div className="pt-3 border-t border-white/5 space-y-1.5">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1"><HiClock className="w-3.5 h-3.5" /> {duration}</span>
                  <span className="flex items-center gap-1 text-yellow-400"><HiStar className="w-3.5 h-3.5" /> {rating}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500"><HiAcademicCap className="w-3.5 h-3.5" /> {level}</div>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/courses" className="btn-secondary inline-flex">View All Courses <HiArrowRight className="w-4 h-4" /></Link>
        </div>
      </div>
    </section>
  )
}
