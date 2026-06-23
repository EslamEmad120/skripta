import { SectionHeading } from '@/components/section-heading'
import { ContactForm } from '@/components/contact-form'

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="Contact" title="Let’s collaborate on your next brand project." description="Share your goals and we’ll tailor a premium digital strategy that elevates your brand." />
        <div className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6 rounded-[2.5rem] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xl">
            <h3 className="text-xl font-semibold text-white">Start a project</h3>
            <p className="text-slate-300 leading-7">Complete the form and our team will respond within one business day with a tailored proposal.</p>
            <ContactForm />
          </div>
          <div className="space-y-6 rounded-[2.5rem] border border-white/10 bg-surfaceSoft p-8 shadow-soft backdrop-blur-xl">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.32em] text-slate-500">Studio</p>
              <p className="mt-3 text-lg font-semibold text-white">Skripta Agency</p>
              <p className="mt-4 text-slate-300 leading-7">We are a remote-first creative studio focused on premium digital experiences for startups, tech brands and modern service companies.</p>
            </div>
            <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.32em] text-slate-500">Email</p>
              <p className="text-lg font-medium text-white">hello@skripta.agency</p>
              <p className="text-sm uppercase tracking-[0.32em] text-slate-500">Location</p>
              <p className="text-lg font-medium text-white">Global — Remote</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
