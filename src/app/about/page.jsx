import { SectionHeading } from '@/components/section-heading'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { servicesData } from '@/data/agency'

const aboutHighlights = [
  'Strategic creative direction for luxury brands.',
  'High-performance web design and production workflows.',
  'Brand systems, storytelling, and digital identity evolution.'
]

export default function AboutPage() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading label="About" title="We build brands that stand out." description="Skripta blends strategy, motion, and premium craftsmanship to create digital experiences with lasting impact." />
        <div className="mt-16 grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8">
            <div className="space-y-6 rounded-4xl border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xl">
              <Badge>Agency DNA</Badge>
              <p className="max-w-3xl text-lg leading-8 text-slate-200">
                We partner with ambitious companies and founders who want a refined brand voice, modern digital identity and powerful storytelling across every touchpoint.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                {aboutHighlights.map((highlight) => (
                  <Card key={highlight} className="rounded-3xl border border-white/10 bg-surfaceSoft p-5">
                    <p className="text-sm leading-6 text-slate-300">{highlight}</p>
                  </Card>
                ))}
              </div>
            </div>
            <div className="rounded-4xl border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xl">
              <h3 className="text-xl font-semibold text-white">Crafted for premium growth</h3>
              <p className="mt-4 max-w-2xl text-slate-300 leading-7">
                Every project is designed to elevate perception and performance. Our process moves quickly, stays precise, and produces consistent quality from concept to launch.
              </p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-[2.5rem] border border-white/10 bg-surfaceSoft p-8 shadow-soft backdrop-blur-xl">
              <h3 className="text-base uppercase tracking-[0.3em] text-slate-500">Our approach</h3>
              <ul className="mt-8 space-y-6">
                {servicesData.slice(0, 3).map((service) => (
                  <li key={service.title} className="space-y-2">
                    <h4 className="text-lg font-semibold text-white">{service.title}</h4>
                    <p className="text-slate-300 leading-7">{service.description}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.18),transparent_40%),radial-gradient(circle_at_bottom,rgba(56,189,248,0.12),transparent_30%)] p-8 shadow-glow">
              <h3 className="text-lg font-semibold text-white">Design for modern luxury</h3>
              <p className="mt-4 text-slate-300 leading-7">
                We deliver polished interfaces, motion-rich detail, and premium visual systems that create credibility and momentum for emerging brands.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
