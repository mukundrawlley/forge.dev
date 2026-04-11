import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

const points = [
  'Defined scope and priorities before kickoff.',
  'Clear milestone plan with transparent timelines.',
  'Dedicated communication and review checkpoints.',
  'Clean handoff with documentation and next-step guidance.',
]

export default function Transparency() {
  const reduceMotion = useReducedMotion()
  const glowX = useMotionValue(220)
  const glowY = useMotionValue(110)
  const glowXSpring = useSpring(glowX, { stiffness: 230, damping: 30, mass: 0.4 })
  const glowYSpring = useSpring(glowY, { stiffness: 230, damping: 30, mass: 0.4 })

  const handlePointerMove = (event) => {
    if (reduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    glowX.set(event.clientX - rect.left - 72)
    glowY.set(event.clientY - rect.top - 72)
  }

  return (
    <section id="transparency" className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-14">
      <motion.div
        onPointerMove={handlePointerMove}
        whileHover={reduceMotion ? undefined : { y: -3 }}
        transition={{ type: 'spring', stiffness: 230, damping: 22 }}
        className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl md:p-8"
      >
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute h-36 w-36 rounded-full bg-white/18 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
            style={{ x: glowXSpring, y: glowYSpring }}
          />
        )}

        <p className="relative z-10 text-xs uppercase tracking-[0.28em] text-white/45 transition-colors duration-300 group-hover:text-white/62">Transparency</p>
        <h2 className="relative z-10 mt-3 font-title text-3xl text-white transition duration-300 group-hover:-translate-y-0.5 group-hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.12)] md:text-4xl">A clear scope from day one.</h2>

        <ul className="relative z-10 mt-6 grid gap-3 md:grid-cols-2">
          {points.map((point, index) => (
            <motion.li
              key={point}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.42, ease: 'easeOut', delay: index * 0.06 }}
              whileHover={reduceMotion ? undefined : { x: 4 }}
              className="group/item flex items-start gap-3 text-sm leading-6 text-white/66 transition-colors duration-200 hover:text-white/90"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/70 transition duration-200 group-hover/item:scale-125 group-hover/item:bg-white" />
              {point}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}