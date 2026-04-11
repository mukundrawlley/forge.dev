import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Button from '../components/Button'
import { containerReveal, itemReveal, revealViewport } from '../utils/motionVariants'

export default function Hero() {
  const sectionRef = useRef(null)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const x = useSpring(useTransform(rotateY, [-18, 18], [-10, 10]), {
    stiffness: 120,
    damping: 18,
  })
  const y = useSpring(useTransform(rotateX, [-18, 18], [10, -10]), {
    stiffness: 120,
    damping: 18,
  })
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const visualParallaxY = useTransform(scrollYProgress, [0, 1], [24, -24])

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height

    rotateY.set((px - 0.5) * 26)
    rotateX.set((0.5 - py) * 26)
  }

  const handleMouseLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <section ref={sectionRef} className="relative isolate min-h-screen overflow-hidden border-b border-white/10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_45%,rgba(220,230,255,0.18),transparent_36%),linear-gradient(145deg,#030304_0%,#0e0f12_55%,#191a1f_100%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-20 [background:repeating-linear-gradient(0deg,rgba(255,255,255,0.03)_0px,rgba(255,255,255,0.03)_1px,transparent_1px,transparent_3px)]" />

      <motion.div
        className="relative mx-auto grid min-h-[88svh] w-full max-w-6xl gap-8 px-5 py-10 sm:gap-10 sm:py-12 md:min-h-screen md:grid-cols-2 md:items-center md:gap-14 md:px-8 md:py-20"
        variants={containerReveal(0.2)}
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
      >
      <motion.div variants={itemReveal}>
        <p className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs tracking-[0.22em] text-white/65 backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10 hover:text-white/80">
          FULLSTACK DEVELOPMENT AGENCY
        </p>
        <h1 className="mt-5 max-w-xl font-title text-4xl leading-[0.94] tracking-[-0.02em] text-white transition duration-300 hover:-translate-y-0.5 hover:drop-shadow-[0_0_18px_rgba(255,255,255,0.12)] sm:text-5xl md:text-7xl">
          Build Premium
          <br />
          Digital Products.
        </h1>
        <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/62 transition duration-300 hover:text-white/75 sm:mt-6 sm:text-base md:text-lg">
          We design and engineer high-performance web platforms with modern
          frontend systems and reliable Python backends for teams that need to
          move fast and look exceptional.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="#contact" variant="primary">Get a Quote</Button>
          <Button href="#portfolio" variant="secondary">View Work</Button>
        </div>
      </motion.div>

      <motion.div
        variants={itemReveal}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: 1200, y: visualParallaxY }}
        className="relative min-h-[320px] sm:min-h-[380px] md:min-h-[440px]"
      >
        <div className="pointer-events-none absolute inset-0 m-auto h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(206,219,255,0.23)_0%,rgba(132,144,172,0.05)_48%,transparent_72%)] blur-2xl sm:h-56 sm:w-56 md:h-64 md:w-64" />

        <motion.div
          style={{ rotateX, rotateY }}
          className="relative mx-auto mt-2 flex h-[320px] w-full max-w-[460px] items-center justify-center rounded-[2rem] border border-white/12 bg-white/[0.045] shadow-[0_25px_60px_-35px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:mt-3 sm:h-[380px] md:mt-4 md:h-[420px]"
        >
          <motion.div
            style={{ x, y }}
            animate={{ rotateZ: [0, 6, 0, -6, 0], y: [0, -6, 0, 6, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="relative h-48 w-48 sm:h-56 sm:w-56 md:h-64 md:w-64"
          >
            <div className="absolute inset-0 rounded-full border border-white/35 bg-[radial-gradient(circle_at_30%_28%,rgba(255,255,255,0.42),rgba(205,215,238,0.18)_30%,rgba(130,142,167,0.08)_60%,rgba(80,87,102,0.03)_100%)] shadow-[inset_0_1px_20px_rgba(255,255,255,0.28),0_24px_50px_-30px_rgba(164,178,214,0.72)]" />
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-[-12%] rounded-full border border-white/12"
            />
            <motion.div
              animate={{ rotate: [360, 0] }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-[12%] rounded-full border border-white/14"
            />
          </motion.div>
        </motion.div>
      </motion.div>
      </motion.div>
    </section>
  )
}
