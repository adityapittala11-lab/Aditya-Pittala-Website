import Elias from '@/components/ui/elias-author-hero'
import FrostedFolderLookbook from '@/components/ui/frosted-folder-lookbook'
import ThemeToggle from '@/components/theme-toggle'
import Timelines from '@/components/site/timelines'
import WorkGrid from '@/components/site/work-grid'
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
            roles: ['Founder', 'Aspiring quant', 'FBLA national competitor', 'NBA & NFL dancer', 'Carnatic musician'],
            headline: ['Finance at 9.', 'Finance AI at 13.', 'Qualified for Nationals at 14.', 'In the news at 15.'],
            description:
              'I founded Ridge Tank, a student-led Shark Tank: 40+ students at the first meeting, 60+ at the second.'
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
              { value: 'VixVin', label: 'My AI-driven trading strategy', meta: 'Paper trading: +$1,196 over 71 trades', note: '', href: '#vixvin' },
              { value: 'Ridge Tank', label: 'Founded a student-led Shark Tank', meta: '7 sponsors. In the Peoria Independent', note: '', href: '#now' },
              { value: 'Nationals', label: 'Placed at States, qualified for Nationals', meta: 'FBLA Capstone. Qualified at 14, competed at 15', note: '', href: '#tl-business' },
              { value: '4.42', label: 'GPA', meta: 'Weighted. Age 15', note: '', href: '#tl-education' },
              { value: 'Stage', label: 'Carnatic singer and violinist', meta: 'Semi-classical Indian dance at NBA and NFL games', note: '', href: '#beyond' }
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
        <CurrentFocus file={RIDGE_TANK_FILE} stats={FOCUS_STATS} link={{ label: 'Visit Ridge Tank', href: RIDGE_TANK_URL }} quotes={QUOTES} />
        <Timelines timelines={TIMELINES} />

        <section id='work' className='work' aria-labelledby='work-title'>
          <div className='work-head'>
            <h2 id='work-title'>Selected work</h2>
            <p>My strongest work. Click a file to open it.</p>
          </div>
          <WorkGrid projects={PROJECTS} />
        </section>


        <Press press={PRESS} />
        <Beyond groups={ACTIVITIES} />
        <Contact
          emails={[
            { label: 'Me', address: btoa(EMAIL.split('').reverse().join('')) },
            { label: 'Ridge Tank', address: btoa(RIDGE_TANK_EMAIL.split('').reverse().join('')) }
          ]}
          links={[
            { label: 'Ridge Tank website', href: RIDGE_TANK_URL }
          ]}
        />
      </main>
      <FloatingContact />
      <footer className='site-footer'>
        <span>Designed and built by me, with AI as my coding partner. Next.js, TypeScript, Vercel.</span>
        <span>© 2026 Aditya Pittala</span>
      </footer>
    </>
  )
}
