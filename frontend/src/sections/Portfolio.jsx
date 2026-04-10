import { motion } from 'framer-motion'
import { containerReveal, itemReveal, revealViewport } from '../utils/motionVariants'

const projects = [
  {
    title: 'Monolith Studio',
    stack: 'React, Tailwind, Motion',
    accent: 'from-white/35 to-white/5',
  },
  {
    title: 'Northstar CRM',
    stack: 'React, FastAPI, PostgreSQL',
    accent: 'from-white/22 to-white/3',
  },
  {
    title: 'Signal Vault',
    stack: 'Next UI, Node, Python',
    accent: 'from-white/30 to-white/4',
  },
  {
    title: 'Atlas Commerce',
    stack: 'Shop flow, API, Analytics',
    accent: 'from-white/18 to-white/3',
  },
]

export default function Portfolio() {
  return (
    <motion.section
      id="portfolio"
      className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-14"
      variants={containerReveal(0.2)}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      <motion.div variants={itemReveal} className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.28em] text-white/45">Selected Work</p>
        <h2 className="mt-3 font-title text-3xl text-white md:text-4xl">Recent product directions and launch concepts.</h2>
      </motion.div>

      <motion.div variants={containerReveal(0.18)} className="mt-8 grid gap-4 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            variants={itemReveal}
            className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_24px_60px_-32px_rgba(255,255,255,0.14)]"
          >
            <div className={`relative h-52 overflow-hidden rounded-[1.35rem] bg-gradient-to-br ${project.accent} from-10% to-90%`}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.28),transparent_35%),radial-gradient(circle_at_75%_65%,rgba(255,255,255,0.12),transparent_28%)]" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/10 bg-black/20 px-4 py-3 text-xs tracking-[0.2em] text-white/70 backdrop-blur-md">
                <span>Preview {index + 1}</span>
                <span className="opacity-0 transition duration-300 group-hover:opacity-100">View Project</span>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100">
                <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs tracking-[0.22em] text-white/85 backdrop-blur-xl">
                  View Project
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-end justify-between gap-4">
              <div>
                <h3 className="font-title text-xl text-white">{project.title}</h3>
                <p className="mt-1 text-sm text-white/58">{project.stack}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </motion.section>
  )
}
