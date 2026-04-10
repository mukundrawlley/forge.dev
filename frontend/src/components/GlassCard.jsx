export default function GlassCard({ title, children }) {
  return (
    <article className="rounded-2xl border border-white/70 bg-white/45 p-4 shadow-[0_14px_42px_-22px_rgba(88,67,37,0.55)] backdrop-blur-xl">
      {title ? <h3 className="font-title text-lg text-black/90">{title}</h3> : null}
      <div className="mt-1 text-sm text-black/70">{children}</div>
    </article>
  )
}
