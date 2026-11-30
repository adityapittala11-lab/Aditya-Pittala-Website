import Elias from '@/components/ui/elias-author-hero'
import FrostedFolderLookbook from '@/components/ui/frosted-folder-lookbook'
import ThemeToggle from '@/components/theme-toggle'
import Timelines from '@/components/site/timelines'
import { TIMELINES } from '@/lib/timelines'
import { CurrentFocus, Contact, Press } from '@/components/site/sections'
import { ARTICLE_URL, BOOKS, EMAIL, FOCUS_STATS, PRESS, PROJECTS, RIDGE_TANK_EMAIL, RIDGE_TANK_FILE, RIDGE_TANK_URL } from '@/lib/site-content'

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
              { label: 'Work', href: '#work' },
              { label: 'Ridge Tank', href: '#now' }
            ],
            right: [
              { label: 'Press', href: '#press' }
            ]
          }}
          navCta={{ label: 'Contact', href: '#contact' }}
          navExtra={<ThemeToggle />}
          navStatus={{ label: 'Now', detail: 'Building VixVin' }}
          name={{ first: 'Aditya', last: 'Pittala' }}
          intro={{
            roles: ['Quant research', 'Code & AI', 'Founder'],
            headline: ['I build and test', 'trading models,', 'and a startup club', 'at my school.'],
            description:
              'Studying markets since I was nine. I build trading models in Python and test them on data they have never seen. I also founded Ridge Tank.'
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
              { value: '60+', label: 'students in the club I founded', meta: 'Ridge Tank, Shark Tank-style', note: 'Age 15.', href: '#now' },
              { value: 'Nationals', label: 'FBLA national business competition', meta: 'Qualified in my first year', note: 'Age 14.', href: '#tl-business' },
              { value: '~350', label: 'decision trees in Vajra, my trading AI', meta: 'I mapped how it makes decisions', note: 'Age 15.', href: '#vajra' },
              { value: '4.42', label: 'weighted GPA', meta: 'While doing all of this', note: 'Age 15.', href: '#tl-education' }
            ]
          }}
          socialLinks={[
            { label: 'Ridge Tank website', href: RIDGE_TANK_URL },
            { label: 'News story', href: ARTICLE_URL }
          ]}
          motion={{ cursor: { readLabel: 'Open' } }}
          splash={{ nameSizes: { first: 218, last: 196 }, openAt: 0.6, openDuration: 0.7 }}
        />

        <Timelines timelines={TIMELINES} />


        <section id='work' className='work' aria-labelledby='work-title'>
          <div className='work-head'>
            <h2 id='work-title'>Selected work</h2>
            <p>My strongest work. Open a file to see inside.</p>
          </div>
          <ol className='journey'>
            {PROJECTS.map(project => (
              <li key={project.id} id={project.id} className='journey-step'>
                <div className='journey-head'>
                  <span className='journey-num'>{project.step}</span>
                  <div>
                    <p className='journey-period'>{project.period}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <p className='journey-intro'>{project.intro}</p>
                </div>
                <FrostedFolderLookbook
                  title={project.title}
                  subtitle={project.subtitle}
                  line={project.line}
                  footer={project.footer}
                  wordmark='AP'
                  sheets={project.sheets}
                  background='var(--work-bg)'
                  height='clamp(460px, 62svh, 580px)'
                />
              </li>
            ))}
          </ol>
        </section>

        <CurrentFocus file={RIDGE_TANK_FILE} stats={FOCUS_STATS} link={{ label: 'Visit Ridge Tank', href: RIDGE_TANK_URL }} />

        <Press press={PRESS} />
        <Contact
          emails={[
            { label: 'Me', address: EMAIL },
            { label: 'Ridge Tank', address: RIDGE_TANK_EMAIL }
          ]}
          links={[
            { label: 'Ridge Tank website', href: RIDGE_TANK_URL },
            { label: 'Read the news story', href: ARTICLE_URL }
          ]}
        />
      </main>
      <footer className='site-footer'>
        <span>adityapittala.com</span>
        <span>© 2026 Aditya Pittala</span>
      </footer>
    </>
  )
}
