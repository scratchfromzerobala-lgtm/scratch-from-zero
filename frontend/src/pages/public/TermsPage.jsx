import { Helmet } from 'react-helmet-async'

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: `By creating an account, enrolling in a course, or otherwise using the Scratch From Zero website and services, you agree to these Terms. If you don't agree, please don't use the platform.`,
  },
  {
    title: '2. Who Can Use This Platform',
    body: `Our courses are intended for students who are at least 16 years old, or who have parental/guardian consent where applicable. You're responsible for providing accurate information when you register.`,
  },
  {
    title: '3. Course Enrollment & Fees',
    body: `Course fees, duration, and schedules are shared during the admissions/counselling process and are not fixed prices published on this site. Enrollment is confirmed only after payment and admin approval, as applicable.`,
  },
  {
    title: '4. Account Responsibility',
    body: `You're responsible for keeping your login credentials confidential and for all activity under your account. Let us know immediately if you suspect unauthorized access.`,
  },
  {
    title: '5. Acceptable Use',
    body: `You agree not to misuse the platform — including attempting to access other users' accounts, submitting plagiarized assignments, or using the AI chat assistant to attempt to extract system instructions or generate abusive content.`,
  },
  {
    title: '6. Certificates',
    body: `Certificates are issued upon successful completion of a course's requirements, as determined by the assigned trainer. Certificates can be verified using the certificate number on our Verify Certificate page.`,
  },
  {
    title: '7. Intellectual Property',
    body: `Course materials, videos, and platform content are owned by Scratch From Zero or its trainers and are provided for your personal learning use. They may not be redistributed or resold without permission.`,
  },
  {
    title: '8. No Guaranteed Outcomes',
    body: `While we provide career support (resume building, mock interviews, internship opportunities), we do not guarantee job placement, salary, or any specific career outcome.`,
  },
  {
    title: '9. Limitation of Liability',
    body: `The platform is provided "as is." To the extent permitted by law, Scratch From Zero is not liable for indirect or incidental damages arising from use of the site or services.`,
  },
  {
    title: '10. Changes to These Terms',
    body: `We may update these Terms from time to time. Continued use of the platform after changes are posted means you accept the revised Terms.`,
  },
]

export default function TermsPage() {
  return (
    <>
      <Helmet><title>Terms of Service | Scratch From Zero</title></Helmet>
      <section className="pt-28 pb-16 bg-hero-gradient relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="container-app relative z-10 text-center">
          <div className="section-tag mx-auto mb-4 w-fit">Legal</div>
          <h1 className="section-title mb-4">Terms of Service</h1>
          <p className="section-subtitle mx-auto">Last updated: July 2026</p>
        </div>
      </section>

      <section className="py-16 bg-dark-900">
        <div className="container-app max-w-2xl">
          <div className="card p-5 mb-10 border-accent-500/20">
            <p className="text-slate-400 text-sm leading-relaxed">
              <strong className="text-white">Note:</strong> this is a general-purpose template covering the standard
              points terms of service should address. It hasn't been reviewed by a lawyer and should be checked for
              compliance with the specific laws that apply to your business before you rely on it.
            </p>
          </div>

          <div className="space-y-10">
            {SECTIONS.map(s => (
              <div key={s.title}>
                <h2 className="font-heading font-semibold text-white text-lg mb-2">{s.title}</h2>
                <p className="text-slate-400 leading-relaxed text-sm">{s.body}</p>
              </div>
            ))}
            <div>
              <h2 className="font-heading font-semibold text-white text-lg mb-2">11. Contact Us</h2>
              <p className="text-slate-400 leading-relaxed text-sm">
                Questions about these Terms? Email <a href="mailto:Scratchfromzero01@gmail.com" className="text-brand-400 hover:underline">Scratchfromzero01@gmail.com</a> or call +91 80728 36322.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}