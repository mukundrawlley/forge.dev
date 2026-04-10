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
        <p className="text-xs uppercase tracking-[0.28em] text-white/45">Services</p>
        <h2 className="mt-3 font-title text-3xl text-white md:text-4xl">Built for teams that need clarity, speed, and polish.</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-white/58 md:text-base">
          We design and build premium digital experiences with a focus on usability,
          technical quality, and a trustworthy presentation that helps convert visitors.
        </p>
      </motion.div>

      <motion.div variants={containerReveal(0.18)} className="mt-8 grid gap-4 md:grid-cols-3">
        {services.map((service) => (
          <motion.article
            key={service.title}
            variants={itemReveal}
            className="group rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] hover:shadow-[0_18px_50px_-28px_rgba(255,255,255,0.18)]"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/8 text-xs font-semibold tracking-[0.24em] text-white/75">
                {service.icon}
              </div>
              <span className="text-xs uppercase tracking-[0.22em] text-white/35">0{String(services.indexOf(service) + 1)}</span>
            </div>
            <h3 className="mt-5 font-title text-xl text-white">{service.title}</h3>
            <div className="mt-3 text-sm leading-6 text-white/62">{service.text}</div>
          </motion.article>
        ))}
      </motion.div>
    </motion.section>
  )
}
