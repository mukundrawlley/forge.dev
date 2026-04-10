const stack = ['React', 'Node', 'Python', 'FastAPI', 'PostgreSQL', 'Tailwind', 'Framer Motion', 'Spline']

export default function TechStack() {
  return (
    <section id="tech" className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-14">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.28em] text-white/45">Tech Stack</p>
        <h2 className="mt-3 font-title text-3xl text-white md:text-4xl">Built on modern, dependable technologies.</h2>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {stack.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-white/72 backdrop-blur-xl"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  )
}