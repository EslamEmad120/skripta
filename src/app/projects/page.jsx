import { SectionHeading } from '@/components/section-heading'
import { projectList } from '@/data/agency'
import { ProjectCard } from '@/components/project-card'

export default function ProjectsPage() {
  return (
    <section className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Projects"
          title="Explore our work in one place."
          description="A curated collection of project case studies, with direct access to detailed pages for each experience."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projectList.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
