import { projectList } from '@/data/agency'
import { ProjectCard } from '@/components/project-card'
import { Reveal } from '@/components/animated-reveal'

export function HomeProjects() {
  return (
    <section className="border-t border-white/10 px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-12 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.34em] text-slate-500">Featured work</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Selected projects that showcase premium craft.</h2>
          </div>
        </Reveal>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {projectList.slice(0, 3).map((project, index) => (
            <Reveal key={project.title} delay={0.05 * index}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
