export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface">
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 shadow-soft">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-transparent border-t-white"></div>
      </div>
    </div>
  )
}
