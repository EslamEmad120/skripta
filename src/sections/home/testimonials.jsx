import { testimonials } from '@/data/agency'

export function HomeTestimonials() {
  return (
    <section className="border-t border-white/10 px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.34em] text-slate-500">Testimonials</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">The clients we partner with share meaningful results.</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {testimonials.map((item) => (
            <div key={item.author} className="rounded-[2.5rem] border border-white/10 bg-white/5 p-10 shadow-soft backdrop-blur-xl">
              <p className="text-xl leading-8 text-slate-100">“{item.quote}”</p>
              <p className="mt-8 text-sm uppercase tracking-[0.34em] text-slate-500">{item.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
