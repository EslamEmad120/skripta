import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/animated-reveal'

export function HomeWhy() {
  return (
    <section className="px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <div className="rounded-[3rem] border border-white/10 bg-white/5 p-10 shadow-soft backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.34em] text-slate-500">Why Skripta</p>
            <h2 className="mt-6 text-4xl font-semibold text-white sm:text-5xl">A creative partner for brands that want clarity, craft, and velocity.</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">We move confidently with a refined creative process that keeps every project aligned, premium, and launch-ready. Our team supports brand systems, websites, motion, and digital campaigns in one cohesive workflow.</p>
            <Button className="mt-8">See our approach</Button>
          </div>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          <Reveal delay={0.05} className="rounded-[2.5rem] border border-white/10 bg-surfaceSoft p-8 shadow-soft">
            <p className="text-sm uppercase tracking-[0.34em] text-slate-500">Creative focus</p>
            <p className="mt-4 text-lg font-semibold text-white">Design systems that feel editorial and modern.</p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[2.5rem] border border-white/10 bg-surfaceSoft p-8 shadow-soft">
            <p className="text-sm uppercase tracking-[0.34em] text-slate-500">Digital growth</p>
            <p className="mt-4 text-lg font-semibold text-white">Web experiences built for premium storytelling and conversion.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
