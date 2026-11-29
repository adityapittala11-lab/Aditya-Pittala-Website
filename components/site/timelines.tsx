'use client'

/**
 * Five stacked, interactive timelines. Each milestone is a tab: clicking it (or using the arrow keys) shows its
 * story in the detail panel beneath. Motion uses the same library and ease as the hero (motion/react,
 * [0.16, 1, 0.3, 1]); the line fills as you scroll and reduced motion turns every transition off.
 *
 * Desktop: a horizontal track with the panel below it and a pointer under the selected milestone.
 * Phones: a vertical track; the panel opens directly under the selected milestone (CSS `order`).
 */

import { useId, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent } from 'react'
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring
} from 'motion/react'
import { ArrowUpRightIcon } from 'lucide-react'
import type { Milestone, Timeline } from '@/lib/timelines'
import './timelines.css'

const EASE = [0.16, 1, 0.3, 1] as const

const STATUS_LABEL = { planned: 'Planned', 'in-progress': 'In progress' } as const

// Lines of text are written in from the top, like the hero's introduction
const WRITTEN = {
  hidden: { opacity: 0, transform: 'translateY(0.45em)', clipPath: 'inset(0% 0% 100% 0%)' },
  shown: { opacity: 1, transform: 'translateY(0em)', clipPath: 'inset(-20% -5% -35% -5%)' }
}

const pad = (value: number) => String(value).padStart(2, '0')

export default function Timelines({ timelines }: { timelines: Timeline[] }) {
  const reduce = useReducedMotion() ?? false
  const headRef = useRef< HTMLDivElement >(null)
  const headIn = useInView(headRef, { once: true, amount: 0.4 })
  const t = (delay: number, duration = 0.9) => (reduce ? { duration: 0 } : { delay, duration, ease: EASE })

  return (
    <LazyMotion features={domAnimation}>
      <section id='timeline' data-slot='elias' className='tl-section' aria-labelledby='timeline-title'>
        <div ref={headRef} className='tl-wrap tl-section-head'>
          <m.h2
            id='timeline-title'
            className='tl-section-title'
            initial={WRITTEN.hidden}
            animate={headIn ? WRITTEN.shown : undefined}
            transition={t(0)}
          >
            The full story
          </m.h2>
          <m.p
            className='tl-section-intro'
            initial={{ opacity: 0, transform: 'translateY(12px)' }}
            animate={headIn ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
            transition={t(0.15)}
          >
            Five timelines, one person. Click any point to see what happened.
          </m.p>
          <nav aria-label='Timelines' className='tl-index'>
            <ol>
              {timelines.map((timeline, index) => (
                <m.li
                  key={timeline.id}
                  initial={{ opacity: 0, transform: 'translateY(10px)' }}
                  animate={headIn ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
                  transition={t(0.25 + index * 0.07, 0.7)}
                >
                  <a href={`#tl-${timeline.id}`}>
                    <span className='tl-index-num'>{pad(index + 1)}</span>
                    <span>{timeline.title}</span>
                  </a>
                </m.li>
              ))}
            </ol>
          </nav>
        </div>

        {timelines.map((timeline, index) => (
          <TimelineBlock key={timeline.id} timeline={timeline} index={index} last={index === timelines.length - 1} />
        ))}
      </section>
    </LazyMotion>
  )
}

function TimelineBlock({ timeline, index, last }: { timeline: Timeline; index: number; last: boolean }) {
  const { milestones } = timeline
  const n = milestones.length
  const reduce = useReducedMotion() ?? false
  const uid = useId().replace(/:/g, '')

  const [selected, setSelected] = useState(0)
  const [reached, setReached] = useState(reduce ? n : 0)

  const blockRef = useRef< HTMLDivElement >(null)
  const trackRef = useRef< HTMLDivElement >(null)
  const connectorRef = useRef< HTMLDivElement >(null)
  const tabRefs = useRef< (HTMLButtonElement | null)[] >([])

  const inView = useInView(blockRef, { once: true, amount: 0.15 })

  // The line fills as the track scrolls through the screen; points light up as the fill reaches them
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 85%', 'end 55%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  useMotionValueEvent(fill, 'change', value => {
    const next = Math.min(n, Math.floor(value * n + 0.5))

    if (next > reached) setReached(next)
  })

  // The connector to the next timeline draws itself as it scrolls past
  const { scrollYProgress: connectorProgress } = useScroll({ target: connectorRef, offset: ['start 90%', 'end 60%'] })

  const t = (delay: number, duration = 0.9) => (reduce ? { duration: 0 } : { delay, duration, ease: EASE })

  const select = (next: number, focus = false) => {
    const clamped = (next + n) % n

    setSelected(clamped)

    if (focus) tabRefs.current[clamped]?.focus()
  }

  const handleKey = (event: KeyboardEvent< HTMLButtonElement >) => {
    const moves: Record< string, number > = {
      ArrowRight: selected + 1,
      ArrowDown: selected + 1,
      ArrowLeft: selected - 1,
      ArrowUp: selected - 1,
      Home: 0,
      End: n - 1
    }

    if (event.key in moves) {
      event.preventDefault()
      select(moves[event.key], true)
    }
  }

  const milestone = milestones[selected]
  const panelId = `tl-panel-${uid}`

  return (
    <article
      ref={blockRef}
      id={`tl-${timeline.id}`}
      className='tl-block'
      aria-labelledby={`tl-title-${uid}`}
      style={{ '--n': n, '--sel': selected } as CSSProperties}
    >
      <header className='tl-wrap tl-head'>
        <m.span
          aria-hidden
          className='tl-num'
          initial={{ opacity: 0, transform: 'translateY(30%)' }}
          animate={inView ? { opacity: 1, transform: 'translateY(0%)' } : undefined}
          transition={t(0, 1.05)}
        >
          {pad(index + 1)}
        </m.span>
        <div>
          <m.h3
            id={`tl-title-${uid}`}
            className='tl-title'
            initial={WRITTEN.hidden}
            animate={inView ? WRITTEN.shown : undefined}
            transition={t(0.1)}
          >
            {timeline.title}
          </m.h3>
          <m.p
            className='tl-intro'
            initial={{ opacity: 0, transform: 'translateY(12px)' }}
            animate={inView ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
            transition={t(0.3)}
          >
            {timeline.intro}
          </m.p>
        </div>
      </header>

      <div ref={trackRef} className='tl-wrap tl-grid'>
        {/* The track's line: a quiet base and the burgundy fill drawn by scroll */}
        <span aria-hidden className='tl-line'>
          <m.span className='tl-fill tl-fill-x' style={{ scaleX: reduce ? 1 : fill }} />
          <m.span className='tl-fill tl-fill-y' style={{ scaleY: reduce ? 1 : fill }} />
        </span>

        <div role='tablist' aria-label={`${timeline.title} milestones`} aria-orientation='horizontal' className='tl-tabs'>
          {milestones.map((item, position) => {
            const active = position === selected

            return (
              <m.button
                key={item.id}
                ref={element => {
                  tabRefs.current[position] = element
                }}
                type='button'
                role='tab'
                id={`tl-tab-${uid}-${position}`}
                aria-selected={active}
                aria-controls={panelId}
                tabIndex={active ? 0 : -1}
                className={`tl-tab${active ? ' is-active' : ''}${position < reached ? ' is-reached' : ''}`}
                style={{ order: position * 2 }}
                onClick={() => select(position)}
                onKeyDown={handleKey}
                initial={{ opacity: 0, transform: 'translateY(14px)' }}
                animate={inView ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
                transition={t(0.35 + position * 0.08, 0.8)}
              >
                <span aria-hidden className='tl-dot'>
                  <span className='tl-dot-core' />
                </span>
                <span className='tl-tab-text'>
                  <span className='tl-tab-date'>{item.date}</span>
                  <span className='tl-tab-title'>{item.short}</span>
                </span>
              </m.button>
            )
          })}
        </div>

        <m.div
          id={panelId}
          role='tabpanel'
          aria-labelledby={`tl-tab-${uid}-${selected}`}
          tabIndex={0}
          className='tl-panel'
          style={{ order: selected * 2 + 1 }}
          initial={{ opacity: 0, transform: 'translateY(24px)' }}
          animate={inView ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
          transition={t(0.55, 1)}
        >
          <span aria-hidden className='tl-pointer' />
          <MilestoneDetail milestone={milestone} reduce={reduce} />
        </m.div>
      </div>

      {!last && (
        <div ref={connectorRef} aria-hidden className='tl-wrap tl-connector'>
          <m.span className='tl-connector-line' style={{ scaleY: reduce ? 1 : connectorProgress }} />
        </div>
      )}
    </article>
  )
}

function MilestoneDetail({ milestone, reduce }: { milestone: Milestone; reduce: boolean }) {
  const t = (delay: number, duration = 0.7) => (reduce ? { duration: 0 } : { delay, duration, ease: EASE })
  const rise = { opacity: 0, transform: 'translateY(14px)' }
  const settled = { opacity: 1, transform: 'translateY(0px)' }

  return (
    <div className='tl-detail'>
      {/* The visual swaps by wiping the new one in from the left over the old one */}
      <div className='tl-visual'>
        <AnimatePresence initial={false}>
          <m.div
            key={milestone.id}
            className='tl-visual-layer'
            initial={{ clipPath: 'inset(0% 100% 0% 0%)', scale: 1.04 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
            exit={{ opacity: 0, transition: reduce ? { duration: 0 } : { duration: 0.5, delay: 0.25 } }}
            transition={reduce ? { duration: 0 } : { duration: 0.8, ease: EASE }}
          >
            {milestone.image ? (
              <img src={milestone.image} alt={milestone.imageAlt ?? ''} loading='lazy' decoding='async' />
            ) : (
              <div className='tl-placeholder' role='img' aria-label={`Photo coming soon for ${milestone.title}`}>
                <span className='tl-placeholder-label'>Image {milestone.imageSlot}</span>
                <span className='tl-placeholder-note'>{milestone.title}</span>
              </div>
            )}
          </m.div>
        </AnimatePresence>
      </div>

      <AnimatePresence mode='wait' initial={false}>
        <m.div
          key={milestone.id}
          className='tl-copy'
          exit={{ opacity: 0, transform: 'translateY(-8px)', transition: reduce ? { duration: 0 } : { duration: 0.2 } }}
        >
          <m.p className='tl-meta' initial={rise} animate={settled} transition={t(0.05)}>
            <span>{milestone.date}</span>
            {milestone.status && milestone.status !== 'done' && (
              <span className='tl-status'>{STATUS_LABEL[milestone.status]}</span>
            )}
          </m.p>
          <m.h4 className='tl-detail-title' initial={WRITTEN.hidden} animate={WRITTEN.shown} transition={t(0.1, 0.9)}>
            {milestone.title}
          </m.h4>
          <m.p className='tl-lead' initial={rise} animate={settled} transition={t(0.2)}>
            {milestone.intro}
          </m.p>

          {milestone.metrics && (
            <dl className='tl-metrics'>
              {milestone.metrics.map((metric, position) => (
                <m.div
                  key={metric.label}
                  className='tl-metric'
                  initial={{ opacity: 0, transform: 'translateY(18px) scale(0.98)' }}
                  animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
                  transition={t(0.3 + position * 0.08)}
                >
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                  {metric.note && <dd className='tl-metric-note'>{metric.note}</dd>}
                </m.div>
              ))}
            </dl>
          )}

          <m.div className='tl-body' initial={rise} animate={settled} transition={t(0.4)}>
            {milestone.body.map(paragraph => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </m.div>

          {milestone.context && (
            <m.ul className='tl-context' initial={rise} animate={settled} transition={t(0.5)}>
              {milestone.context.map(line => (
                <li key={line}>{line}</li>
              ))}
            </m.ul>
          )}

          {milestone.links && (
            <m.div className='tl-links' initial={rise} animate={settled} transition={t(0.55)}>
              {milestone.links.map(link => (
                <a key={link.href} href={link.href} target='_blank' rel='noopener noreferrer' className='ea-cta ea-cta-diagonal'>
                  <span className='ea-cta-label'>{link.label}</span>
                  <span aria-hidden className='ea-cta-mark'>
                    <ArrowUpRightIcon className='ea-cta-arrow ea-cta-arrow-out' strokeWidth={2} />
                    <ArrowUpRightIcon className='ea-cta-arrow ea-cta-arrow-in' strokeWidth={2} />
                  </span>
                  <span className='sr-only'> (opens in a new tab)</span>
                </a>
              ))}
            </m.div>
          )}
        </m.div>
      </AnimatePresence>
    </div>
  )
}
