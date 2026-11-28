'use client'

import { MoonIcon, SunIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'

/**
 * Light / dark switch. The choice is remembered on this device; until one is made the site follows the device
 * setting. With motion allowed, the new theme spreads out from the button as a circle of ink.
 */
export default function ThemeToggle() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark')
  }, [])

  const toggle = (event: MouseEvent< HTMLButtonElement >) => {
    const next = dark ? 'light' : 'dark'

    const apply = () => {
      document.documentElement.dataset.theme = next

      try {
        localStorage.setItem('theme', next)
      } catch {
        // Storage can be blocked; the switch still works for this visit
      }
    }

    setDark(!dark)

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!document.startViewTransition || reduce) {
      apply()

      return
    }

    const rect = event.currentTarget.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const transition = document.startViewTransition(apply)

    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', pseudoElement: '::view-transition-new(root)' }
        )
      })
      .catch(() => {})
  }

  return (
    <button
      type='button'
      className='theme-toggle'
      aria-pressed={dark}
      aria-label='Dark mode'
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggle}
    >
      <SunIcon aria-hidden className='theme-icon theme-icon-sun' strokeWidth={2} />
      <MoonIcon aria-hidden className='theme-icon theme-icon-moon' strokeWidth={2} />
    </button>
  )
}
