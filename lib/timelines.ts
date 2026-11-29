/**
 * The five timelines, in order. Every fact comes from Aditya's own records, his statements, or the
 * Peoria Independent article (Nov 27, 2026). Dates are only as precise as the source: a year, a school
 * year or "early on" where no exact date is known.
 *
 * Images: each milestone has a numbered slot (imageSlot). Until a photo is supplied, the site shows a
 * placeholder labelled "Image N". To add a photo, save it as public/timeline/N.webp and set `image`.
 */

export type MilestoneStatus = 'done' | 'in-progress' | 'planned'

export interface Milestone {
  id: string
  /** Short label on the timeline itself */
  short: string
  title: string
  date: string
  status?: MilestoneStatus
  imageSlot: number
  image?: string
  imageAlt?: string
  intro: string
  body: string[]
  metrics?: { value: string; label: string; note?: string }[]
  context?: string[]
  links?: { label: string; href: string }[]
}

export interface Timeline {
  id: string
  title: string
  intro: string
  milestones: Milestone[]
}

const ARTICLE =
  'https://www.yourvalley.net/peoria-independent/stories/shark-tank-style-program-taking-off-at-mountain-ridge-high,744618'
const RIDGE_TANK_SITE = 'https://ridge-tank-website.vercel.app'

export const TIMELINES: Timeline[] = [
  {
    id: 'business',
    title: 'Business & Entrepreneurship',
    intro: 'From a drink concept built for a competition to a startup program that other students walk into after school.',
    milestones: [
      {
        id: 'snap-freeze',
        short: 'Snap Freeze',
        title: 'Snap Freeze, a DECA innovation plan',
        date: 'Freshman year, 2025–26',
        imageSlot: 1,
        intro: 'A slushy drink concept built on the physics of supercooling, developed for DECA’s innovation event.',
        body: [
          'The idea: a drink that stays liquid below freezing and turns to slush the moment you shake it. I researched supercooling and nucleation to understand when and why that happens.',
          'I explored packaging options, including pouches, aluminum cans and phase-change liners for six-packs, built a sodium polyacrylate demonstration, designed six flavor concepts and presented it all as a 15-minute venture-capital-style pitch.'
        ],
        metrics: [
          { value: '50', label: 'customer survey responses' },
          { value: '30+', label: 'businesses researched' },
          { value: '55% → 85%', label: 'purchase intent', note: 'Before and after the pitch, in my own survey' }
        ],
        context: ['A concept with prototypes and mockups, not a product on sale.']
      },
      {
        id: 'deca-states',
        short: 'DECA States',
        title: 'Advanced to DECA States',
        date: 'Freshman year, 2025–26',
        imageSlot: 2,
        intro: 'My first year of competitive business ended with a trip to the state conference.',
        body: [
          'Competing in DECA taught me to defend an idea under pressure, in front of judges who had never seen it before.',
          'At the end of the year, Ridge DECA’s advisers named me its “Hardest Working Freshman.”'
        ],
        metrics: [{ value: 'States', label: 'qualified', note: 'A qualification, not a placement' }]
      },
      {
        id: 'ridge-tank-founded',
        short: 'Ridge Tank founded',
        title: 'Founded Ridge Tank',
        date: 'October 2026',
        imageSlot: 3,
        intro: 'A Shark Tank-style startup program at Mountain Ridge High School, run under the school’s FBLA chapter.',
        body: [
          'I designed the program from scratch: teams of two or three students move through four stages, Spark (finding a problem), Build & Launch, The Tank (pitching to student Sharks) and a Finale.',
          'I also built the Ridge Tank Academy, an online course whose first season has 20 levels that take a team from idea to launch. The first meeting was on October 21, 2026, with a live Q&A with Chaitanya NK, co-founder and CEO of Track3D.'
        ],
        metrics: [
          { value: '40+', label: 'students at the first meeting' },
          { value: '20', label: 'Academy levels in Season 1' }
        ],
        links: [{ label: 'Ridge Tank website', href: RIDGE_TANK_SITE }]
      },
      {
        id: 'ridge-tank-sponsors',
        short: 'Sponsorships',
        title: 'Funding Ridge Tank through local sponsors',
        date: 'November 2026',
        imageSlot: 4,
        intro: 'I raised the program’s money myself, mostly through cold outreach to local businesses.',
        body: [
          'Local sponsors include Sylvan Learning, Lund Mortgage Team, Ramsey Auto Center and Breakthrough Smash Room. Their names go on the backs of the Ridge Tank hoodies, which are capped at six sponsor spots.',
          'Most outreach doesn’t work. About 800 emails produced only a handful of replies, so I judge outreach by the sponsors it secures, not by how many emails go out.'
        ],
        metrics: [
          { value: '$1,500', label: 'raised so far' },
          { value: '$8,000', label: 'goal for this school year', note: 'A target, not money raised' },
          { value: '~800', label: 'outreach emails sent' }
        ]
      },
      {
        id: 'ridge-tank-finale',
        short: 'Demo Day & Finale',
        title: 'Demo Day and the spring Finale',
        date: 'February to spring 2027',
        status: 'planned',
        imageSlot: 5,
        intro: 'The year builds toward two public pitch events.',
        body: [
          'Demo Day in February is where teams pitch the startups they have built. The Finale, planned for spring before the Arizona FBLA state conference, is a full-day event with workshops, judges and a final pitch competition for students and families.'
        ],
        metrics: [{ value: '~300', label: 'students and families expected', note: 'Planning target' }]
      }
    ]
  },
  {
    id: 'finance',
    title: 'Finance & Investing',
    intro: 'Markets were my first obsession. Over time the question changed from “what will go up?” to “how do I test an idea before trusting it?”',
    milestones: [
      {
        id: 'first-setup',
        short: 'First trading setup',
        title: 'Getting into the markets',
        date: 'Early on, around age 10',
        imageSlot: 6,
        intro: 'I started exploring trading and financial markets when I was about ten.',
        body: [
          'What began as watching charts turned into a habit of asking why prices move, and later into building tools to test those questions properly.'
        ]
      },
      {
        id: 'pine-script',
        short: 'TradingView indicator',
        title: 'Engineering a TradingView indicator',
        date: '2026',
        imageSlot: 7,
        intro: 'I extended a TradingView indicator in Pine Script v6 so its signals stay reliable on any chart.',
        body: [
          'I added a timeframe lock: signals are calculated on a timeframe the user picks, for example 15 minutes, and stay visible on every other chart timeframe.',
          'It uses request.security() with a dedicated signal function and lookahead turned off, which prevents “repainting,” where an indicator quietly rewrites its past signals and looks more accurate than it really was. I also added logic to remove duplicate labels.'
        ],
        context: ['Repainting is one of the most common ways trading indicators mislead people, so preventing it was the point of the project.']
      },
      {
        id: 'vixvin-risk',
        short: 'VixVin risk rules',
        title: 'Rules-based risk management in VixVin Bot',
        date: '2026',
        status: 'in-progress',
        imageSlot: 8,
        intro: 'In my VixVin Bot project, every trade idea is managed by explicit rules instead of emotion.',
        body: [
          'A “Levels” system scales out of positions in stages, with three modes: driven by alert messages, by profit tiers, or both together. A price monitor checks every 10 seconds and applies a stop-loss floor and an optional take-profit ceiling.'
        ],
        metrics: [
          { value: '3', label: 'position-scaling modes' },
          { value: '10s', label: 'price check interval' }
        ],
        context: ['Still in development. New order features are meant to be paper-traded before any live use, and no trading results are claimed here.']
      }
    ]
  },
  {
    id: 'technology',
    title: 'Coding, AI & Technology',
    intro: 'I build with code and AI to make ideas real: tools, websites and systems that other people can actually use.',
    milestones: [
      {
        id: 'scratch',
        short: 'Scratch',
        title: 'First programs in Scratch',
        date: 'Early on',
        imageSlot: 9,
        intro: 'I learned to program by building Scratch projects, then teaching beginners how to make their own.',
        body: ['Scratch taught me how programs think: events, loops and logic. Teaching it showed me that explaining something clearly is part of understanding it.']
      },
      {
        id: 'vixvin-engineering',
        short: 'VixVin Bot',
        title: 'VixVin Bot: an AI pipeline in a Chrome extension',
        date: '2026',
        status: 'in-progress',
        imageSlot: 10,
        intro: 'A Chrome extension that reads trade alerts posted in Discord, uses AI to understand them, and turns them into structured orders.',
        body: [
          'Each message goes to Google’s Gemini models through a “model ladder”: a fast, lightweight model handles every message first, and a stronger but slower model is used only when needed. A separate model is kept as an emergency fallback.',
          'I migrated the whole engine from Groq to Gemini’s native API after the compatibility endpoint kept hanging. A dashboard lets me test connections and configure the system without editing code.'
        ],
        metrics: [
          { value: '~0.8s', label: 'per message on the fast model' },
          { value: '2', label: 'models in the ladder, plus a fallback' }
        ],
        context: ['Built with AI-assisted coding. Still in development and being tested.']
      },
      {
        id: 'ap-csp',
        short: 'AP CSP',
        title: 'AP Computer Science Principles',
        date: '2026–27',
        status: 'in-progress',
        imageSlot: 11,
        intro: 'Formal computer science coursework alongside my own projects.',
        body: ['The course covers how computing works under the surface, from data and algorithms to the internet, which fills in the theory behind what I build.']
      },
      {
        id: 'ridge-tank-web',
        short: 'Ridge Tank website',
        title: 'Building the Ridge Tank website and Academy',
        date: 'October to November 2026',
        imageSlot: 12,
        intro: 'I built and deployed Ridge Tank’s public website and its member Academy.',
        body: [
          'The site introduces the program, meetings and sponsors, and the Academy guides teams through 20 levels of building a startup. I redesigned it and relaunched it on November 11, 2026, keeping the motion and personality while making it feel less templated.'
        ],
        metrics: [{ value: '20', label: 'Academy levels' }],
        links: [{ label: 'Visit the site', href: RIDGE_TANK_SITE }]
      },
      {
        id: 'this-site',
        short: 'This website',
        title: 'Designing this website',
        date: 'November 2026',
        imageSlot: 13,
        intro: 'The site you are on, built in Next.js and TypeScript and deployed on Vercel.',
        body: [
          'It adapts open-source 21st.dev components into one design system in burgundy, black and cream, with a dark mode, a cursor spotlight, physical project folders and these timelines.'
        ]
      }
    ]
  },
  {
    id: 'education',
    title: 'Education & Academic Achievement',
    intro: 'School has been where curiosity turns into discipline.',
    milestones: [
      {
        id: 'elementary',
        short: 'Elementary awards',
        title: 'Three best-in-grade awards',
        date: 'Fifth grade',
        imageSlot: 14,
        intro: 'In fifth grade I earned three separate best-in-grade awards in different areas, plus a science award.',
        body: ['It was the first sign that I liked working hard at more than one thing at once.'],
        metrics: [{ value: '3', label: 'best-in-grade awards' }]
      },
      {
        id: 'middle-school',
        short: 'Middle school',
        title: 'Biology award and top rankings',
        date: 'Middle school',
        imageSlot: 15,
        intro: 'In middle school I won a biology award and ranked in the top 5% three times.',
        body: ['Science, and biology especially, became one of the subjects I kept coming back to.'],
        metrics: [{ value: 'Top 5%', label: 'three times' }]
      },
      {
        id: 'basis',
        short: 'BASIS Peoria',
        title: 'BASIS Peoria',
        date: 'Before Mountain Ridge',
        imageSlot: 16,
        intro: 'I attended BASIS Peoria, a school known for its accelerated curriculum, before transferring to Mountain Ridge High School.',
        body: ['The pace there set my expectations for how much work a school year can hold.']
      },
      {
        id: 'mountain-ridge',
        short: 'Mountain Ridge',
        title: 'Sophomore at Mountain Ridge High School',
        date: '2026–27',
        status: 'in-progress',
        imageSlot: 17,
        intro: 'This year I take about four gifted-level classes, including AP Computer Science Principles.',
        body: ['Outside class, Mountain Ridge is where I compete in FBLA and run Ridge Tank.'],
        metrics: [{ value: '~4', label: 'gifted-level classes' }]
      }
    ]
  },
  {
    id: 'leadership',
    title: 'Leadership, Community & Impact',
    intro: 'The work I care most about is the kind that gives other people a stage.',
    milestones: [
      {
        id: 'tri-m',
        short: 'Jr. Tri-M',
        title: 'Jr. Tri-M Music Honor Society',
        date: 'Before high school',
        imageSlot: 18,
        intro: 'I was part of Jr. Tri-M, the junior music honor society, as a violinist.',
        body: ['Music was my first experience of practicing something for a group, not just for myself.']
      },
      {
        id: 'fbla-nationals',
        short: 'FBLA Nationals',
        title: 'Qualified for FBLA Nationals',
        date: 'Freshman year, 2025–26',
        imageSlot: 19,
        intro: 'In my first year of FBLA, I placed at the state leadership conference and qualified for the national conference.',
        body: ['Nationals meant competing against the strongest business students in the country, and seeing how much further there was to go.'],
        metrics: [{ value: 'Nationals', label: 'qualified', note: 'A qualification, not a national placement' }]
      },
      {
        id: 'myac-lact',
        short: 'MYAC at LACT',
        title: 'Glendale MYAC at the League of Arizona Cities and Towns',
        date: 'August 2026',
        imageSlot: 20,
        intro: 'With Glendale’s youth commission, I attended the League of Arizona Cities and Towns conference.',
        body: ['I helped carry the American flag in the opening procession, in front of city leaders from across Arizona.']
      },
      {
        id: 'ridge-tank-students',
        short: 'Ridge Tank for students',
        title: 'Giving students a stage',
        date: 'November 2026',
        imageSlot: 21,
        intro: 'Ridge Tank has no sign-up forms and no grades. Any Mountain Ridge student can walk in.',
        body: [
          'At the November 19 meeting, Sabin Lomac, co-founder of the Shark Tank-backed Cousins Maine Lobster, spoke to students. Then teams pitched their ideas to student Sharks, who picked a top three.',
          'The goal is simple: students should leave having built something real, and having heard from people who have done it.'
        ],
        metrics: [
          { value: '60+', label: 'students at the November meeting' },
          { value: '0', label: 'sign-up forms or grades' }
        ]
      },
      {
        id: 'recognition',
        short: 'Member of the Month',
        title: 'FBLA Member of the Month and press coverage',
        date: 'November 2026',
        imageSlot: 22,
        intro: 'In November, my FBLA chapter named me Member of the Month, and the Peoria Independent covered Ridge Tank.',
        body: ['The article, “Shark Tank-style program taking off at Mountain Ridge High,” described the program’s growth and the founders who spoke to students.'],
        links: [{ label: 'Read the article', href: ARTICLE }]
      },
      {
        id: 'capstone',
        short: 'FBLA capstone',
        title: 'FBLA Business Achievement Awards capstone',
        date: '2026–27',
        status: 'in-progress',
        imageSlot: 23,
        intro: 'My FBLA capstone project is built on Ridge Tank, with a leader from the Greater Phoenix Chamber as my mentor.',
        body: ['It documents what the program has achieved so far and is due before the Arizona FBLA state conference in spring 2027.']
      }
    ]
  }
]
