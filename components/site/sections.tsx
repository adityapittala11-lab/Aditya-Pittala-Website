'use client'

/**
 * Homepage sections around the hero and timelines: current focus, press and contact.
 * Same motion vocabulary as the hero: masked letters, written lines and rules drawn left to right.
 */

import { useEffect, useRef, useState } from 'react'
import { domAnimation, LazyMotion, m, useInView } from 'motion/react'
import { ArrowUpRightIcon, MailIcon } from 'lucide-react'
import FrostedFolderLookbook from '@/components/ui/frosted-folder-lookbook'
import { Letters, useT } from '@/components/site/timelines'
import type { ProjectFile } from '@/lib/site-content'
import './sections.css'

type Link = { label: string; href: string }

function OutLink({ link }: { link: Link }) {
  const external = link.href.startsWith('http')

  return (
    <a
      href={link.href}
      className='ea-cta ea-cta-diagonal'
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span className='ea-cta-label'>{link.label}</span>
      <span aria-hidden className='ea-cta-mark'>
        <ArrowUpRightIcon className='ea-cta-arrow ea-cta-arrow-out' strokeWidth={2} />
        <ArrowUpRightIcon className='ea-cta-arrow ea-cta-arrow-in' strokeWidth={2} />
      </span>
      {external && <span className='sr-only'> (opens in a new tab)</span>}
    </a>
  )
}

export function CurrentFocus({
  file,
  stats,
  link,
  quotes
}: {
  file: ProjectFile
  stats: { value: string; label: string }[]
  link: Link
  quotes?: { text: string; name: string; role: string; source?: string }[]
}) {
  const ref = useRef< HTMLElement >(null)
  const play = useInView(ref, { once: true, amount: 0.08 })
  const { t } = useT()

  return (
    <LazyMotion features={domAnimation}>
      <section ref={ref} id='now' data-slot='elias' className='sx-section sx-focus' aria-labelledby='focus-title'>
        <div className='sx-wrap sx-focus-grid'>
          <div className='sx-focus-copy'>
            <m.p
              className='sx-kicker'
              initial={{ opacity: 0, transform: 'translateY(10px)' }}
              animate={play ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
              transition={t(0)}
            >
              What I lead at school
            </m.p>
            <h2 id='focus-title' className='sx-title'>
              <Letters text={file.title} play={play} delay={0.05} />
            </h2>
            <m.hr
              className='sx-rule'
              initial={{ transform: 'scaleX(0)' }}
              animate={play ? { transform: 'scaleX(1)' } : undefined}
              transition={t(0.4, 1)}
            />
            <m.p
              className='sx-lead'
              initial={{ opacity: 0, transform: 'translateY(10px)' }}
              animate={play ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
              transition={t(0.5)}
            >
              A Shark Tank-style startup incubator I founded at Mountain Ridge High School. Teams of 2–3 students build
              real startup ideas and pitch them to student Sharks.
            </m.p>
            <dl className='sx-stats'>
              {stats.map((stat, index) => (
                <m.div
                  key={stat.label}
                  initial={{ opacity: 0, transform: 'translateY(12px)' }}
                  animate={play ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
                  transition={t(0.6 + index * 0.07)}
                >
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </m.div>
              ))}
            </dl>
            <m.div
              initial={{ opacity: 0 }}
              animate={play ? { opacity: 1 } : undefined}
              transition={t(0.9)}
            >
              <OutLink link={link} />
            </m.div>
          </div>

          <div className='sx-focus-folder'>
            <FrostedFolderLookbook
              title={file.title}
              subtitle={file.subtitle}
              line={file.line}
              footer={file.footer}
              wordmark='AP'
              sheets={file.sheets}
              background='var(--work-bg)'
              height='clamp(440px, 58svh, 560px)'
            />
          </div>
        </div>
        {quotes && quotes.length > 0 && (
          <div className='sx-wrap sx-quotes'>
            <p className='sx-quotes-heading'>What people say</p>
            <ul>
              {quotes.map((quote, index) => (
                <m.li
                  key={quote.name}
                  initial={{ opacity: 0, transform: 'translateY(12px)' }}
                  animate={play ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
                  transition={t(0.4 + index * 0.1)}
                >
                  <blockquote>“{quote.text}”</blockquote>
                  <p className='sx-quote-by'>
                    <strong>{quote.name}</strong>, {quote.role}
                    {quote.source && <span className='sx-quote-src'> · {quote.source}</span>}
                  </p>
                </m.li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </LazyMotion>
  )
}

export function Press({
  press
}: {
  press: { outlet: string; title: string; author: string; date: string; summary: string; image: string; imageAlt: string; href: string }
}) {
  const ref = useRef< HTMLElement >(null)
  const play = useInView(ref, { once: true, amount: 0.08 })
  const { t } = useT()

  return (
    <LazyMotion features={domAnimation}>
      <section ref={ref} id='press' data-slot='elias' className='sx-section sx-press' aria-labelledby='press-title'>
        <div className='sx-wrap'>
          <h2 id='press-title' className='sx-title sx-title-sm'>
            <Letters text='Press' play={play} />
          </h2>
          <m.a
            href={press.href}
            target='_blank'
            rel='noopener noreferrer'
            className='sx-press-card'
            initial={{ opacity: 0, transform: 'translateY(16px)' }}
            animate={play ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
            transition={t(0.2, 1)}
          >
            <span className='sx-press-image'>
              <img src={press.image} alt={press.imageAlt} loading='lazy' decoding='async' />
            </span>
            <span className='sx-press-copy'>
              <span className='sx-press-meta'>
                {press.outlet}, {press.date}
              </span>
              <span className='sx-press-title'>{press.title}</span>
              <span className='sx-press-summary'>
                {press.summary} By {press.author}.
              </span>
              <span className='sx-press-read'>
                Read the article
                <ArrowUpRightIcon aria-hidden strokeWidth={2} />
              </span>
            </span>
            <span className='sr-only'> (opens in a new tab)</span>
          </m.a>
        </div>
      </section>
    </LazyMotion>
  )
}

/** The address is only put together in the browser, so scrapers reading the HTML never see it */
// Addresses arrive encoded (reversed, then base64) and are decoded only in the browser, so the page HTML
// never contains a readable address for scrapers
const decodeEmail = (enc: string) => atob(enc).split('').reverse().join('')

function Email({ parts }: { parts: string }) {
  const [address, setAddress] = useState< string | null >(null)

  useEffect(() => {
    setAddress(decodeEmail(parts))
  }, [parts])

  if (!address) return <span aria-hidden>…</span>

  return <a href={`mailto:${address}`}>{address}</a>
}

// One tap saves Aditya to the visitor's phone contacts. The card is built on click from the same reversed
// email parts the page uses, so the plain address never sits in the HTML or in a file for scrapers.
function SaveContact({ parts }: { parts: string }) {
  const save = () => {
    const email = decodeEmail(parts)
    const site = 'https://aditya-pittala-website.vercel.app'
    const card = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Pittala;Aditya;;;',
      'FN:Aditya Pittala',
      'ORG:Ridge Tank',
      'TITLE:Founder',
      `EMAIL;TYPE=INTERNET:${email}`,
      `URL:${site}`,
      'NOTE:Founder of Ridge Tank. Builds and tests trading models.',
      'END:VCARD'
    ].join('\r\n')
    const url = URL.createObjectURL(new Blob([card], { type: 'text/vcard;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'Aditya-Pittala.vcf'
    document.body.appendChild(a)
    a.click()
    a.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 2000)
  }

  return (
    <button type='button' className='sx-save-contact' onClick={save}>
      <span aria-hidden>+</span> Save contact
    </button>
  )
}

export function Contact({ links, emails }: { links: Link[]; emails?: { label: string; address: string }[] }) {
  const ref = useRef< HTMLElement >(null)
  const play = useInView(ref, { once: true, amount: 0.08 })
  const { t } = useT()

  return (
    <LazyMotion features={domAnimation}>
      <section ref={ref} id='contact' data-slot='elias' className='sx-section sx-contact' aria-labelledby='contact-title'>
        <div className='sx-wrap sx-contact-row'>
          <h2 id='contact-title' className='sx-title sx-title-sm'>
            <Letters text='Contact' play={play} />
          </h2>
          {emails && (
            <m.dl
              key='emails'
              className='sx-contact-emails'
              initial={{ opacity: 0, transform: 'translateY(10px)' }}
              animate={play ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
              transition={t(0.25)}
            >
              {emails.map(item => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>
                    <Email parts={item.address} />
                  </dd>
                </div>
              ))}
              <div>
                <dt>Save to your phone</dt>
                <dd>
                  <SaveContact parts={emails[0].address} />
                </dd>
              </div>
            </m.dl>
          )}
          <m.ul
            className='sx-contact-links'
            initial={{ opacity: 0, transform: 'translateY(10px)' }}
            animate={play ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
            transition={t(0.35)}
          >
            {links.map(link => (
              <li key={link.href}>
                <OutLink link={link} />
              </li>
            ))}
          </m.ul>
        </div>
      </section>
    </LazyMotion>
  )
}

export function Beyond({ groups }: { groups: { group: string; items: string[] }[] }) {
  const ref = useRef< HTMLElement >(null)
  const play = useInView(ref, { once: true, amount: 0.08 })
  const { t } = useT()

  return (
    <LazyMotion features={domAnimation}>
      <section ref={ref} id='beyond' data-slot='elias' className='sx-section sx-beyond' aria-labelledby='beyond-title'>
        <div className='sx-wrap'>
          <h2 id='beyond-title' className='sx-title sx-title-sm'>
            <Letters text='Beyond work' play={play} />
          </h2>
          <div className='sx-beyond-grid'>
            {groups.map((group, index) => (
              <m.div
                key={group.group}
                className='sx-beyond-group'
                initial={{ opacity: 0, transform: 'translateY(10px)' }}
                animate={play ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
                transition={t(0.2 + index * 0.06)}
              >
                <h3>{group.group}</h3>
                <ul>
                  {group.items.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </m.div>
            ))}
          </div>
        </div>
      </section>
    </LazyMotion>
  )
}

/** Phones only: a small Contact button that stays on screen once you scroll past the hero */
export function FloatingContact() {
  const [show, setShow] = useState(false)

  // Shown only when it can't cover what you're reading: hidden while scrolling down (reading), back when scrolling up (looking for something)
  useEffect(() => {
    let lastY = window.scrollY
    let idle = 0
    const allowed = () => {
      const contact = document.getElementById('contact')
      const nearContact = contact ? contact.getBoundingClientRect().top < window.innerHeight : false
      const modalOpen = !!document.querySelector('.work-modal')
      return window.scrollY > window.innerHeight * 0.8 && !nearContact && !modalOpen
    }
    const onScroll = () => {
      const y = window.scrollY
      const down = y > lastY + 4
      const up = y < lastY - 4
      lastY = y
      if (down) setShow(false)
      else if (up) {
        setShow(allowed())
        window.clearTimeout(idle)
        idle = window.setTimeout(() => setShow(false), 2500)
      }
    }

    setShow(false)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.clearTimeout(idle)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <a href='#contact' className={`sx-float-contact${show ? ' is-shown' : ''}`} aria-hidden={!show} tabIndex={show ? 0 : -1} aria-label='Contact'>
      <MailIcon aria-hidden strokeWidth={2} />
    </a>
  )
}

export function Latest({ item }: { item: { label: string; title: string; text: string; date: string; image: string; imageAlt: string; href: string } }) {
  const ref = useRef< HTMLElement >(null)
  const play = useInView(ref, { once: true, amount: 0.08 })
  const { t } = useT()

  return (
    <LazyMotion features={domAnimation}>
      <section ref={ref} data-slot='elias' className='sx-latest' aria-label={item.label}>
        <m.a
          href={item.href}
          className='sx-wrap sx-latest-card'
          initial={{ opacity: 0, transform: 'translateY(12px)' }}
          animate={play ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
          transition={t(0.1)}
        >
          <span className='sx-latest-img'>
            <img src={item.image} alt={item.imageAlt} loading='lazy' decoding='async' />
          </span>
          <span className='sx-latest-copy'>
            <span className='sx-latest-label'>
              <span className='sx-latest-dot' aria-hidden /> {item.label} · {item.date}
            </span>
            <span className='sx-latest-title'>{item.title}</span>
            <span className='sx-latest-text'>{item.text}</span>
          </span>
          <ArrowUpRightIcon aria-hidden strokeWidth={2} className='sx-latest-arrow' />
        </m.a>
      </section>
    </LazyMotion>
  )
}
