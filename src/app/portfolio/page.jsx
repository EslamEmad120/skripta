import { SectionHeading } from '@/components/section-heading'
import { projectList } from '@/data/agency'
import { ProjectCard } from '@/components/project-card'

export default function PortfolioPage() {
  return (
    <section className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        
        <SectionHeading
          label="Portfolio"
          title="Recent work from Skripta studio."
          description="A curated selection of premium digital experiences and brand systems."
        />

        {/* GRID */}
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projectList?.map((project, index) => (
            <ProjectCard key={project.title || index} project={project} />
          ))}
        </div>

      </div>
    </section>
  )
}