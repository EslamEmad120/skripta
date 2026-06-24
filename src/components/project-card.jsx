'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export function ProjectCard({ project }) {
  const previewImage = project.images?.[0] || project.image || '/placeholder.png'

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <motion.article
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-soft backdrop-blur-xl transition-transform duration-500 hover:-translate-y-2 hover:shadow-glow"
      >
        <div className="relative h-[340px] w-full overflow-hidden bg-surfaceSoft">
          <img
            src={previewImage}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

          <div className="absolute left-6 bottom-6 hidden rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.34em] text-slate-200 backdrop-blur sm:block">
            {project.category}
          </div>
        </div>

        <div className="space-y-3 p-8 pt-6">
          <h3 className="text-2xl font-semibold text-white">
            {project.title}
          </h3>
          <p className="text-slate-300 leading-7">
            {project.description}
          </p>
        </div>
      </motion.article>
    </Link>
  )
}