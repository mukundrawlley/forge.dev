import { useEffect, useState } from 'react'

export default function useReveal(delay = 0) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  return visible
}
