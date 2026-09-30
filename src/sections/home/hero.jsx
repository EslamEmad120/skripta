'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/animated-reveal'
import { TypewriterText } from '@/components/typewriter'
import { getWhatsAppUrl } from '@/data/agency'

export function HomeHero() {
  return (
    <section className="relative isolate min-h-screen w-full overflow-hidden px-5 pb-8 pt-28 sm:px-8 sm:pb-10 sm:pt-32 lg:px-12 lg:pt-36">
      <motion.div
  initial={{ scale: 1.04 }}
  animate={{ scale: 1 }}
  transition={{ duration: 1.1, ease: 'easeOut' }}
  className="absolute inset-0 -z-10 overflow-hidden bg-neutral-900"
>
        <img
          src="https://res.cloudinary.com/dillnn4li/image/upload/v1787354302/Artboard_1_pijnsq.png"
          alt="Skripta creative studio artwork"
          className="h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.12)_34%,rgba(0,0,0,0.78)_100%)]" />
      </motion.div>

      <div className="relative mx-auto flex min-h-[calc(100svh-8rem)] w-full max-w-[90rem] flex-col justify-between px-2 py-8 text-white sm:px-4 sm:py-10 lg:px-8 lg:py-12">
        
        {/* Top Badge */}
        <Reveal
          className="mx-auto rounded-full border border-white/25 bg-black/20 px-4 py-2 text-center text-xs font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm sm:text-sm"
        >
          Premium brand strategy, design, and digital production.
        </Reveal>

        {/* Center Content */}
        <div className="mx-auto flex max-w-5xl flex-col items-center pb-4 pt-20 text-center sm:pb-8 lg:pb-12">
          <Reveal
            delay={0.1}
            className="max-w-4xl text-[clamp(2.75rem,7vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.055em] text-white drop-shadow-[0_3px_24px_rgba(0,0,0,0.3)]"
          >
            <TypewriterText
              texts={[
                'Ideas need direction.',
                'Ideas need momentum.',
                'Ideas need Skripta.',
              ]}
              tag="span"
            />
          </Reveal>

          <Reveal
            delay={0.2}
            className="mt-7 max-w-xl text-center text-base leading-7 text-white/85 sm:text-lg sm:leading-8"
          >
            Skripta creates elevated experiences for ambitious brands with bold
            digital design, motion-driven narratives, and launch-ready
            production.
          </Reveal>

          <Reveal
            delay={0.3}
            className="mt-7 flex flex-wrap justify-center gap-3"
          >
            <Button className="bg-white text-black hover:bg-gray-200">
              Start a project
            </Button>

            <Button
              variant="ghost"
              className="border border-white/25 bg-black/15 text-white hover:bg-white/15"
            >
              Explore services
            </Button>
          </Reveal>
        </div>

        {/* WhatsApp */}
        <Reveal
          delay={0.4}
          className="mx-auto"
        >
          <a
            href={getWhatsAppUrl(
              'Hello Skripta, I would like to learn more about your services.'
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/60 bg-[#25D366] px-5 py-3 text-sm font-semibold text-black shadow-lg shadow-black/20 transition hover:bg-[#54df83]"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Chat with us on WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  )
}