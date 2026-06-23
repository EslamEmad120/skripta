import { SectionHeading } from '@/components/section-heading'
import { productionSteps } from '@/data/agency'

export default function ProductionPage() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading label="Production" title="Creative production with editorial polish." description="From motion campaigns to launch assets, we produce content that helps premium brands stand out." />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {productionSteps.map((step) => (
            <div key={step.title} className="rounded-[2rem] border border-white/10 bg-surfaceSoft p-8 shadow-soft backdrop-blur-xl">
              <div className="mb-4 inline-flex rounded-full bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-slate-400">
                {step.label}
              </div>
              <h3 className="text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-4 text-slate-300 leading-7">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
