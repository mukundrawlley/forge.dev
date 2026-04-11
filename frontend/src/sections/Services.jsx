import { motion } from 'framer-motion'
import { containerReveal, itemReveal, revealViewport } from '../utils/motionVariants'

const services = [
  {
    icon: 'UI',
    title: 'Frontend Development',
    text: 'Responsive React interfaces with premium motion, polish, and conversion-focused layouts.',
  },
  {
    icon: 'API',
    title: 'Backend Development',
    text: 'Reliable FastAPI systems, secure endpoints, and clean architecture for future growth.',
  },
  {
    icon: 'FX',
    title: 'Fullstack Solutions',
    text: 'End-to-end product builds from concept and design through launch-ready implementation.',
  },
]

export default function Services() {
  return (
    <motion.section
      id="services"
      className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-14"
      variants={containerReveal(0.2)}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      <motion.div variants={itemReveal} className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.28em] text-white/45 transition duration-300 hover:-translate-y-0.5 hover:text-white/60">Services</p>
        <h2 className="mt-3 font-title text-3xl text-white transition duration-300 hover:-translate-y-0.5 hover:drop-shadow-[0_0_16px_rgba(255,255,255,0.1)] md:text-4xl">Built for teams that need clarity, speed, and polish.</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-white/58 transition duration-300 hover:text-white/72 md:text-base">
          We design and build premium digital experiences with a focus on usability,
          technical quality, and a trustworthy presentation that helps convert visitors.
        </p>
      </motion.div>

      <motion.div variants={containerReveal(0.18)} className="mt-8 grid gap-4 md:grid-cols-3">
        {services.map((service) => (
          <motion.article
            key={service.title}
            variants={itemReveal}
            className="group rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-white/25 hover:bg-white/[0.07] hover:shadow-[0_24px_60px_-32px_rgba(255,255,255,0.2)]"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/8 text-xs font-semibold tracking-[0.24em] text-white/75 transition duration-300 group-hover:-translate-y-0.5 group-hover:border-white/25 group-hover:bg-white/12 group-hover:shadow-[0_0_18px_rgba(255,255,255,0.12)]">
                {service.icon}
              </div>
              <span className="text-xs uppercase tracking-[0.22em] text-white/35">0{String(services.indexOf(service) + 1)}</span>
            </div>
            <h3 className="mt-5 font-title text-xl text-white transition duration-300 group-hover:translate-x-0.5 group-hover:text-white/95">{service.title}</h3>
            <div className="mt-3 text-sm leading-6 text-white/62 transition duration-300 group-hover:text-white/72">{service.text}</div>
          </motion.article>
        ))}
      </motion.div>
    </motion.section>
  )
}
