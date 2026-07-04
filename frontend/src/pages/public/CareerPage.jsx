import { Helmet } from 'react-helmet-async'
import CareerSection from '@/components/sections/CareerSection'
import CTASection from '@/components/sections/CTASection'
export default function CareerPage() {
  return (
    <>
      <Helmet><title>Career Building | Scratch From Zero</title></Helmet>
      <section className="pt-28 pb-4 bg-hero-gradient relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="container-app relative z-10 text-center">
          <div className="section-tag mx-auto mb-4 w-fit">Career Programs</div>
          <h1 className="section-title mb-4">Build a Career, Not Just Skills</h1>
          <p className="section-subtitle mx-auto">Resume building, mock interviews, aptitude training, communication skills — everything you need to land your dream job.</p>
        </div>
      </section>
      <CareerSection />
      <CTASection />
    </>
  )
}
