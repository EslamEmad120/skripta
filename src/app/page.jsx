import { HomeHero } from '@/sections/home/hero'
import { HomeClients } from '@/sections/home/clients'
import { HomeServices } from '@/sections/home/services'
import { HomeProjects } from '@/sections/home/projects'
import { HomeWhy } from '@/sections/home/why'
import { HomeStats } from '@/sections/home/stats'
import { HomeProcess } from '@/sections/home/process'
import { HomeTestimonials } from '@/sections/home/testimonials'
import { HomeCta } from '@/sections/home/cta'

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <HomeHero />
      <HomeClients />
      <HomeServices />
      <HomeProjects />
      <HomeWhy />
      <HomeStats />
      <HomeProcess />
      <HomeTestimonials />
      <HomeCta />
    </main>
  )
}
