'use client'

/**
 * Selected work as one row of closed folders. Opening a folder lifts it into a centred view over a blurred
 * page, so the open spread never overlaps its neighbours; Escape, the close button or a click outside closes it.
 */

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import FrostedFolderLookbook from '@/components/ui/frosted-folder-lookbook'
import type { ProjectFile } from '@/lib/site-content'

export default function WorkGrid({ projects }: { projects: ProjectFile[] }) {
  const [active, setActive] = useState< ProjectFile | null >(null)
  const [resetKey, setResetKey] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const dialogRef = useRef< HTMLDivElement >(null)
  const returnTo = useRef< string | null >(null)

  const close = () => setActive(null)

  // Focus moves into the open file, stays there (Tab cycles), and returns to the folder's button on close
  useEffect(() => {
    if (active) {
      // The file arrives closed and opens a beat later, so the opening animation always plays
      const id = window.setTimeout(() => {
        const hint = dialogRef.current?.querySelector< HTMLElement >('.ffl-hint')
        hint?.focus()
        hint?.click()
      }, 90)
      return () => window.clearTimeout(id)
    }
    if (returnTo.current) {
      document.querySelector< HTMLElement >(`#${returnTo.current} .ffl-hint`)?.focus({ preventScroll: true })
      returnTo.current = null
    }
  }, [active])

  useEffect(() => {
    if (!active) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'Tab' && dialogRef.current) {
        const items = Array.from(dialogRef.current.querySelectorAll< HTMLElement >('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(el => el.offsetParent !== null || el === document.activeElement)
        if (!items.length) return
        const first = items[0]
        const last = items[items.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
        else if (!dialogRef.current.contains(document.activeElement)) { event.preventDefault(); first.focus() }
      }
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [active])

  return (
    <>
      <ol className='work-grid'>
        {projects.map(project => (
          <li key={project.id} id={project.id} className='work-card'>
            <div className='work-card-head'>
              <span className='journey-num'>{project.step}</span>
              <div>
                <p className='journey-period'>{project.period}</p>
                <h3>{project.title}</h3>
              </div>
            </div>
            <p className='work-card-intro'>{project.intro}</p>
            <FrostedFolderLookbook
              key={`${project.id}-${resetKey}`}
              title={project.title}
              subtitle={project.subtitle}
              line={project.line}
              footer={project.footer}
              wordmark='AP'
              sheets={project.sheets}
              background='var(--work-bg)'
              height='270px'
              onOpenChange={open => {
                if (open) {
                  returnTo.current = project.id
                  setActive(project)
                  setResetKey(key => key + 1)
                }
              }}
            />
          </li>
        ))}
      </ol>

      {mounted &&
        active &&
        createPortal(
          <div
            className='work-modal'
            role='dialog'
            aria-modal='true'
            aria-label={`${active.title} project file`}
            onClick={close}
            style={{ backdropFilter: 'blur(18px) saturate(0.8)', WebkitBackdropFilter: 'blur(18px) saturate(0.8)' }}
          >
            <div ref={dialogRef} className='work-modal-inner' onClick={event => event.stopPropagation()}>
              <FrostedFolderLookbook
                title={active.title}
                subtitle={active.subtitle}
                line={active.line}
                footer={active.footer}
                wordmark='AP'
                sheets={active.sheets}
                background='transparent'
                height='min(78svh, 720px)'
                onOpenChange={open => {
                  if (!open) close()
                }}
              />
            </div>
          </div>,
          document.body
        )}
    </>
  )
}
