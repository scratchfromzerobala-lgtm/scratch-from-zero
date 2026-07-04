import { Helmet } from 'react-helmet-async'

const SECTIONS = [
  {
    title: '1. What We Collect',
    body: `When you register for an account, enroll in a course, submit the contact form, or use our AI chat assistant, we collect information you provide directly — such as your name, email address, phone number, and any messages you send us. If you're a student, we also store your course progress, assignment submissions, and certificates.`,
  },
  {
    title: '2. How We Use It',
    body: `We use this information to create and manage your account, deliver course content, respond to inquiries, issue certificates, and improve our programs. Contact form and chat submissions may be used to follow up about our courses or services. We do not sell your personal information to third parties.`,
  },
  {
    title: '3. AI Chat Assistant',
    body: `Our website includes an AI-powered chat widget to answer questions about courses and services. Messages you send to the chat assistant are processed in real time by a third-party AI provider to generate a response. We do not store chat conversations on our servers.`,
  },
  {
    title: '4. Data Sharing',
    body: `We may share information with service providers who help us operate the platform (such as email delivery, hosting, and database providers), solely to the extent needed to provide our services. We do not share your data with advertisers.`,
  },
  {
    title: '5. Data Security',
    body: `We take reasonable technical and organizational measures to protect your information, including password hashing and encrypted connections. However, no online system is 100% secure, and we cannot guarantee absolute security.`,
  },
  {
    title: '6. Your Choices',
    body: `You can review and update your profile information from your dashboard at any time. To request deletion of your account or data, contact us using the details below.`,
  },
  {
    title: '7. Children\'s Privacy',
    body: `Our courses are intended for students who are at least 16 years old, or who have parental/guardian consent where applicable. We do not knowingly collect personal information from children without appropriate consent.`,
  },
  {
    title: '8. Changes to This Policy',
    body: `We may update this policy from time to time. We'll post the revised version on this page with an updated date.`,
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <Helmet><title>Privacy Policy | Scratch From Zero</title></Helmet>
      <section className="pt-28 pb-16 bg-hero-gradient relative">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="container-app relative z-10 text-center">
          <div className="section-tag mx-auto mb-4 w-fit">Legal</div>
          <h1 className="section-title mb-4">Privacy Policy</h1>
          <p className="section-subtitle mx-auto">Last updated: July 2026</p>
        </div>
      </section>

      <section className="py-16 bg-dark-900">
        <div className="container-app max-w-2xl">
          <div className="card p-5 mb-10 border-accent-500/20">
            <p className="text-slate-400 text-sm leading-relaxed">
              <strong className="text-white">Note:</strong> this is a general-purpose template covering the standard
              points a privacy policy should address. It hasn't been reviewed by a lawyer and should be checked for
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
              <h2 className="font-heading font-semibold text-white text-lg mb-2">9. Contact Us</h2>
              <p className="text-slate-400 leading-relaxed text-sm">
                Questions about this policy? Email <a href="mailto:Scratchfromzero01@gmail.com" className="text-brand-400 hover:underline">Scratchfromzero01@gmail.com</a> or call +91 80728 36322.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}