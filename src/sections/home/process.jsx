'use client'

import { motion } from 'framer-motion'

const steps = [
  { title: 'Research', description: 'Understanding your brand, market, and audience before design begins.' },
  { title: 'Design', description: 'Crafting premium visual systems, motion, and web architecture.' },
  { title: 'Launch', description: 'Delivering polished assets, production guidance, and post-launch momentum.' }
]

export function HomeProcess() {
  return (
    <section className="px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.34em] text-slate-500">Process</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">A streamlined workflow for premium digital launches.</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.12, duration: 0.55, ease: 'easeOut' }}
              className="rounded-[2.5rem] border border-white/10 bg-surfaceSoft p-8 shadow-soft"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-white/5 text-lg font-semibold text-white">{index + 1}</div>
              <h3 className="text-2xl font-semibold text-white">{step.title}</h3>
              <p className="mt-4 text-slate-300 leading-7">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
