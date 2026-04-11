import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

function useLazyVideoSource(containerRef) {
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const node = containerRef.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '180px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [containerRef])

  return shouldLoad
}

function usePointerParallax() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springConfig = { damping: 25, stiffness: 150 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig)

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5

    mouseX.set(x)
    mouseY.set(y)
  }

  const reset = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return { rotateX, rotateY, handlePointerMove, reset }
}

function PreviewVideo({ src, videoRef, shouldPlay, shouldLoad }) {
  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    const handleLoadedMetadata = async () => {
      try {
        video.currentTime = 3.33
        await video.pause()
      } catch {
        // Ignore browsers that disallow setting currentTime until ready.
      }
    }

    video.addEventListener('loadedmetadata', handleLoadedMetadata)

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata)
    }
  }, [videoRef])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    const play = async () => {
      if (shouldPlay) {
        try {
          video.playbackRate = 1
          await video.play()
        } catch {
          // Muted playback should usually succeed; ignore if blocked.
        }
      } else {
        video.pause()
      }
    }

    void play()
  }, [shouldPlay, videoRef])

  return (
    <video
      ref={videoRef}
      className="h-full w-full object-cover object-center"
      muted
      loop
      playsInline
      preload={shouldLoad ? 'auto' : 'metadata'}
      src={shouldLoad ? src : undefined}
    />
  )
}

export default function ProjectShowcaseCard({
  title = 'KuroStream',
  stack = ['React', 'Tailwind', 'Node'],
  videoSrc = '/demo%20web%201.mov',
  className = '',
}) {
  const reduceMotion = useReducedMotion()
  const containerRef = useRef(null)
  const videoRef = useRef(null)

  const shouldLoad = useLazyVideoSource(containerRef)

  const { rotateX, rotateY, handlePointerMove, reset } = usePointerParallax()
  const [isHovered, setIsHovered] = useState(false)
  const [canHover, setCanHover] = useState(true)
  const stackText = Array.isArray(stack) ? stack.join(', ') : stack

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const syncCanHover = () => setCanHover(mediaQuery.matches)

    syncCanHover()
    mediaQuery.addEventListener('change', syncCanHover)
    return () => mediaQuery.removeEventListener('change', syncCanHover)
  }, [])

  const shouldPlayPreview = shouldLoad && (!canHover || isHovered)

  return (
    <motion.article
      ref={containerRef}
      onPointerMove={reduceMotion ? undefined : handlePointerMove}
      onPointerLeave={reduceMotion ? undefined : reset}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`group relative h-[20rem] w-full max-w-xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl ${className}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: 'easeInOut' }}
      whileHover={{ y: -7, scale: 1.015 }}
      style={{ perspective: 1000, rotateX, rotateY, transformStyle: 'preserve-3d' }}
    >
      <motion.div
        className={`overflow-hidden ${
          isHovered
            ? 'absolute inset-0 z-20 rounded-[1rem]'
            : 'relative h-52 rounded-[1.35rem]'
        }`}
        layout
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      >
        <motion.div
          className="absolute inset-0"
          animate={{ scale: isHovered && !reduceMotion ? 1.03 : 1 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <PreviewVideo
            src={videoSrc}
            videoRef={videoRef}
            shouldPlay={shouldPlayPreview}
            shouldLoad={shouldLoad}
          />
        </motion.div>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.1),transparent_28%),radial-gradient(circle_at_75%_70%,rgba(255,255,255,0.06),transparent_22%)] opacity-70 mix-blend-screen transition duration-500 group-hover:opacity-40" />

        <motion.div
          className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
          animate={{ opacity: isHovered ? 0.08 : 0.4 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
        />

        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/28 to-transparent"
          animate={{ opacity: isHovered ? 0.68 : 1 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
        />

        <motion.div
          className="absolute inset-0 border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
          animate={{
            borderRadius: isHovered ? '1rem' : '1.35rem',
            borderColor: isHovered ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.1)',
          }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
        />

        {!isHovered ? (
          <motion.div
            className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/10 bg-black/20 px-4 py-3 text-xs tracking-[0.2em] text-white/70 backdrop-blur-md"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
          >
            <span>Preview</span>
            <span className="opacity-0 transition duration-300 group-hover:opacity-100 group-hover:translate-x-1">View Project</span>
          </motion.div>
        ) : null}

        {!shouldLoad ? (
          <div className="absolute inset-0 grid place-items-center bg-black">
            <div className="h-12 w-12 animate-pulse rounded-full border border-white/20 bg-white/5 backdrop-blur-md" />
          </div>
        ) : null}

        <motion.div
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
          animate={{
            borderRadius: isHovered ? '1rem' : '1.35rem',
            boxShadow: isHovered
              ? 'inset 0 0 0 1px rgba(255,255,255,0.2), 0 0 36px rgba(255,255,255,0.08)'
              : 'inset 0 0 0 1px rgba(255,255,255,0.1)',
          }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
        />
      </motion.div>

      <motion.div
        className="relative z-10 mt-4 px-1"
        animate={{ opacity: isHovered ? 0 : 1, y: isHovered ? 8 : 0 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
      >
        <h3 className="text-lg font-light uppercase tracking-[0.3em] text-white/90">{title}</h3>
        <p className="mt-1 text-sm text-white/58">{stackText}</p>
      </motion.div>
    </motion.article>
  )
}
