'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(true)
      }}
      className="space-y-6"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-300">
          <span>Name</span>
          <input className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-white/20" placeholder="Alicia Keys" />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span>Email</span>
          <input className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-white/20" placeholder="hello@company.com" />
        </label>
      </div>
      <label className="space-y-2 text-sm text-slate-300 block">
        <span>Project brief</span>
        <textarea rows={4} className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none transition focus:border-white/20" placeholder="Share the details of your project..." />
      </label>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit">Send inquiry</Button>
        {submitted && <p className="text-sm text-slate-400">Thanks — we’ll follow up within one business day.</p>}
      </div>
    </form>
  )
}
