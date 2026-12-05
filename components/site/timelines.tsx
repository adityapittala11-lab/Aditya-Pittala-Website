'use client'

/**
 * Five timelines as a compact accordion: closed, all five fit on one screen; clicking a row opens its track and
 * the selected milestone. Motion reuses the hero's vocabulary: letters rising out of a mask, lines written in
 * from the top, a rule drawn left to right, and the same [0.16, 1, 0.3, 1] ease.
 */

import { Fragment, useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent } from 'react'
import { AnimatePresence, domAnimation, LazyMotion, m, useInView, useReducedMotion } from 'motion/react'
import { ArrowUpRightIcon } from 'lucide-react'
import type { Milestone, Timeline } from '@/lib/timelines'
import './timelines.css'

const EASE = [0.16, 1, 0.3, 1] as const
const LETTER_STAGGER = 0.028

const STATUS_LABEL = { planned: 'Planned', 'in-progress': 'In progress' } as const

export const WRITTEN = {
  hidden: { opacity: 0, transform: 'translateY(0.45em)', clipPath: 'inset(0% 0% 100% 0%)' },
  shown: { opacity: 1, transform: 'translateY(0em)', clipPath: 'inset(-20% -5% -35% -5%)' }
}

export const useT = () => {
  const reduce = useReducedMotion() ?? false

  return {
    reduce,
    t: (delay: number, duration = 0.9) => (reduce ? { duration: 0 } : { delay, duration, ease: EASE })
  }
}

/** The hero name's reveal: every letter rises out of its own mask, one after another */
export function Letters({ text, play, delay = 0 }: { text: string; play: boolean; delay?: number }) {
  const { t } = useT()
  let order = 0

  return (
    <>
      <span className='sr-only'>{text}</span>
      <span aria-hidden>
        {text.split(' ').map((word, w) => (
          <Fragment key={`${word}-${w}`}>
          {w > 0 && ' '}
          <span className='tl-word'>
            {[...word].map((letter, i) => {
              const at = order++

              return (
                <span key={i} className='tl-letter-mask'>
                  <m.span
                    className='inline-block'
                    initial={{ transform: 'translateY(105%)' }}
                    animate={play ? { transform: 'translateY(0%)' } : undefined}
                    transition={t(delay + at * LETTER_STAGGER, 1.05)}
                  >
                    {letter}
                  </m.span>
                </span>
              )
            })}
          </span>
          </Fragment>
        ))}
      </span>
    </>
  )
}

export default function Timelines({ timelines }: { timelines: Timeline[] }) {
  const { t } = useT()
  const headRef = useRef< HTMLDivElement >(null)
  const listRef = useRef< HTMLOListElement >(null)
  const headIn = useInView(headRef, { once: true, amount: 0.5 })
  const listIn = useInView(listRef, { once: true, amount: 0.2 })
  const [open, setOpen] = useState< string | null >(null)
  const [pick, setPick] = useState< { tl: string; m: string; n: number } | null >(null)

  // A link to #tl-<id> opens that timeline; #tl-<id>/<milestone> also selects that milestone
  useEffect(() => {
    const sync = () => {
      const [tl, ms] = window.location.hash.replace(/^#tl-/, '').split('/')
      const match = window.location.hash.startsWith('#tl-') ? timelines.find(item => item.id === tl) : undefined

      if (match) {
        setOpen(match.id)
        if (ms) setPick(prev => ({ tl: match.id, m: ms, n: (prev?.n ?? 0) + 1 }))
      }
    }

    sync()
    window.addEventListener('hashchange', sync)

    return () => window.removeEventListener('hashchange', sync)
  }, [timelines])

  return (
    <LazyMotion features={domAnimation}>
      <section id='timeline' data-slot='elias' className='tl-section' aria-labelledby='timeline-title'>
        <div ref={headRef} className='tl-wrap tl-head'>
          <h2 id='timeline-title' className='tl-heading'>
            <Letters text='The full story' play={headIn} />
          </h2>
          <m.p
            className='tl-heading-note'
            initial={{ opacity: 0, transform: 'translateY(10px)' }}
            animate={headIn ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
            transition={t(0.45)}
          >
            Five parts of what I do. Open one to walk through it.
          </m.p>
        </div>

        <ol ref={listRef} className='tl-wrap tl-list'>
          {timelines.map((timeline, index) => (
            <TimelineRow
              key={timeline.id}
              timeline={timeline}
              index={index}
              play={listIn}
              open={open === timeline.id}
              pick={pick && pick.tl === timeline.id ? pick : null}
              onToggle={() => setOpen(current => (current === timeline.id ? null : timeline.id))}
            />
          ))}
        </ol>
      </section>
    </LazyMotion>
  )
}

function TimelineRow({
  timeline,
  index,
  play,
  open,
  pick,
  onToggle
}: {
  timeline: Timeline
  index: number
  play: boolean
  open: boolean
  pick?: { m: string; n: number } | null
  onToggle: () => void
}) {
  const { milestones } = timeline
  const n = milestones.length
  const { reduce, t } = useT()
  const uid = useId().replace(/:/g, '')
  const [selected, setSelected] = useState(0)
  const rowRef = useRef< HTMLLIElement >(null)
  const tabRefs = useRef< (HTMLButtonElement | null)[] >([])

  useEffect(() => {
    if (!pick) return
    const index = milestones.findIndex(item => item.id === pick.m)
    if (index >= 0) setSelected(index)
  }, [pick, milestones])

  // Bring the opened row to the top so the whole timeline sits on screen
  useEffect(() => {
    if (!open || !rowRef.current) return
    const id = window.setTimeout(() => {
      rowRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    }, reduce ? 0 : 380)

    return () => window.clearTimeout(id)
  }, [open, reduce])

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

  const bodyId = `tl-body-${uid}`
  const panelId = `tl-panel-${uid}`
  const base = 0.1 + index * 0.08

  return (
    <li ref={rowRef} id={`tl-${timeline.id}`} className={`tl-row${open ? ' is-open' : ''}`}>
      {/* Each row's top rule is drawn left to right, like the hero's */}
      <m.span
        aria-hidden
        className='tl-rule'
        initial={{ transform: 'scaleX(0)' }}
        animate={play ? { transform: 'scaleX(1)' } : undefined}
        transition={t(base, 1.1)}
      />

      <h3 className='tl-row-heading'>
        <button type='button' className='tl-toggle' aria-expanded={open} aria-controls={bodyId} onClick={onToggle}>
          <m.span
            className='tl-row-num'
            initial={WRITTEN.hidden}
            animate={play ? WRITTEN.shown : undefined}
            transition={t(base + 0.05)}
          >
            {String(index + 1).padStart(2, '0')}
          </m.span>
          <span className='tl-row-title'>
            <Letters text={timeline.title} play={play} delay={base + 0.1} />
          </span>
          <m.span
            className='tl-row-meta'
            initial={{ opacity: 0, transform: 'translateY(10px)' }}
            animate={play ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
            transition={t(base + 0.4)}
          >
            <span className='tl-row-highlight'>{timeline.highlight}</span>
            <span className='tl-row-count'>{n} milestones</span>
          </m.span>
          <span aria-hidden className='tl-plus' />
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <m.div
            key='body'
            id={bodyId}
            className='tl-body'
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={reduce ? { duration: 0 } : { duration: 0.7, ease: EASE }}
          >
            <div className='tl-body-inner' style={{ '--n': n, '--sel': selected } as CSSProperties}>
              {timeline.story ? (
                <m.div
                  className='tl-story'
                  initial={{ opacity: 0, transform: 'translateY(10px)' }}
                  animate={{ opacity: 1, transform: 'translateY(0px)' }}
                  transition={t(0.15)}
                >
                  {timeline.story.map(line => (
                    <p key={line.slice(0, 24)}>{line}</p>
                  ))}
                </m.div>
              ) : (
                <m.p
                  className='tl-row-intro'
                  initial={{ opacity: 0, transform: 'translateY(10px)' }}
                  animate={{ opacity: 1, transform: 'translateY(0px)' }}
                  transition={t(0.15)}
                >
                  {timeline.intro}
                </m.p>
              )}

              <div className='tl-scroll'>
              <div className='tl-track'>
                <m.span
                  aria-hidden
                  className='tl-track-line'
                  initial={{ transform: 'scaleX(0)' }}
                  animate={{ transform: 'scaleX(1)' }}
                  transition={t(0.2, 1.1)}
                />
                <m.span aria-hidden className='tl-track-fill' animate={{ transform: `scaleX(${n > 1 ? selected / (n - 1) : 1})` }} transition={t(0, 0.8)} />

                <div role='tablist' aria-label={`${timeline.title} milestones`} className='tl-tabs'>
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
                        className={`tl-tab${active ? ' is-active' : ''}${position < selected ? ' is-past' : ''}`}
                        onClick={() => select(position)}
                        onKeyDown={handleKey}
                        initial={{ opacity: 0, transform: 'translateY(10px)' }}
                        animate={{ opacity: 1, transform: 'translateY(0px)' }}
                        transition={t(0.3 + position * 0.06, 0.8)}
                      >
                        <span aria-hidden className='tl-dot' />
                        <span className='tl-tab-date'>{item.date}</span>
                        <span className='tl-tab-title'>{item.short}</span>
                      </m.button>
                    )
                  })}
                </div>
              </div>
              </div>

              <div id={panelId} role='tabpanel' aria-labelledby={`tl-tab-${uid}-${selected}`} tabIndex={0} className='tl-panel'>
                <MilestoneDetail milestone={milestones[selected]} />
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </li>
  )
}

function MilestoneDetail({ milestone }: { milestone: Milestone }) {
  const { reduce, t } = useT()
  const [more, setMore] = useState(false)
  const moreId = useId().replace(/:/g, '')
  const rise = { opacity: 0, transform: 'translateY(10px)' }
  const settled = { opacity: 1, transform: 'translateY(0px)' }
  const hasMore = Boolean(milestone.details?.length || milestone.notes?.length || milestone.gallery?.length)

  // Every milestone opens at level 2; details stay folded until asked for
  useEffect(() => setMore(false), [milestone.id])

  return (
    <div className={`tl-detail${milestone.image ? '' : ' is-text'}`}>
      {milestone.image && (
        <div className='tl-visual'>
          <AnimatePresence initial={false}>
            <m.div
              key={milestone.id}
              className='tl-visual-layer'
              initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
              exit={{ opacity: 0, transition: reduce ? { duration: 0 } : { duration: 0.4, delay: 0.3 } }}
              transition={reduce ? { duration: 0 } : { duration: 0.85, ease: EASE }}
            >
              <a href={milestone.image} target='_blank' rel='noopener noreferrer' className='tl-visual-link'>
                <img src={milestone.image} alt={milestone.imageAlt ?? ''} loading='lazy' decoding='async' />
                <span className='sr-only'> (open full size in a new tab)</span>
              </a>
            </m.div>
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence mode='wait' initial={false}>
        <m.div
          key={milestone.id}
          className='tl-copy'
          exit={{ opacity: 0, transition: reduce ? { duration: 0 } : { duration: 0.18 } }}
        >
          {(milestone.date || (milestone.status && milestone.status !== 'done')) && (
            <m.p className='tl-meta' initial={WRITTEN.hidden} animate={WRITTEN.shown} transition={t(0)}>
              {milestone.date}
              {milestone.status && milestone.status !== 'done' && (
                <span className='tl-status'>{STATUS_LABEL[milestone.status]}</span>
              )}
            </m.p>
          )}
          <h4 className='tl-detail-title'>
            <Letters text={milestone.title} play delay={0.05} />
          </h4>
          <m.hr
            className='tl-detail-rule'
            initial={{ transform: 'scaleX(0)' }}
            animate={{ transform: 'scaleX(1)' }}
            transition={t(0.3, 0.9)}
          />
          <m.p className='tl-lead' initial={rise} animate={settled} transition={t(0.35)}>
            {milestone.intro}
          </m.p>

          {milestone.metrics && (
            <dl className='tl-metrics'>
              {milestone.metrics.map((metric, position) => (
                <m.div
                  key={metric.label}
                  className='tl-metric'
                  initial={rise}
                  animate={settled}
                  transition={t(0.45 + position * 0.07)}
                >
                  <dt>
                    {metric.label}
                    {metric.note && <span className='tl-metric-note'> ({metric.note})</span>}
                  </dt>
                  <dd>{metric.value}</dd>
                </m.div>
              ))}
            </dl>
          )}

          {(hasMore || milestone.links) && (
            <m.div className='tl-foot' initial={rise} animate={settled} transition={t(0.6)}>
              {hasMore && (
                <button
                  type='button'
                  className='tl-more'
                  aria-expanded={more}
                  aria-controls={moreId}
                  onClick={() => setMore(value => !value)}
                >
                  {more ? 'Hide details' : 'Details'}
                  <span aria-hidden className='tl-more-mark' />
                </button>
              )}
              {milestone.links?.map(link => (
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

          <AnimatePresence initial={false}>
            {more && (
              <m.div
                id={moreId}
                key='more'
                className='tl-more-body'
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={reduce ? { duration: 0 } : { duration: 0.55, ease: EASE }}
              >
                {milestone.details && (
                  <ul className='tl-details'>
                    {milestone.details.map(line => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
                {milestone.gallery && (
                  <ul className='tl-gallery'>
                    {milestone.gallery.map(item => (
                      <li key={item.src}>
                        <a href={item.src} target='_blank' rel='noopener noreferrer'>
                          <img src={item.src} alt={item.alt} loading='lazy' decoding='async' />
                          <span className='sr-only'> (open full size in a new tab)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
                {milestone.notes?.map(line => (
                  <p key={line} className='tl-note'>
                    {line}
                  </p>
                ))}
              </m.div>
            )}
          </AnimatePresence>
        </m.div>
      </AnimatePresence>
    </div>
  )
}
