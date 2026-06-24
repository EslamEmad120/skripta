import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProjectBySlug } from '@/data/agency'
import dynamic from 'next/dynamic'

const ProjectGallery = dynamic(
  () => import('@/components/project-gallery').then((mod) => mod.ProjectGallery)
)

export default function ProjectDetailPage({ params }) {
  const project = getProjectBySlug(params.slug)

  if (!project) {
    notFound()
  }

  return (
    <section className="relative overflow-hidden px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 grid gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xl lg:grid-cols-[1.2fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.34em] text-slate-500">
              {project.category}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {project.title}
            </h1>
            {project.description && (
              <p className="mt-6 text-lg leading-8 text-slate-300">
                {project.description}
              </p>
            )}
          </div>

          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Back to Portfolio
          </Link>
        </div>

        <ProjectGallery images={project.images || []} />
      </div>
    </section>
  )
}
