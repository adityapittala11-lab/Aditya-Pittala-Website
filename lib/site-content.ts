import type { EliasBook, EliasLetter } from '@/components/ui/elias-author-hero'
import type { FolderSheet } from '@/components/ui/frosted-folder-lookbook'

// Every fact here comes from Aditya's own materials or the Peoria Independent article (Nov 27, 2026)
export const ARTICLE_URL =
  'https://www.yourvalley.net/peoria-independent/stories/shark-tank-style-program-taking-off-at-mountain-ridge-high,744618'
export const RIDGE_TANK_URL = 'https://ridge-tank-website.vercel.app'
export const EMAIL = 'adityapittala.11@gmail.com'
export const RIDGE_TANK_EMAIL = 'ridgetank.club@gmail.com'

export const BOOKS: EliasBook[] = [
  {
    label: 'Founder',
    title: 'Ridge Tank',
    coverLines: ['Ridge', 'Tank'],
    topics: ['Startups', 'FBLA'],
    art: 'sunrise',
    colors: { cover: '#f4f0e8', type: '#171416', spine: '#641f37' },
    chapter: 'Chapter one',
    chapterTitle: 'Spark',
    text: 'A Shark Tank-style startup club I founded. 60+ students, 7 sponsors.',
    href: '#now'
  },
  {
    label: 'ML model',
    title: 'Vajra',
    coverLines: ['Vajra'],
    topics: ['LightGBM', 'Obsidian'],
    art: 'lamp',
    colors: { cover: '#e9e1d7', type: '#171416', spine: '#9a6a78' },
    chapter: 'Chapter one',
    chapterTitle: 'Branches',
    text: 'A trading model I built on Microsoft’s LightGBM. Its edge was too small after realistic costs, and I learned a lot.',
    href: '#vajra'
  },
  {
    label: 'Building now',
    title: 'VixVin',
    coverLines: ['Vix', 'Vin'],
    topics: ['AI', 'Trading'],
    art: 'path',
    colors: { cover: '#4a1426', type: '#fbf8f2', spine: '#2d0c18' },
    chapter: 'Chapter one',
    chapterTitle: 'Signal',
    text: 'An AI-driven trading strategy with hard risk limits on every position. Early stage.',
    href: '#vixvin'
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
  sealedFor: 'Age 18',
  messages: [
    'Build a model that beats its baseline on data it has never seen.',
    'Test VixVin on paper before trusting it with anything real.',
    'Host the first Ridge Tank Demo Day this February.',
    'Turn this research into a career in quant finance.'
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
    id: 'vajra',
    step: '01',
    period: 'Age 15',
    title: 'Vajra',
    subtitle: 'LightGBM research model',
    line: '~350 decision trees',
    footer: 'Mapped in Obsidian',
    intro: 'A trading model I built on Microsoft’s LightGBM: about 350 decision trees, running locally on one computer. It found a small edge, not enough to compound, and taught me where edges die.',
    sheets: [
      { image: '/timeline/18.webp', alt: 'Obsidian 3D graph of the Vajra model', code: 'Sheet 01', title: 'The map', detail: 'Obsidian graph view' },
      { code: 'Sheet 02', title: 'Features', detail: 'Which inputs actually help', panel: { big: 'Inputs', small: 'dozens of candidate features tested', tone: 'paper' } },
      { code: 'Sheet 03', title: 'Result', detail: 'Too small after realistic costs', panel: { big: 'Small edge', small: 'too small to survive realistic trading costs', tone: 'ink' } }
    ]
  },
  {
    id: 'first-model',
    step: '02',
    period: 'Ages 12–13, rebuilt at 15',
    title: 'Project Alpha',
    subtitle: 'LightGBM on SPY',
    line: 'Rolling-window test · 133 months',
    footer: 'Honest result',
    intro: 'My first prediction model, rebuilt properly. It did not beat the baseline, and that taught me more than a win would have.',
    sheets: [
      { code: 'Sheet 01', title: 'The result', detail: 'No real edge', panel: { big: '54.1%', small: 'accuracy vs a 54.4% “always guess no” baseline', tone: 'burgundy' } },
      { code: 'Sheet 02', title: 'The test', detail: 'Train 3 years, skip 4 days, test 1 month', panel: { big: '133', small: 'unseen test months, 2013 to 2024', tone: 'ink' } },
      { image: '/timeline/7.webp', alt: 'SHAP summary plot of how each feature pushed predictions', code: 'Sheet 03', title: 'Explaining it', detail: 'SHAP values per feature' },
      { image: '/timeline/1.webp', alt: 'Aditya as a kid at his desk in front of two monitors of stock charts', code: 'Sheet 04', title: 'Where it started', detail: 'Age 9' }
    ]
  },
  {
    id: 'vixvin',
    step: '03',
    period: 'Ages 14–15',
    title: 'VixVin Bot',
    subtitle: 'AI-driven trading strategy',
    line: 'Early stage · paper first',
    footer: 'In development',
    intro: 'An AI pipeline that turns trade ideas into structured orders and enforces hard risk limits. On paper so far: +$1,196 across 71 tracked trades, priced at real fills.',
    sheets: [
      { code: 'Sheet 01', title: 'Model ladder', detail: 'Fast model first, stronger one when needed', panel: { big: 'AI', small: 'fast model, strong model, and a backup', tone: 'burgundy' } },
      { code: 'Sheet 02', title: 'Risk engine', detail: 'Rules, not gut feeling', panel: { big: 'Stop', small: 'a stop-loss floor on every position, scaled exits', tone: 'ink' } },
      { image: '/timeline/vixvin-paper.webp', alt: 'VixVin paper-trading results chart, blue line up $1,196 over 71 trades', code: 'Sheet 03', title: 'Paper results', detail: '+$1,196, 71 trades, real fills' }
    ]
  },
  {
    id: 'published-strategies-file',
    step: '04',
    period: 'Age 15',
    title: 'Testing the papers',
    subtitle: '19 published strategies',
    line: 'Real market and SEC data',
    footer: '0 survived',
    intro: 'I took 19 famous strategies from finance research and tested them on real data. None held up, and I caught one false positive before it fooled me.',
    sheets: [
      { code: 'Sheet 01', title: 'The test', detail: 'Value, momentum, quality and more', panel: { big: '19', small: 'strategies from published papers', tone: 'burgundy' } },
      { code: 'Sheet 02', title: 'The result', detail: 'Significance tests, locked holdout', panel: { big: '0', small: 'held up in recent data', tone: 'ink' } },
      { code: 'Sheet 03', title: 'The catch', detail: 'Survivorship bias and a data bug', panel: { big: 'Size', small: 'looked like a winner, so I checked why, and threw it out', tone: 'paper' } },
      { code: 'Sheet 04', title: 'The screen', detail: 'More setups, same rules', panel: { big: '317', small: 'more setups screened, 0 passed', tone: 'burgundy' } }
    ]
  },
  {
    id: 'signal-audit',
    step: '05',
    period: 'Age 15',
    title: 'Signal audit',
    subtitle: 'Checking a paid signal group',
    line: 'Real option prices',
    footer: 'Exits were the problem',
    intro: 'Before building VixVin, I checked 383 real trade alerts from a paid signal group against real option prices. Following them exactly lost money.',
    sheets: [
      { code: 'Sheet 01', title: 'The alerts', detail: 'Matched to real option prices', panel: { big: '383', small: 'real trade alerts checked', tone: 'ink' } },
      { code: 'Sheet 02', title: 'As given', detail: 'Following them exactly', panel: { big: 'Lost', small: 'money, with most trades losing', tone: 'burgundy' } },
      { code: 'Sheet 03', title: 'The finding', detail: 'What went into VixVin', panel: { big: 'Exits', small: 'were the problem, not the entries', tone: 'paper' } }
    ]
  }
]

// Current focus: Ridge Tank's own folder, shown beside the key numbers
export const RIDGE_TANK_FILE: ProjectFile = {
    id: 'ridge-tank',
    step: '06',
    period: 'Age 15',
    title: 'Ridge Tank',
    subtitle: 'Student startup incubator',
    line: 'Mountain Ridge FBLA · Age 15',
    footer: 'Founder and president',
    intro: 'I launched Ridge Tank so students could pitch real business ideas to student Sharks and hear from real founders.',
    sheets: [
      { image: '/work/ridge-tank-meeting.webp', alt: 'Students at a Ridge Tank meeting in the school media center', code: 'Sheet 01', title: 'Meetings', detail: '40+ at the first meeting, 60+ at the second' },
      { image: '/work/ridge-tank-hoodie-sponsors.webp', alt: 'Ridge Tank poster thanking its hoodie sponsors', code: 'Sheet 02', title: 'Sponsors', detail: '$1,500 raised so far' },
      { image: '/work/cousins-maine-lobster.webp', alt: 'Cousins Maine Lobster co-founders with Barbara Corcoran from Shark Tank', code: 'Sheet 03', title: 'Speaker: Sabin Lomac', detail: 'Co-founder, Cousins Maine Lobster' }
    ]
  }

// Numbers from Ridge Tank's records as of late November 2026
export const FOCUS_STATS = [
  { value: '60+', label: 'students in Ridge Tank' },
  { value: '$1,500', label: 'raised' },
  { value: '7', label: 'local business sponsors' },
  { value: '2', label: 'founders have spoken to members' }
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

// Beyond work: real activities, grouped. Kept to things Aditya actually does, not skill keywords
export const ACTIVITIES: { group: string; items: string[] }[] = [
  { group: 'Music & stage', items: ['Carnatic vocal', 'Carnatic violin', 'Jr. Tri-M Music Honor Society', 'Semi-classical Indian dance at NBA and NFL games'] },
  { group: 'Sports', items: ['Tennis', 'Figure skating'] },
  { group: 'Clubs & civic', items: ['Ridge Tank (founder)', 'FBLA', 'DECA', 'Glendale MYAC'] },
  { group: 'Creative', items: ['Photography and photo editing', 'Video production', 'Designed Ridge Tank’s hoodies and posters'] },
  { group: 'Languages', items: ['English', 'Spanish', 'Telugu', 'Hindi (learning)'] },
  { group: 'School', items: ['Gifted and advanced coursework', 'College-level Economics', 'Stock Market Challenge'] }
]

// Quotes. The adviser and CTE quotes were published in the Peoria Independent (Nov 27, 2026).
export const QUOTES: { text: string; name: string; role: string; source?: string }[] = [
  {
    text: 'More than that, it gives our students an opportunity to connect with other successful entrepreneurs who can help shape their future long after high school.',
    name: 'Paul Hintz',
    role: 'Ridge Tank adviser, Mountain Ridge FBLA (on Ridge Tank, which I founded)',
    source: 'Peoria Independent'
  },
  {
    text: 'This student organization gives students real opportunity to create businesses, get feedback on market ideas, interact with successful business entrepreneurs, and create business relationships that will last a lifetime.',
    name: 'Shawna Kessler',
    role: 'Career and Technical Education, Mountain Ridge High School (on Ridge Tank, which I founded)',
    source: 'Peoria Independent'
  },
  {
    text: 'Joining a club or being part of something like Ridge Tank can boost students’ chances at earning private scholarships. It also helps build essential skills such as public speaking and critical thinking.',
    name: 'Jennifer Osuna Rosas',
    role: 'Student Recruitment Coordinator, Northern Arizona University (on Ridge Tank, which I founded)'
  }
]

// Shown right under the hero. Update this one object whenever something new happens.
export const LATEST = {
  label: 'Most recent accomplishment',
  title: 'Won an impromptu speaking competition at FBLA FLEX',
  text: 'Beat 4 other competitors in an impromptu speaking and problem-solving challenge, in front of about 50 people at FBLA Arizona’s leadership conference.',
  date: 'December 2026',
  image: '/timeline/flex-stage.webp',
  imageAlt: 'Aditya speaking at the podium at the FBLA Arizona FLEX conference',
  href: '#tl-business/flex'
}
