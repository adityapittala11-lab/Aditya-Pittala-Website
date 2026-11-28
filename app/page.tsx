import Elias from '@/components/ui/elias-author-hero'
import FrostedFolderLookbook from '@/components/ui/frosted-folder-lookbook'
import ThemeToggle from '@/components/theme-toggle'
import { ARTICLE_URL, BOOKS, LETTER, RIDGE_TANK_SHEETS, RIDGE_TANK_URL } from '@/lib/site-content'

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
              { label: 'Home', href: '#top', active: true },
              { label: 'Work', href: '#work' }
            ],
            right: [
              { label: 'Press', href: ARTICLE_URL },
              { label: 'Ridge Tank', href: RIDGE_TANK_URL }
            ]
          }}
          navCta={{ label: 'See my work', href: '#work' }}
          navExtra={<ThemeToggle />}
          navStatus={{ label: 'Now', detail: 'Leading Ridge Tank' }}
          name={{ first: 'Aditya', last: 'Pittala' }}
          intro={{
            roles: ['Student founder', 'Builder', 'Learner'],
            headline: ['I build projects', 'where business,', 'technology and', 'new ideas meet.'],
            description:
              'Founder and president of Ridge Tank, a Shark Tank-style startup club at Mountain Ridge High School.'
          }}
          portrait={{
            src: '/aditya-portrait.webp',
            alt: 'Aditya Pittala standing with arms crossed, smiling, in a burgundy hoodie and jeans',
            width: 301,
            height: 1000
          }}
          books={BOOKS}
          bookCard={{ href: '#work', open: 'Open', close: 'Close and show the next project', folio: '1' }}
          letter={LETTER}
          socialLinks={[
            { label: 'Ridge Tank website', href: RIDGE_TANK_URL },
            { label: 'News story', href: ARTICLE_URL }
          ]}
          motion={{ cursor: { readLabel: 'Open' } }}
          splash={{ nameSizes: { first: 218, last: 196 } }}
        />

        <section id='work' className='work' aria-labelledby='work-title'>
          <div className='work-head'>
            <h2 id='work-title'>Selected work</h2>
            <p>Project files from things I’ve built. Open one to see inside. More files are on the way.</p>
          </div>
          <FrostedFolderLookbook
            title='Ridge Tank'
            subtitle='Student startup incubator'
            line='Mountain Ridge FBLA · 2026'
            footer='Founder and president'
            wordmark='AP'
            sheets={RIDGE_TANK_SHEETS}
            background='var(--work-bg)'
            height='clamp(620px, 86svh, 820px)'
          />
        </section>
      </main>
      <footer className='site-footer'>
        <span>adityapittala.com</span>
        <span>© 2026 Aditya Pittala</span>
      </footer>
    </>
  )
}
