import { SectionHeading } from '@/components/section-heading'
import { serviceCards } from '@/data/agency'
import { ServiceCard } from '@/components/service-card'

export default function ServicesPage() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading label="Services" title="Brand, product, and motion systems built to perform." description="We support every stage of brand creation with design, digital production and launch-ready web experiences." />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {serviceCards.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}
