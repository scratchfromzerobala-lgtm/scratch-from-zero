import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { HiOutlineSearch, HiArrowRight, HiClock, HiStar, HiAcademicCap } from 'react-icons/hi'

const ALL_COURSES = [
  { title: 'Java Full Stack Development', slug: 'java-full-stack',   category: 'Development', duration: '6 Months', level: 'Beginner', rating: 4.9, enrolled: 120, desc: 'Master Java, Spring Boot, Hibernate, React and build enterprise-grade applications.' },
  { title: 'Python Development',          slug: 'python',            category: 'Development', duration: '4 Months', level: 'Beginner', rating: 4.8, enrolled: 98,  desc: 'Django, Flask, scripting, automation and real-world Python project development.' },
  { title: '.NET Development',            slug: 'dotnet',            category: 'Development', duration: '5 Months', level: 'Beginner', rating: 4.7, enrolled: 75,  desc: 'C#, ASP.NET Core MVC, Web API and enterprise software architecture.' },
  { title: 'Manual Testing',             slug: 'manual-testing',    category: 'Testing',     duration: '2 Months', level: 'Beginner', rating: 4.7, enrolled: 60,  desc: 'SDLC, STLC, test case writing, bug lifecycle, Jira and defect management.' },
  { title: 'Automation Testing',         slug: 'automation-testing', category: 'Testing',    duration: '3 Months', level: 'Intermediate', rating: 4.8, enrolled: 85, desc: 'Selenium WebDriver, TestNG, Cucumber BDD, Maven, CI/CD pipeline integration.' },
  { title: 'SQL & Database',             slug: 'sql-database',      category: 'Database',    duration: '2 Months', level: 'Beginner', rating: 4.6, enrolled: 110, desc: 'PostgreSQL, MySQL, complex queries, stored procedures and database design.' },
  { title: 'Data Analytics',             slug: 'data-analytics',    category: 'Analytics',   duration: '4 Months', level: 'Beginner', rating: 4.9, enrolled: 90,  desc: 'Excel, SQL, Python for analytics, Power BI dashboards and data storytelling.' },
  { title: 'Interview Preparation',      slug: 'interview-prep',    category: 'Career',      duration: '6 Weeks',  level: 'All Levels', rating: 5.0, enrolled: 200, desc: 'DSA, aptitude, communication skills, HR rounds and complete placement preparation.' },
]

const CATEGORIES = ['All', 'Development', 'Testing', 'Database', 'Analytics', 'Career']

export default function CoursesPage() {
  const [search,   setSearch]   = useState('')
  const [category, setCategory] = useState('All')

  const filtered = ALL_COURSES.filter(c => {
    const matchCat    = category === 'All' || c.category === category
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <>
      <Helmet>
        <title>Courses | Scratch From Zero</title>
        <meta name="description" content="Explore industry-aligned tech courses at Scratch From Zero. Java, Python, .NET, Testing, Data Analytics and more." />
      </Helmet>

      {/* Hero */}
      <section className="pt-28 pb-16 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="container-app relative z-10 text-center">
          <div className="section-tag mx-auto mb-4 w-fit">8 Industry-Aligned Programs</div>
          <h1 className="section-title mb-4">Our Training Programs</h1>
          <p className="section-subtitle mx-auto mb-8">
            Hands-on, project-based courses built with industry experts. No prior experience needed.
          </p>

          {/* Search */}
          <div className="relative max-w-md mx-auto">
            <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-field pl-11"
            />
          </div>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="py-16 bg-dark-900">
        <div className="container-app">

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-heading font-medium transition-all ${
                  category === cat
                    ? 'bg-brand-500 text-white shadow-glow-blue'
                    : 'glass text-slate-400 hover:text-white border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map(course => (
                <Link key={course.slug} to={`/courses/${course.slug}`} className="card p-6 flex flex-col group">
                  <div className="flex items-start justify-between mb-3">
                    <span className="badge badge-blue text-xs">{course.category}</span>
                    <span className="flex items-center gap-1 text-yellow-400 text-xs">
                      <HiStar className="w-3.5 h-3.5" /> {course.rating}
                    </span>
                  </div>
                  <h3 className="font-heading font-semibold text-white text-base mb-2 group-hover:text-brand-300 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-1 mb-4">{course.desc}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-white/5 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><HiClock className="w-3.5 h-3.5" /> {course.duration}</span>
                    <span className="flex items-center gap-1"><HiAcademicCap className="w-3.5 h-3.5" /> {course.level}</span>
                    <span>{course.enrolled}+ enrolled</span>
                  </div>
                  <div className="flex items-center gap-1 text-brand-400 text-sm font-semibold mt-4 group-hover:gap-2 transition-all">
                    View Course <HiArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-slate-500">
              <p className="text-lg mb-2">No courses found</p>
              <p className="text-sm">Try a different search or category</p>
            </div>
          )}

        </div>
      </section>
    </>
  )
}
