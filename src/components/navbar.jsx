'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import { cn } from '@/lib/utils'

import logo from '@/assets/Logo white-01.png'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/production', label: 'Production' },
  { href: '/contact', label: 'Contact' }
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  return (
    <header className={cn(
      'z-50 border-b border-white/10',
      isHome
        ? 'absolute inset-x-0 top-0 bg-black/10 backdrop-blur-sm'
        : 'sticky top-0 bg-surface/80 backdrop-blur-xl'
    )}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">

        {/* LOGO بدل النص */}
        <Link href="/" className="flex items-center">
          <Image
            src={logo}
            alt="Skripta"
            priority
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-slate-300 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA + Menu */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Button variant="outline" className="hidden md:inline-flex">
            Get in touch
          </Button>

          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex rounded-full border border-white/10 bg-white/5 p-3 text-slate-200 transition hover:bg-white/10 md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={
          cn('md:hidden', open ? 'max-h-[380px]' : 'max-h-0') +
          ' overflow-hidden transition-all duration-300'
        }
      >
        <div className="space-y-2 border-t border-white/10 bg-surfaceSoft px-6 py-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-3xl px-4 py-3 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </Link>
          ))}

          <ThemeToggle />

          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="block rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent/90"
          >
            Let's talk
          </Link>
        </div>
      </div>
    </header>
  )
}