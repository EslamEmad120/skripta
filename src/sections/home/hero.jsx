'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

export function HomeHero() {
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-28 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="inline-flex items-center gap-4 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-300"
            >
              Premium brand strategy, design, and digital production.
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="max-w-3xl text-5xl font-semibold leading-tight tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl"
            >
              We build brands that matter.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="max-w-2xl text-lg leading-8 text-slate-300"
            >
              Skripta creates elevated experiences for ambitious brands with bold digital design, motion-driven narratives, and launch-ready production.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              className="flex flex-col gap-4 sm:flex-row"
            >
              <Button className="bg-white text-black hover:bg-gray-200">
                Start a project
              </Button>
              <Button variant="ghost" className="text-white hover:bg-white/10">
                Explore services
              </Button>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_45%),linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0))] p-1 shadow-glow"
          >
            <img
              src="https://images.unsplash.com/photo-1497493292307-31c376b6e479?auto=format&fit=crop&w=1200&q=80"
              alt="Creative studio workspace"
              className="h-[520px] w-full rounded-[2.75rem] object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
