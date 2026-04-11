import { useEffect, useRef, useState } from 'react'
import './CustomCursor.css'

const INTERACTIVE_SELECTOR = [
  'a',
  'button',
  '[role="button"]',
  '[data-cursor="interactive"]',
].join(',')

const TEXT_SELECTOR = [
  'input',
  'textarea',
  'select',
  '[contenteditable="true"]',
].join(',')

const LIGHT_SURFACE_SELECTOR = '[data-cursor-surface="light"]'

const parseRgba = (colorValue) => {
  const match = colorValue.match(/rgba?\(([^)]+)\)/i)
  if (!match) return null

  const parts = match[1].split(',').map((part) => Number.parseFloat(part.trim()))
  if (parts.length < 3) return null

  return {
    r: parts[0],
    g: parts[1],
    b: parts[2],
    a: Number.isFinite(parts[3]) ? parts[3] : 1,
  }
}

const isLightSurfaceAtPoint = (x, y) => {
  const stack = document.elementsFromPoint(x, y)

  for (const element of stack) {
    const bgColor = window.getComputedStyle(element).backgroundColor
    const parsed = parseRgba(bgColor)
    if (!parsed || parsed.a <= 0.02) continue

    const luminance = parsed.r * 0.299 + parsed.g * 0.587 + parsed.b * 0.114

    // Strongly visible light layers should immediately flip cursor to black.
    if (luminance >= 172 && parsed.a >= 0.06) {
      return true
    }

    // Near-opaque backgrounds are decisive either way.
    if (parsed.a >= 0.85) {
      return luminance >= 158
    }
  }

  const bodyColor = parseRgba(window.getComputedStyle(document.body).backgroundColor)
  if (!bodyColor) return false

  const bodyLuminance = bodyColor.r * 0.299 + bodyColor.g * 0.587 + bodyColor.b * 0.114
  return bodyLuminance >= 172
}

export default function CustomCursor() {
  const dotRef = useRef(null)
  const trailRef = useRef(null)
  const rafRef = useRef(0)
  const dotCurrentRef = useRef({ x: 0, y: 0 })
  const trailCurrentRef = useRef({ x: 0, y: 0 })
  const targetRef = useRef({ x: 0, y: 0 })

  const [enabled, setEnabled] = useState(false)
  const [interactive, setInteractive] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [hiddenForText, setHiddenForText] = useState(false)
  const [outsideWindow, setOutsideWindow] = useState(false)
  const [onLightSurface, setOnLightSurface] = useState(false)
  const [onPopupLightSurface, setOnPopupLightSurface] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncEnabled = () => {
      setEnabled(mediaQuery.matches && !reducedMotion.matches)
    }

    syncEnabled()
    mediaQuery.addEventListener('change', syncEnabled)
    reducedMotion.addEventListener('change', syncEnabled)

    return () => {
      mediaQuery.removeEventListener('change', syncEnabled)
      reducedMotion.removeEventListener('change', syncEnabled)
    }
  }, [])

  useEffect(() => {
    if (!enabled) {
      return undefined
    }

    const tick = () => {
      const tx = targetRef.current.x
      const ty = targetRef.current.y

      dotCurrentRef.current.x += (tx - dotCurrentRef.current.x) * 0.4
      dotCurrentRef.current.y += (ty - dotCurrentRef.current.y) * 0.4

      trailCurrentRef.current.x += (tx - trailCurrentRef.current.x) * 0.24
      trailCurrentRef.current.y += (ty - trailCurrentRef.current.y) * 0.24

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotCurrentRef.current.x}px, ${dotCurrentRef.current.y}px, 0) translate(-50%, -50%)`
      }

      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailCurrentRef.current.x}px, ${trailCurrentRef.current.y}px, 0) translate(-50%, -50%)`
      }

      rafRef.current = window.requestAnimationFrame(tick)
    }

    const updateTarget = (event) => {
      const rawX = event.clientX
      const rawY = event.clientY

      const interactiveTarget = event.target.closest(INTERACTIVE_SELECTOR)
      const textTarget = event.target.closest(TEXT_SELECTOR)
      const forcedLightSurface = event.target.closest(LIGHT_SURFACE_SELECTOR)
      const hoveredLightSurface = document.querySelector(`${LIGHT_SURFACE_SELECTOR}:hover`)

      setInteractive(Boolean(interactiveTarget))
      setHiddenForText(Boolean(textTarget))
      setOnPopupLightSurface(Boolean(hoveredLightSurface))
      setOnLightSurface(Boolean(forcedLightSurface) || Boolean(hoveredLightSurface) || isLightSurfaceAtPoint(rawX, rawY))

      const x = rawX
      const y = rawY

      targetRef.current.x = x
      targetRef.current.y = y

      if (!dotCurrentRef.current.x && !dotCurrentRef.current.y) {
        dotCurrentRef.current.x = x
        dotCurrentRef.current.y = y
        trailCurrentRef.current.x = x
        trailCurrentRef.current.y = y
      }
    }

    const handleDown = () => setPressed(true)
    const handleUp = () => setPressed(false)
    const syncPosition = (x, y) => {
      targetRef.current.x = x
      targetRef.current.y = y
      dotCurrentRef.current.x = x
      dotCurrentRef.current.y = y
      trailCurrentRef.current.x = x
      trailCurrentRef.current.y = y

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      }

      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      }
    }

    const handleWindowLeave = () => {
      setPressed(false)
      setOutsideWindow(true)
      setOnLightSurface(false)
      setOnPopupLightSurface(false)
    }

    const handleWindowEnter = (event) => {
      setOutsideWindow(false)

      // Snap to entry position to avoid flicker/jump when re-entering the window.
      if (Number.isFinite(event.clientX) && Number.isFinite(event.clientY)) {
        syncPosition(event.clientX, event.clientY)
      }
    }

    const handleWindowBlur = () => {
      setPressed(false)
      setOutsideWindow(true)
    }

    const handleWindowFocus = () => {
      if (!document.hidden) {
        setOutsideWindow(false)
      }
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setPressed(false)
        setOutsideWindow(true)
      } else {
        setOutsideWindow(false)
      }
    }

    window.addEventListener('mousemove', updateTarget, { passive: true })
    window.addEventListener('mousedown', handleDown)
    window.addEventListener('mouseup', handleUp)
    window.addEventListener('mouseleave', handleWindowLeave)
    window.addEventListener('mouseenter', handleWindowEnter)
    window.addEventListener('blur', handleWindowBlur)
    window.addEventListener('focus', handleWindowFocus)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    rafRef.current = window.requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', updateTarget)
      window.removeEventListener('mousedown', handleDown)
      window.removeEventListener('mouseup', handleUp)
      window.removeEventListener('mouseleave', handleWindowLeave)
      window.removeEventListener('mouseenter', handleWindowEnter)
      window.removeEventListener('blur', handleWindowBlur)
      window.removeEventListener('focus', handleWindowFocus)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.cancelAnimationFrame(rafRef.current)
    }
  }, [enabled])

  if (!enabled) {
    return null
  }

  const stateClass = [
    interactive ? 'is-interactive' : '',
    pressed ? 'is-pressed' : '',
    hiddenForText ? 'is-hidden-for-text' : '',
    outsideWindow ? 'is-outside-window' : '',
    onLightSurface ? 'is-on-light' : '',
    onPopupLightSurface ? 'is-on-popup-light' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={`custom-cursor-root ${stateClass}`} aria-hidden="true">
      <div ref={trailRef} className="custom-cursor-trail" />
      <div ref={dotRef} className="custom-cursor-dot" />
    </div>
  )
}
