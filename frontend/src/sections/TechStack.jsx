import { useRef } from 'react'
import { useAnimationFrame } from 'framer-motion'

const techItems = [
  { name: 'React', glyph: 'atom', url: 'https://react.dev/' },
  { name: 'Node', glyph: 'node', url: 'https://nodejs.org/' },
  { name: 'Python', glyph: 'python', url: 'https://www.python.org/' },
  { name: 'FastAPI', glyph: 'fastapi', url: 'https://fastapi.tiangolo.com/' },
  { name: 'PostgreSQL', glyph: 'postgres', url: 'https://www.postgresql.org/' },
  { name: 'Tailwind', glyph: 'tailwind', url: 'https://tailwindcss.com/' },
  { name: 'Framer', glyph: 'framer', url: 'https://www.framer.com/motion/' },
  { name: 'Spline', glyph: 'spline', url: 'https://spline.design/' },
]

const ORB_HEIGHT = 74
const ORB_WIDTH = 88
const STEP = 112
const REPEAT_FACTOR = 3
const SPEED = 56
const WAVE_AMPLITUDE = 14
const WAVE_SPEED = 1.55

function TechIcon({ glyph }) {
  const shared = 'h-7 w-7 text-white/88'

  switch (glyph) {
    case 'atom':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared}>
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="currentColor" strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="currentColor" strokeWidth="1.4" transform="rotate(120 12 12)" />
        </svg>
      )
    case 'node':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared}>
          <path d="M12 2.8 19.2 7v10L12 21.2 4.8 17V7Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8.5 15.8V8.2l7 7.6V8.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared}>
          <path d="M7 4.8h6c2 0 3 1.1 3 3v2.1H9.2c-1.7 0-2.7 1-2.7 2.7v1.5H5.6c-1.6 0-2.6-1-2.6-2.6V8.3C3 6.1 4.4 4.8 7 4.8Z" fill="currentColor" opacity="0.9" />
          <path d="M17 19.2h-6c-2 0-3-1.1-3-3v-2.1h6.8c1.7 0 2.7-1 2.7-2.7V9.9h0.9c1.6 0 2.6 1 2.6 2.6v3.2c0 2.2-1.4 3.5-4 3.5Z" fill="currentColor" opacity="0.68" />
        </svg>
      )
    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared}>
          <path d="M12 3.5 4.5 8v8L12 20.5 19.5 16V8Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M8 15.2 14.6 8.8h-3.2l3.8-3.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'postgres':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared}>
          <ellipse cx="12" cy="6.8" rx="5.2" ry="2.8" stroke="currentColor" strokeWidth="1.4" />
          <path d="M6.8 6.8V14c0 1.5 2.3 2.8 5.2 2.8s5.2-1.3 5.2-2.8V6.8" stroke="currentColor" strokeWidth="1.4" />
          <path d="M12 16.8V20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared}>
          <path d="M5 9.5c1.3-2 2.7-2.8 4.1-2.4 0.9 0.2 1.5 0.8 2.2 1.6 1.1 1.2 2.3 2.6 4.7 2.6 1.4 0 2.7-0.7 4-2.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M3.2 14.7c1.3-2 2.7-2.8 4.1-2.4 0.9 0.2 1.5 0.8 2.2 1.6 1.1 1.2 2.3 2.6 4.7 2.6 1.4 0 2.7-0.7 4-2.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
        </svg>
      )
    case 'framer':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared}>
          <path d="M6 4h12l-6 6h6l-8 8h-4l6-6H6Z" fill="currentColor" />
        </svg>
      )
    case 'spline':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared}>
          <circle cx="8" cy="8" r="2.6" fill="currentColor" />
          <circle cx="16" cy="8" r="2.6" fill="currentColor" opacity="0.8" />
          <circle cx="12" cy="15.8" r="2.8" fill="currentColor" opacity="0.64" />
          <path d="M9.8 9.5 11 13M14.2 9.5 13 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )
    default:
      return null
  }
}

function TechOrb({ item, index, refs, hoverTargetsRef }) {
  return (
    <a
      ref={(node) => {
        refs.current[index] = node
      }}
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      title={item.name}
      aria-label={`${item.name} official website`}
      onPointerEnter={() => {
        hoverTargetsRef.current[index] = 1
      }}
      onPointerLeave={() => {
        hoverTargetsRef.current[index] = 0
      }}
      className="pointer-events-auto absolute left-0 top-1/2 flex select-none items-center justify-center rounded-full border border-transparent bg-white/[0.06] text-white/88 backdrop-blur-xl"
      style={{
        width: `${ORB_WIDTH}px`,
        height: `${ORB_HEIGHT}px`,
        marginTop: `${-ORB_HEIGHT / 2}px`,
      }}
    >
      <TechIcon glyph={item.glyph} />
    </a>
  )
}

export default function TechStack() {
  const orbRefs = useRef([])
  const hoverTargetsRef = useRef([])
  const hoverProgressRef = useRef([])

  useAnimationFrame((timeMs) => {
    const time = timeMs / 1000
    const itemCount = techItems.length
    const renderedCount = itemCount * REPEAT_FACTOR
    const trackWidth = itemCount * STEP
    const worldWidth = renderedCount * STEP

    for (let i = 0; i < renderedCount; i += 1) {
      const node = orbRefs.current[i]
      if (!node) continue

      const baseX = i * STEP
      const loopX = ((baseX + time * SPEED) % worldWidth) - trackWidth
      const waveY = Math.sin(time * WAVE_SPEED + i * 0.56) * WAVE_AMPLITUDE
      const depth = (Math.sin(time * 0.9 + i * 0.44) + 1) / 2
      const hoverTarget = hoverTargetsRef.current[i] || 0
      const hoverNow = hoverProgressRef.current[i] || 0
      const hover = hoverNow + (hoverTarget - hoverNow) * 0.15

      hoverProgressRef.current[i] = hover

      const scale = 0.985 + depth * 0.055 + hover * 0.12
      const opacity = Math.min(1, 0.62 + depth * 0.34 + hover * 0.12)
      const glow = 0.08 + depth * 0.22 + hover * 0.45
      const iconGlow = 0.14 + depth * 0.12 + hover * 0.55

      node.style.transform = `translate3d(${loopX}px, ${waveY}px, 0) scale(${scale})`
      node.style.opacity = `${opacity}`
      node.style.boxShadow = `0 0 ${12 + depth * 20}px rgba(255, 255, 255, ${glow})`
      node.style.color = `rgba(255,255,255,${0.86 + hover * 0.12})`

      const icon = node.firstElementChild
      if (icon) {
        icon.style.filter = `drop-shadow(0 0 ${4 + hover * 10}px rgba(255,255,255,${iconGlow}))`
      }
    }
  })

  const renderedItems = Array.from({ length: techItems.length * REPEAT_FACTOR }, (_, index) => techItems[index % techItems.length])

  return (
    <section id="tech" className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-14">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.28em] text-white/45">Tech Stack</p>
        <h2 className="mt-3 font-title text-3xl text-white md:text-4xl">Built on modern, dependable technologies.</h2>
      </div>

      <div className="relative left-1/2 mt-8 h-32 w-screen -translate-x-1/2 overflow-hidden sm:h-36 md:h-40">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[#0b0b0c] to-transparent sm:w-20 md:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#0b0b0c] to-transparent sm:w-20 md:w-24" />

        <div className="absolute inset-0">
          {renderedItems.map((item, index) => (
            <TechOrb key={`${item.name}-${index}`} item={item} index={index} refs={orbRefs} hoverTargetsRef={hoverTargetsRef} />
          ))}
        </div>
      </div>
    </section>
  )
}