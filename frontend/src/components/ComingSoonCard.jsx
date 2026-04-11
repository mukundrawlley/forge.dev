import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function ComingSoonCard() {
  const cardRef = useRef(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 25, stiffness: 150 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), springConfig)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      className="relative h-[20rem] w-full cursor-pointer"
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -4 }}
    >
      <motion.div
        className="absolute inset-0 rounded-3xl opacity-0 blur-3xl"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.15), transparent 70%)',
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      />

      <motion.div
        className="relative h-full w-full overflow-hidden rounded-3xl"
        style={{
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.05), 0 0 40px rgba(0,0,0,0.3)',
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{
          borderColor: 'rgba(255, 255, 255, 0.15)',
          boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1), 0 0 60px rgba(0,0,0,0.4)',
        }}
        transition={{ duration: 0.4 }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
          }}
        />

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 50% 30%, transparent 0%, rgba(0,0,0,0.4) 100%)',
          }}
        />

        <div className="relative flex h-full w-full flex-col items-center justify-center gap-8 p-8">
          <div className="relative flex h-40 w-40 items-center justify-center">
            <motion.div
              className="absolute h-32 w-32 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)',
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />

            <motion.div
              className="absolute h-36 w-36 rounded-full"
              style={{ border: '1px solid rgba(255,255,255,0.1)' }}
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.3, 0.6, 0.3],
                rotate: 360,
              }}
              transition={{
                scale: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
                opacity: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
              }}
            />

            <motion.div
              className="absolute h-28 w-28 rounded-full"
              style={{ border: '1px solid rgba(255,255,255,0.15)' }}
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.4, 0.7, 0.4],
                rotate: -360,
              }}
              transition={{
                scale: { duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 },
                opacity: { duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 },
                rotate: { duration: 15, repeat: Infinity, ease: 'linear' },
              }}
            />

            <motion.div
              className="absolute h-20 w-20 rounded-full"
              style={{ border: '1px solid rgba(255,255,255,0.2)' }}
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.5, 0.9, 0.5],
                rotate: 360,
              }}
              transition={{
                scale: { duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
                opacity: { duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
                rotate: { duration: 12, repeat: Infinity, ease: 'linear' },
              }}
            />

            <motion.div
              className="absolute h-10 w-10 rounded-full"
              style={{
                background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.25), rgba(255,255,255,0.05) 60%, transparent)',
                boxShadow: '0 0 30px rgba(255,255,255,0.1), inset 0 0 20px rgba(255,255,255,0.05)',
              }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />

            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-1 w-1 rounded-full bg-white/20"
                style={{
                  left: `${50 + Math.cos((i * Math.PI) / 3) * 50}%`,
                  top: `${50 + Math.sin((i * Math.PI) / 3) * 50}%`,
                }}
                animate={{ opacity: [0.2, 0.6, 0.2], scale: [0.8, 1.2, 0.8] }}
                transition={{
                  duration: 2 + i * 0.3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>

          <div className="text-center">
            <motion.h2
              className="text-lg font-light uppercase tracking-[0.3em] text-white/90"
              style={{ textShadow: '0 0 30px rgba(255,255,255,0.1)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <motion.span
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                Coming Soon
              </motion.span>
            </motion.h2>

            <motion.p
              className="mt-4 text-sm font-light tracking-wider text-white/55"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Next project in progress
            </motion.p>
          </div>

          <motion.div
            className="absolute bottom-5 left-1/2 h-px w-12 -translate-x-1/2"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
            }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          />
        </div>

        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0"
          style={{
            background: 'radial-gradient(circle at 50% 40%, rgba(255,255,255,0.03) 0%, transparent 50%)',
          }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </motion.div>
  )
}
