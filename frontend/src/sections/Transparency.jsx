const points = [
  'Defined scope and priorities before kickoff.',
  'Clear milestone plan with transparent timelines.',
  'Dedicated communication and review checkpoints.',
  'Clean handoff with documentation and next-step guidance.',
]

export default function Transparency() {
  return (
    <section id="transparency" className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-14">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl md:p-8">
        <p className="text-xs uppercase tracking-[0.28em] text-white/45">Transparency</p>
        <h2 className="mt-3 font-title text-3xl text-white md:text-4xl">A clear scope from day one.</h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-sm leading-6 text-white/66">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/70" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}