'use client'

import { motion } from 'framer-motion'

export function ServiceCard({ service }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xl transition hover:-translate-y-1 hover:border-white/20"
    >
      <div className="inline-flex rounded-3xl bg-white/5 px-4 py-2 text-sm text-slate-200">
        {service.category}
      </div>
      <h3 className="mt-6 text-2xl font-semibold text-white">{service.title}</h3>
      <p className="mt-4 text-slate-300 leading-7">{service.description}</p>
    </motion.article>
  )
}
