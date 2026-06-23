import { serviceCards } from '@/data/agency'
import { ServiceCard } from '@/components/service-card'

export function HomeServices() {
  return (
    <section className="px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.34em] text-slate-500">Agency services</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Design, motion, and production for ambitious brands.</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {serviceCards.slice(0, 3).map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}
