import type { EliasBook, EliasLetter } from '@/components/ui/elias-author-hero'
import type { FolderSheet } from '@/components/ui/frosted-folder-lookbook'

// Every fact here comes from Aditya's own materials or the Peoria Independent article (Nov 27, 2026)
export const ARTICLE_URL =
  'https://www.yourvalley.net/peoria-independent/stories/shark-tank-style-program-taking-off-at-mountain-ridge-high,744618'
export const RIDGE_TANK_URL = 'https://ridge-tank-website.vercel.app'

export const BOOKS: EliasBook[] = [
  {
    label: 'Now building',
    title: 'Ridge Tank',
    coverLines: ['Ridge', 'Tank'],
    topics: ['Founder', 'FBLA'],
    art: 'sunrise',
    colors: { cover: '#f4f0e8', type: '#171416', spine: '#641f37' },
    chapter: 'Chapter one',
    chapterTitle: 'Spark',
    text: 'Students pitch real business ideas to student Sharks. More than 60 came to our second meeting.'
  },
  {
    label: 'DECA project',
    title: 'Snap Freeze',
    coverLines: ['Snap', 'Freeze'],
    topics: ['DECA', 'Product'],
    art: 'lamp',
    colors: { cover: '#e9e1d7', type: '#171416', spine: '#9a6a78' },
    chapter: 'Chapter one',
    chapterTitle: 'Supercool',
    text: 'A slushy product concept for DECA, built on research into supercooling and nucleation.'
  },
  {
    label: 'Competitions',
    title: 'FBLA',
    coverLines: ['FBLA'],
    topics: ['Nationals', 'Leadership'],
    art: 'path',
    colors: { cover: '#4a1426', type: '#fbf8f2', spine: '#2d0c18' },
    chapter: 'Chapter one',
    chapterTitle: 'Nationals',
    text: 'Qualified for FBLA Nationals as a freshman. Named FBLA Member of the Month in November 2026.'
  }
]

// Goals Aditya has stated publicly: Demo Day, the fundraising target, the finale and launching real businesses
export const LETTER: EliasLetter = {
  eyebrow: 'A letter to tomorrow',
  greeting: 'Dear tomorrow,',
  stamp: 'Goal set',
  postmark: 'Tomorrow',
  seal: 'AP',
  sealing: 'Sealed for',
  messages: [
    'Host the first Ridge Tank Demo Day this February.',
    'Raise up to $8,000 for student founders this year.',
    'Bring 300 students and families to the spring finale.',
    'Help students launch real businesses before we graduate.'
  ],
  counter: 'Goal'
}

export type ProjectFile = {
  id: string
  step: string
  period: string
  title: string
  subtitle: string
  line: string
  footer: string
  intro: string
  sheets: FolderSheet[]
}

// The journey, in order. Photos come from Aditya's Google Photos; posters are his own Ridge Tank designs
export const PROJECTS: ProjectFile[] = [
  {
    id: 'snap-freeze',
    step: '01',
    period: 'Freshman year',
    title: 'Snap Freeze',
    subtitle: 'DECA innovation plan',
    line: 'Product concept · 2025–26',
    footer: 'Concept and research',
    intro: 'A slushy drink concept for DECA, built on research into supercooling and nucleation. It took me to DECA States.',
    sheets: [
      { image: '/work/snap-freeze-lineup.webp', alt: 'Six Snap Freeze tropical drink prototypes in a row beside a wooden Snap Freeze crate', code: 'Sheet 01', title: 'Prototype lineup', detail: 'Six tropical flavors' },
      { image: '/work/snap-freeze-cans.webp', alt: 'Two pink dragon fruit Snap Freeze can designs', code: 'Sheet 02', title: 'Can design', detail: 'Packaging concepts' },
      { image: '/work/snap-freeze-logo.webp', alt: 'Snap Freeze Tropical logo with palm leaves and icicle lettering', code: 'Sheet 03', title: 'Brand', detail: 'Snap Freeze Tropical' },
      { code: 'Sheet 04', title: 'DECA States', detail: 'Freshman year', panel: { big: 'States', small: 'Advanced to the DECA state competition', tone: 'burgundy' } }
    ]
  },
  {
    id: 'fbla',
    step: '02',
    period: 'Freshman year to now',
    title: 'FBLA',
    subtitle: 'Future Business Leaders of America',
    line: 'Mountain Ridge chapter',
    footer: 'Competitor and member',
    intro: 'Competing in FBLA taught me how business works. I qualified for Nationals as a freshman, and the chapter later became Ridge Tank’s home.',
    sheets: [
      { image: '/work/fbla-stage.webp', alt: 'Aditya on stage at an FBLA conference receiving recognition', code: 'Sheet 01', title: 'On stage', detail: 'FBLA conference' },
      { code: 'Sheet 02', title: 'Nationals', detail: 'Freshman year', panel: { big: 'Nats', small: 'Qualified for FBLA Nationals as a freshman', tone: 'ink' } },
      { code: 'Sheet 03', title: 'Member of the Month', detail: 'November 2026', panel: { big: 'Nov', small: 'Named FBLA Member of the Month', tone: 'paper' } },
      { image: '/work/ridge-tank-thank-you-fbla.webp', alt: 'Ridge Tank poster thanking the Mountain Ridge FBLA chapter for giving Ridge Tank a home', code: 'Sheet 04', title: 'Home chapter', detail: 'Where Ridge Tank lives' }
    ]
  },
  {
    id: 'ridge-tank',
    step: '03',
    period: 'October 2026 to now',
    title: 'Ridge Tank',
    subtitle: 'Student startup incubator',
    line: 'Mountain Ridge FBLA · 2026',
    footer: 'Founder and president',
    intro: 'I launched Ridge Tank so students could pitch real business ideas to student Sharks and hear from real founders.',
    sheets: [
      { image: '/work/ridge-tank-meeting.webp', alt: 'A Ridge Tank meeting in the school media center with a guest speaker on the screens', code: 'Sheet 01', title: 'Meetings', detail: '60+ students in November' },
      { image: '/work/ridge-tank-hoodie-sponsors.webp', alt: 'Ridge Tank poster thanking its hoodie sponsors', code: 'Sheet 02', title: 'Sponsors', detail: '$1,500 raised so far' },
      { code: 'Sheet 03', title: 'Speakers', detail: 'A founder at every meeting', panel: { lines: [ { name: 'Chaitanya NK', note: 'Co-founder and CEO, Track3D' }, { name: 'Sabin Lomac', note: 'Co-founder, Cousins Maine Lobster' } ], tone: 'ink' } },
      { code: 'Sheet 04', title: 'In the news', detail: 'Peoria Independent, Nov 2026', panel: { big: 'Press', small: 'Shark Tank-style program taking off at Mountain Ridge High', tone: 'burgundy' }, link: { href: ARTICLE_URL, label: 'Read the article' } }
    ]
  }
]
