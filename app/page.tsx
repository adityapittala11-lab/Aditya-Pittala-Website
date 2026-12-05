import Elias from '@/components/ui/elias-author-hero'
import FrostedFolderLookbook from '@/components/ui/frosted-folder-lookbook'
import ThemeToggle from '@/components/theme-toggle'
import Timelines from '@/components/site/timelines'
import WorkGrid from '@/components/site/work-grid'
import LongVersion from '@/components/site/long-version'
import { TIMELINES } from '@/lib/timelines'
import { Beyond, CurrentFocus, Latest, Contact, FloatingContact, Press } from '@/components/site/sections'
import { ACTIVITIES, LATEST, QUOTES, ARTICLE_URL, BOOKS, EMAIL, FOCUS_STATS, PRESS, PROJECTS, RIDGE_TANK_EMAIL, RIDGE_TANK_FILE, RIDGE_TANK_URL } from '@/lib/site-content'

export default function Home() {
  return (
    <>
      <a className='skip-link' href='#main'>
        Skip to content
      </a>
      <main id='main'>
        <Elias
          brand={{ name: 'Aditya', href: '#top' }}
          navLinks={{
            left: [
              { label: 'Story', href: '#timeline' },
              { label: 'Ridge Tank', href: '#now' },
              { label: 'Work', href: '#work' }
            ],
            right: [
              { label: 'Press', href: '#press' }
            ]
          }}
          navCta={{ label: 'Contact', href: '#contact' }}
          navExtra={<ThemeToggle />}
          name={{ first: 'Aditya', last: 'Pittala' }}
          intro={{
            roles: ['Founder', 'Aspiring quant', 'FBLA national competitor', 'NBA & NFL performer', 'Carnatic musician'],
            headline: ['Finance at 9.', 'Trading AI at 13.', 'FBLA Nationals at 14.', 'In the news at 15.'],
            description:
              'For founding Ridge Tank, a student-led Shark Tank that grew to 60+ students in two meetings.'
          }}
          portrait={{
            src: '/aditya-portrait.webp',
            alt: 'Aditya Pittala standing with arms crossed, smiling, in a burgundy hoodie and jeans',
            width: 602,
            height: 2000
          }}
          books={BOOKS}
          bookCard={{ href: '#work', open: 'Open', close: 'Close and show the next project', folio: '1' }}
          achievements={{
            heading: 'Best so far',
            items: [
              { value: 'Vajra', label: 'My own trading AI, tweaked from Microsoft’s LightGBM', meta: 'Mapped in 3D. Small edge, big lessons', note: '', href: '#vajra' },
              { value: 'Press', label: 'Featured in the Peoria Independent', meta: 'For founding Ridge Tank. Nov 2026', note: '', href: '#press' },
              { value: 'Nationals', label: 'FBLA Capstone, its highest award level', meta: 'Placed at States, qualified for Nationals. Age 14', note: '', href: '#tl-business' },
              { value: '4.42', label: 'GPA', meta: 'Weighted. Age 15', note: '', href: '#tl-education' },
              { value: 'Stage', label: 'Carnatic singer and violinist', meta: 'Performed at NBA and NFL events. Tennis, skating', note: '', href: '#beyond' }
            ]
          }}
          socialLinks={[
            { label: 'Ridge Tank website', href: RIDGE_TANK_URL },
            { label: 'News story', href: ARTICLE_URL }
          ]}
          motion={{ cursor: { readLabel: 'Open' } }}
          splash={{ nameSizes: { first: 218, last: 196 }, openAt: 0.6, openDuration: 0.7 }}
        />

        <Latest item={LATEST} />
        <Timelines timelines={TIMELINES} />


        <CurrentFocus file={RIDGE_TANK_FILE} stats={FOCUS_STATS} link={{ label: 'Visit Ridge Tank', href: RIDGE_TANK_URL }} quotes={QUOTES} />

        <section id='work' className='work' aria-labelledby='work-title'>
          <div className='work-head'>
            <h2 id='work-title'>Selected work</h2>
            <p>My strongest work. Click a file to open it.</p>
          </div>
          <WorkGrid projects={PROJECTS} />
        </section>


        <Press press={PRESS} />
        <Beyond groups={ACTIVITIES} />
        <LongVersion />
        <Contact
          emails={[
            { label: 'Me', address: EMAIL.split('@').reverse().join('|') },
            { label: 'Ridge Tank', address: RIDGE_TANK_EMAIL.split('@').reverse().join('|') }
          ]}
          links={[
            { label: 'Ridge Tank website', href: RIDGE_TANK_URL },
            { label: 'Read the news story', href: ARTICLE_URL }
          ]}
        />
      </main>
      <FloatingContact />
      <footer className='site-footer'>
        <span>adityapittala.com</span>
        <span>© 2026 Aditya Pittala</span>
      </footer>
    </>
  )
}
