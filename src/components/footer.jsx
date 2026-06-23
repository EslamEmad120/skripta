import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-surfaceSoft/95 px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.32em] text-slate-500">Skripta</p>
          <p className="max-w-xl text-sm leading-6 text-slate-400">Premium digital agency experiences built for startups, product brands and modern service companies.</p>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300">
          <Link href="/about" className="transition hover:text-white">About</Link>
          <Link href="/services" className="transition hover:text-white">Services</Link>
          <Link href="/portfolio" className="transition hover:text-white">Portfolio</Link>
          <Link href="/contact" className="transition hover:text-white">Contact</Link>
        </div>
      </div>
    </footer>
  )
}
