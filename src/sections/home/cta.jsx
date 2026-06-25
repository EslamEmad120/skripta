import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/animated-reveal'

export function HomeCta() {
  return (
    <section className="bg-surfaceSoft/80 px-6 py-20 sm:px-10 lg:px-16">
      <Reveal className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-[3rem] border border-white/10 bg-white/5 p-12 text-center shadow-glow sm:flex-row sm:text-left">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.34em] text-slate-500">Ready to launch</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Create a premium brand experience with Skripta.</h2>
        </div>
        <Button className="whitespace-nowrap">Book a consultation</Button>
      </Reveal>
    </section>
  )
}
