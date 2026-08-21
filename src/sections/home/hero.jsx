'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/animated-reveal'
import { TypewriterText } from '@/components/typewriter'
import { getWhatsAppUrl } from '@/data/agency'

export function HomeHero() {
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-28 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="order-first lg:order-last relative overflow-hidden rounded-[3rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_45%),linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0))] p-1 shadow-glow"
          >
            <img
              src="https://images.unsplash.com/photo-1497493292307-31c376b6e479?auto=format&fit=crop&w=1200&q=80"
              alt="Creative studio workspace"
              className="h-[520px] w-full rounded-[2.75rem] object-cover"
            />
          </motion.div>

          <div className="space-y-8">
            <Reveal className="inline-flex items-center gap-4 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-300">
              Premium brand strategy, design, and digital production.
            </Reveal>
            <Reveal delay={0.1} className="max-w-3xl text-5xl font-semibold leading-tight tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl">
              <TypewriterText texts={['We build brands that matter.']} tag="span" />
            </Reveal>
            <Reveal delay={0.2} className="max-w-2xl text-lg leading-8 text-slate-300">
              Skripta creates elevated experiences for ambitious brands with bold digital design, motion-driven narratives, and launch-ready production.
            </Reveal>
            <Reveal delay={0.3} className="flex flex-col gap-4 sm:flex-row">
              <Button className="bg-white text-black hover:bg-gray-200">
                Start a project
              </Button>
              <Button variant="ghost" className="text-white hover:bg-white/10">
                Explore services
              </Button>
            </Reveal>
            <Reveal delay={0.4}>
              <a
                href={getWhatsAppUrl('Hello Skripta, I would like to learn more about your services.')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#25D366]/25"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Chat with us on WhatsApp
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
