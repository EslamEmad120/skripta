'use client'

import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getWhatsAppUrl } from '@/data/agency'

export function ContactForm() {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' })

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return

    const message = [
      'Hello Skripta, I would like to get in touch.',
      `Full Name: ${formData.name}`,
      `Phone Number: ${formData.phone}`,
      `Message: ${formData.message}`
    ].join('\n')

    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-300">
          <span>Full Name</span>
          <input name="name" value={formData.name} onChange={handleChange} required autoComplete="name" className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-white/20" placeholder="Alicia Keys" />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span>Phone Number</span>
          <input name="phone" value={formData.phone} onChange={handleChange} required type="tel" inputMode="tel" autoComplete="tel" pattern="[+]?[0-9 ()-]{7,}" title="Enter a valid phone number" className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-white/20" placeholder="+20 100 000 0000" />
        </label>
      </div>
      <label className="space-y-2 text-sm text-slate-300 block">
        <span>Message</span>
        <textarea name="message" value={formData.message} onChange={handleChange} required rows={4} className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none transition focus:border-white/20" placeholder="Tell us about your project..." />
      </label>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" className="gap-2">
          <MessageCircle size={18} aria-hidden="true" />
          Contact Us on WhatsApp
        </Button>
        <p className="text-sm text-slate-400">Your message will open in WhatsApp.</p>
      </div>
    </form>
  )
}
