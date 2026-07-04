import { Helmet } from 'react-helmet-async'
import ServicesSection from '@/components/sections/ServicesSection'
import CTASection from '@/components/sections/CTASection'
export default function ServicesPage() {
  return (
    <>
      <Helmet><title>Services | Scratch From Zero</title></Helmet>
      <section className="pt-28 pb-4 bg-hero-gradient relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="container-app relative z-10 text-center">
          <div className="section-tag mx-auto mb-4 w-fit">Software Services</div>
          <h1 className="section-title mb-4">What We Build For You</h1>
          <p className="section-subtitle mx-auto">Professional software solutions delivered by our expert team. Every project is also a learning opportunity for our students.</p>
        </div>
      </section>
      <ServicesSection />
      <CTASection />
    </>
  )
}
