import { motion } from 'framer-motion'
import { containerReveal, itemReveal, revealViewport } from '../utils/motionVariants'

const steps = ['Discuss', 'Design', 'Develop', 'Deliver']

export default function Process() {
  return (
    <motion.section
      id="process"
      className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-14"
      variants={containerReveal(0.2)}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      <motion.div variants={itemReveal} className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.28em] text-white/45 transition duration-300 hover:-translate-y-0.5 hover:text-white/60">Process</p>
        <h2 className="mt-3 font-title text-3xl text-white transition duration-300 hover:-translate-y-0.5 hover:drop-shadow-[0_0_16px_rgba(255,255,255,0.1)] md:text-4xl">A clear workflow that keeps every launch moving forward.</h2>
      </motion.div>

      <motion.div variants={containerReveal(0.18)} className="relative mt-8 grid gap-4 md:grid-cols-4">
        <div className="pointer-events-none absolute left-6 right-6 top-10 hidden h-px bg-gradient-to-r from-transparent via-white/18 to-transparent md:block" />
        {steps.map((step, index) => (
          <motion.article
            key={step}
            variants={itemReveal}
            className="group relative rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-white/25 hover:bg-white/[0.06] hover:shadow-[0_24px_60px_-32px_rgba(255,255,255,0.16)]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-white/7 text-sm font-semibold text-white/84 transition duration-300 group-hover:-translate-y-0.5 group-hover:border-white/25 group-hover:bg-white/12 group-hover:shadow-[0_0_18px_rgba(255,255,255,0.12)]">
              0{index + 1}
            </div>
            <h3 className="mt-4 font-title text-xl text-white transition duration-300 group-hover:translate-x-0.5">{step}</h3>
            <p className="mt-2 text-sm leading-6 text-white/58 transition duration-300 group-hover:text-white/72">
              {index === 0 && 'Define goals, user needs, and project scope.'}
              {index === 1 && 'Shape the visual system and user journey.'}
              {index === 2 && 'Build the frontend, backend, and interactions.'}
              {index === 3 && 'Finalize, test, and prepare for launch.'}
            </p>
          </motion.article>
        ))}
      </motion.div>
    </motion.section>
  )
}
