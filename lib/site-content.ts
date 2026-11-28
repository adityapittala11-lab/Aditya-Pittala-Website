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
    label: 'Side project',
    title: 'Vajra',
    coverLines: ['Vajra'],
    topics: ['Python', 'Machine learning'],
    art: 'days',
    colors: { cover: '#efe7dc', type: '#171416', spine: '#641f37' },
    chapter: 'Chapter one',
    chapterTitle: 'The model',
    text: 'A LightGBM model trained on SPY data since 2010 to study five-day moves. A learning project, not advice.'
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

export const RIDGE_TANK_SHEETS: FolderSheet[] = [
  {
    code: 'Sheet 01',
    title: 'Turnout',
    detail: 'Up from 40+ in October',
    panel: { big: '60+', small: 'students at the November meeting', tone: 'burgundy' }
  },
  {
    code: 'Sheet 02',
    title: 'Funding',
    detail: 'Goal: up to $8,000 this year',
    panel: { big: '$1.5K', small: 'raised from local sponsors so far', tone: 'paper' }
  },
  {
    code: 'Sheet 03',
    title: 'Speakers',
    detail: 'A founder at every meeting',
    panel: {
      lines: [
        { name: 'Chaitanya NK', note: 'Co-founder and CEO, Track3D' },
        { name: 'Sabin Lomac', note: 'Co-founder, Cousins Maine Lobster' }
      ],
      tone: 'ink'
    }
  },
  {
    code: 'Sheet 04',
    title: 'In the news',
    detail: 'Peoria Independent, Nov 2026',
    panel: { big: 'Press', small: 'Shark Tank-style program taking off at Mountain Ridge High', tone: 'burgundy' },
    link: { href: ARTICLE_URL, label: 'Read the article' }
  }
]
