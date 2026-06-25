import { clients } from '@/data/agency'
import { Reveal } from '@/components/animated-reveal'

export function HomeClients() {
  return (
    <section className="border-t border-white/10 px-6 py-12 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="grid gap-8 rounded-[2.5rem] border border-white/10 bg-white/5 px-6 py-10 shadow-soft sm:grid-cols-[1fr_2fr] sm:px-10">
            <p className="text-sm uppercase tracking-[0.34em] text-slate-500">Trusted by modern brands</p>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-5">
              {clients.map((client) => (
                <div key={client.name} className="rounded-3xl bg-white/5 p-4 text-center text-sm text-slate-200">{client.name}</div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
