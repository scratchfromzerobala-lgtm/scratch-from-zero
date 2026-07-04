import { Helmet } from 'react-helmet-async'
import HeroSection       from '@/components/sections/HeroSection'
import StatsSection      from '@/components/sections/StatsSection'
import CoursesSection    from '@/components/sections/CoursesSection'
import ServicesSection   from '@/components/sections/ServicesSection'
import WhyUsSection      from '@/components/sections/WhyUsSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import CareerSection     from '@/components/sections/CareerSection'
import CTASection        from '@/components/sections/CTASection'

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Scratch From Zero | Build Skills. Build Career. Start From Zero.</title>
        <meta name="description" content="India's hybrid tech training institute & software company. Learn Java, Python, .NET, Testing, Data Analytics. Get placed. Start from zero." />
      </Helmet>
      <HeroSection />
      <StatsSection />
      <CoursesSection />
      <WhyUsSection />
      <ServicesSection />
      <CareerSection />
      <TestimonialsSection />
      <CTASection />
    </>
  )
}
