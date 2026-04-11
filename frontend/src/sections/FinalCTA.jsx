import { motion, useReducedMotion } from 'framer-motion'
import Button from '../components/Button'

export default function FinalCTA() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-16">
      <div className="relative overflow-hidden rounded-[2.25rem] p-px">
        {reduceMotion ? (
          <div className="pointer-events-none absolute inset-0 rounded-[2.25rem] bg-white/12" />
        ) : (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[125%] rounded-full opacity-80"
            style={{
              background:
                'conic-gradient(from 0deg, rgba(255,255,255,0) 0deg, rgba(255,255,255,0) 250deg, rgba(255,255,255,0.88) 302deg, rgba(255,255,255,0) 340deg, rgba(255,255,255,0) 360deg)',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 7.5, ease: 'linear', repeat: Infinity }}
          />
        )}

        <div className="relative rounded-[calc(2.25rem-1px)] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-8 text-center backdrop-blur-xl md:p-12">
          <p className="text-xs uppercase tracking-[0.28em] text-white/45">Ready to Start</p>
          <h2 className="mt-3 font-title text-4xl text-white md:text-6xl">Let’s build something great</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="#contact" variant="primary">Contact</Button>
            <Button href="#contact" variant="secondary">Get Quote</Button>
          </div>
        </div>
      </div>
    </section>
  )
}