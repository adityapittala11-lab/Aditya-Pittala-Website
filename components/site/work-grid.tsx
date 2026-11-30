'use client'

/**
 * Selected work as one row of closed folders. Opening a folder lifts it into a centred view over a blurred
 * page, so the open spread never overlaps its neighbours; Escape, the close button or a click outside closes it.
 */

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import FrostedFolderLookbook from '@/components/ui/frosted-folder-lookbook'
import type { ProjectFile } from '@/lib/site-content'

export default function WorkGrid({ projects }: { projects: ProjectFile[] }) {
  const [active, setActive] = useState< ProjectFile | null >(null)
  const [resetKey, setResetKey] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const close = () => {
    setActive(null)
    setResetKey(key => key + 1)
  }

  useEffect(() => {
    if (!active) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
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
              height='340px'
              onOpenChange={open => {
                if (open) {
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
          <div className='work-modal' role='dialog' aria-modal='true' aria-label={`${active.title} project file`} onClick={close}>
            <div className='work-modal-inner' onClick={event => event.stopPropagation()}>
              <button type='button' className='work-modal-close' onClick={close} aria-label='Close project file'>
                ✕
              </button>
              <FrostedFolderLookbook
                title={active.title}
                subtitle={active.subtitle}
                line={active.line}
                footer={active.footer}
                wordmark='AP'
                sheets={active.sheets}
                background='transparent'
                height='min(78svh, 720px)'
                defaultOpen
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
