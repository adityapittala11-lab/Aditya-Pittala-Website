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
    intro: 'A drink that turns to slush the moment you open it. Researched, prototyped and pitched at DECA States.',
    sheets: [
      { image: '/work/snap-freeze-lineup.webp', alt: 'Six Snap Freeze tropical drink prototypes in a row beside a wooden Snap Freeze crate', code: 'Sheet 01', title: 'Prototype lineup', detail: 'Six tropical flavors' },
      { image: '/work/snap-freeze-cans.webp', alt: 'Two pink dragon fruit Snap Freeze can designs', code: 'Sheet 02', title: 'Can design', detail: 'Packaging concepts' },
      { image: '/work/snap-freeze-logo.webp', alt: 'Snap Freeze Tropical logo with palm leaves and icicle lettering', code: 'Sheet 03', title: 'Brand', detail: 'Snap Freeze Tropical' },
      { image: '/work/deca-superlative.webp', alt: 'Ridge DECA 2025–26 superlative certificate for Aditya Pittala, Hardest Working Freshman', code: 'Sheet 04', title: 'Hardest Working Freshman', detail: 'Ridge DECA superlative, 2025–26' }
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
    intro: 'Nationals as a freshman, Member of the Month as a sophomore, and the chapter that became Ridge Tank’s home.',
    sheets: [
      { image: '/work/fbla-stage.webp', alt: 'Aditya on stage at an FBLA conference receiving recognition', code: 'Sheet 01', title: 'On stage', detail: 'FBLA conference' },
      { image: '/work/fbla-nationals.webp', alt: 'The main stage at the FBLA National Leadership Conference', code: 'Sheet 02', title: 'Nationals', detail: 'Qualified as a freshman' },
      { code: 'Sheet 03', title: 'Member of the Month', detail: 'November 2026', panel: { big: 'Nov', small: 'Named FBLA Member of the Month', tone: 'paper' } },
      { image: '/work/ridge-tank-thank-you-fbla.webp', alt: 'Ridge Tank poster thanking the Mountain Ridge FBLA chapter for giving Ridge Tank a home', code: 'Sheet 04', title: 'Home chapter', detail: 'Where Ridge Tank lives' }
    ]
  },
  {
    id: 'myac',
    step: '03',
    period: 'August 2026',
    title: 'MYAC',
    subtitle: 'Glendale youth commission',
    line: 'League of Arizona Cities and Towns',
    footer: 'Community and civics',
    intro: 'Carrying the flag for Glendale’s youth commission at the League of Arizona Cities and Towns.',
    sheets: [
      { image: '/work/myac-lact-flag.webp', alt: 'Aditya carrying the American flag into the League of Arizona Cities and Towns conference', code: 'Sheet 01', title: 'Opening procession', detail: 'League of Arizona Cities and Towns' },
      { image: '/work/myac-lact-group.webp', alt: 'Glendale MYAC members together at the conference', code: 'Sheet 02', title: 'Glendale MYAC', detail: 'August 2026' }
    ]
  }
]

// Current focus: Ridge Tank's own folder, shown beside the key numbers
export const RIDGE_TANK_FILE: ProjectFile = {
    id: 'ridge-tank',
    step: '04',
    period: 'October 2026 to now',
    title: 'Ridge Tank',
    subtitle: 'Student startup incubator',
    line: 'Mountain Ridge FBLA · 2026',
    footer: 'Founder and president',
    intro: 'I launched Ridge Tank so students could pitch real business ideas to student Sharks and hear from real founders.',
    sheets: [
      { image: '/work/ridge-tank-meeting.webp', alt: 'Students at a Ridge Tank meeting in the school media center', code: 'Sheet 01', title: 'Meetings', detail: '60+ students in November' },
      { image: '/work/ridge-tank-hoodie-sponsors.webp', alt: 'Ridge Tank poster thanking its hoodie sponsors', code: 'Sheet 02', title: 'Sponsors', detail: '$1,500 raised so far' },
      { image: '/work/cousins-maine-lobster.webp', alt: 'Cousins Maine Lobster co-founders with Barbara Corcoran from Shark Tank', code: 'Sheet 03', title: 'Speaker: Sabin Lomac', detail: 'Co-founder, Cousins Maine Lobster' }
    ]
  }

// Numbers from Ridge Tank's records as of late November 2026
export const FOCUS_STATS = [
  { value: '40+', label: 'students at the first meeting' },
  { value: '60+', label: 'at the second meeting' },
  { value: '$1,500', label: 'raised from local sponsors' },
  { value: '~1,600', label: 'businesses contacted' }
]

export const PRESS = {
  outlet: 'Peoria Independent',
  title: '‘Shark Tank’-style program taking off at Mountain Ridge High',
  author: 'Philip Haldiman',
  date: 'November 27, 2026',
  summary: 'On Ridge Tank’s growth, its student leaders, business partners and fundraising.',
  image: '/work/press-peoria-independent.webp',
  imageAlt: 'Ridge Tank adviser Paul Hintz and Ridge Tank President Aditya Pittala, as pictured in the Peoria Independent',
  href: ARTICLE_URL
}
