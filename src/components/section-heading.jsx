export function SectionHeading({ label, title, description }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm uppercase tracking-[0.34em] text-slate-500">{label}</p>
      <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">{title}</h2>
      <p className="mt-6 text-lg leading-8 text-slate-300">{description}</p>
    </div>
  )
}
