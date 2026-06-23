import { stats } from '@/data/agency'

export function HomeStats() {
  return (
    <section className="border-t border-white/10 px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 rounded-[3rem] border border-white/10 bg-white/5 p-10 shadow-soft sm:grid-cols-3">
          {stats.map((item) => (
            <div key={item.label} className="space-y-3">
              <p className="text-4xl font-semibold text-white">{item.value}</p>
              <p className="text-sm uppercase tracking-[0.32em] text-slate-500">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
