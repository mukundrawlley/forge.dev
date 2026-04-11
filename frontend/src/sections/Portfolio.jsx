import { motion } from 'framer-motion'
import ComingSoonCard from '../components/ComingSoonCard'
import ProjectShowcaseCard from '../components/ProjectShowcaseCard'
import { containerReveal, itemReveal, revealViewport } from '../utils/motionVariants'

const projects = [
  {
    title: 'ADb',
    stack: 'React, Flask, gsap',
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
        <p className="text-xs uppercase tracking-[0.28em] text-white/45 transition duration-300 hover:-translate-y-0.5 hover:text-white/60">Selected Work</p>
        <h2 className="mt-3 font-title text-3xl text-white transition duration-300 hover:-translate-y-0.5 hover:drop-shadow-[0_0_16px_rgba(255,255,255,0.1)] md:text-4xl">Recent product directions and launch concepts.</h2>
      </motion.div>

      <motion.div variants={containerReveal(0.18)} className="mt-8 grid gap-4 md:grid-cols-2">
        <motion.div variants={itemReveal} className="min-w-0">
          <ProjectShowcaseCard
            title={projects[0].title}
            stack={projects[0].stack.split(',').map((item) => item.trim())}
            className="max-w-none"
          />
        </motion.div>

        <motion.div variants={itemReveal} className="min-w-0">
          <ComingSoonCard />
        </motion.div>
      </motion.div>
    </motion.section>
  )
}
