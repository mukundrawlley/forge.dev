import Button from '../components/Button'
import { motion } from 'framer-motion'
import { containerReveal, itemReveal, revealViewport } from '../utils/motionVariants'

const plans = [
  {
    name: 'Basic',
    timeline: '2 weeks',
    price: 'Launch-ready landing page',
    features: ['Hero + sections', 'Responsive build', 'Contact form'],
  },
  {
    name: 'Standard',
    timeline: '4 weeks',
    price: 'Most chosen for agency sites',
    features: ['Multi-section site', 'Motion polish', 'Backend integration'],
    highlighted: true,
  },
  {
    name: 'Premium',
    timeline: '6+ weeks',
    price: 'Custom product experience',
    features: ['Advanced UI system', 'Fullstack build', 'Post-launch support'],
  },
]

export default function Pricing() {
  return (
    <motion.section
      id="pricing"
      className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-14"
      variants={containerReveal(0.2)}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      <motion.div variants={itemReveal} className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.28em] text-white/45">Pricing</p>
        <h2 className="mt-3 font-title text-3xl text-white md:text-4xl">Clear packages for a streamlined start.</h2>
      </motion.div>

      <motion.div variants={containerReveal(0.18)} className="mt-8 grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <motion.article
            key={plan.name}
            variants={itemReveal}
            className={`rounded-[1.75rem] border p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 ${plan.highlighted ? 'border-white/25 bg-white/10 shadow-[0_25px_60px_-32px_rgba(255,255,255,0.16)]' : 'border-white/10 bg-white/[0.04]'}`}
          >
            <p className="text-xs uppercase tracking-[0.24em] text-white/45">{plan.name}</p>
            <h3 className="mt-4 font-title text-2xl text-white">{plan.price}</h3>
            <p className="mt-2 text-sm text-white/58">{plan.timeline}</p>

            <ul className="mt-5 space-y-3 text-sm text-white/68">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
                  {feature}
                </li>
              ))}
            </ul>

            <Button
              href="#contact"
              variant={plan.highlighted ? 'primary' : 'secondary'}
              className="mt-6 w-full"
            >
              {plan.highlighted ? 'Choose Standard' : 'Select Plan'}
            </Button>
          </motion.article>
        ))}
      </motion.div>
    </motion.section>
  )
}
