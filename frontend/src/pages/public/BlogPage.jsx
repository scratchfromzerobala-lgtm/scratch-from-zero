import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { HiOutlineDocumentText } from 'react-icons/hi'

export default function BlogPage() {
  return (
    <>
      <Helmet><title>Blog | Scratch From Zero</title></Helmet>
      <section className="pt-28 pb-16 bg-hero-gradient relative min-h-[70vh] flex items-center">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="container-app relative z-10 text-center">
          <div className="section-tag mx-auto mb-4 w-fit">Coming Soon</div>
          <h1 className="section-title mb-4">The Blog Is On Its Way</h1>
          <p className="section-subtitle mx-auto mb-8">
            We're putting together tutorials, placement stories, and career tips from our trainers and students.
            Nothing published yet — check back soon, or reach out directly if you have a question in the meantime.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="btn-primary">Ask Us Directly</Link>
            <Link to="/courses" className="btn-secondary">Browse Courses</Link>
          </div>
          <div className="mt-16 card p-8 max-w-md mx-auto">
            <HiOutlineDocumentText className="w-8 h-8 text-brand-400 mx-auto mb-3" />
            <p className="text-slate-400 text-sm">
              Want to be notified when we publish our first post? Send us a note via the contact form and we'll let you know.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}