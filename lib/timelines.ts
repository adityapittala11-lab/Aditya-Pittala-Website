/**
 * The five timelines, in order. Every fact comes from Aditya's own records and statements or the Peoria
 * Independent article (Nov 27, 2026). Dates are only as precise as the source; a milestone with no
 * known date leaves `date` out rather than guessing.
 *
 * Three levels per milestone:
 *   1. `intro`   one sentence: what I did
 *   2. `metrics` up to three numbers: what came of it
 *   3. `details` and `notes`: methods, specifics and caveats, behind a "Details" toggle
 *
 * Images: milestones with a photo set `image`. The rest have a numbered `imageSlot`; to add one, save it
 * as public/timeline/N.webp and set `image` (plus `imageAlt`).
 */

export type MilestoneStatus = 'done' | 'in-progress' | 'planned'

export interface Metric {
  value: string
  label: string
  /** Shown in brackets: "reported", "target", "simulated"… */
  note?: string
}

export interface Milestone {
  id: string
  /** Label on the timeline itself */
  short: string
  title: string
  date?: string
  status?: MilestoneStatus
  imageSlot?: number
  image?: string
  imageAlt?: string
  intro: string
  metrics?: Metric[]
  details?: string[]
  notes?: string[]
  links?: { label: string; href: string }[]
}

export interface Timeline {
  id: string
  title: string
  intro: string
  /** One standout fact shown on the closed row */
  highlight: string
  milestones: Milestone[]
}

const ARTICLE =
  'https://www.yourvalley.net/peoria-independent/stories/shark-tank-style-program-taking-off-at-mountain-ridge-high,744618'
const RIDGE_TANK_SITE = 'https://ridge-tank-website.vercel.app'

export const TIMELINES: Timeline[] = [
  /* ───────────────────────── 01 Business ───────────────────────── */
  {
    id: 'business',
    title: 'Business & Entrepreneurship',
    intro: 'From a researched drink concept to a startup program that other students walk into after school.',
    highlight: '$1,500 raised for Ridge Tank',
    milestones: [
      {
        id: 'snap-freeze',
        short: 'Snap Freeze',
        title: 'Snap Freeze, a DECA Innovation Plan',
        date: '2025–26',
        image: '/work/snap-freeze-lineup.webp',
        imageAlt: 'Six Snap Freeze tropical drink prototypes in a row beside a wooden crate',
        intro: 'A slushy drink concept built on the science of supercooling, researched and prototyped for DECA.',
        metrics: [
          { value: '50+', label: 'customer survey responses' },
          { value: '30+', label: 'businesses researched' },
          { value: '55% → 85%', label: 'purchase intent before vs after the pitch', note: 'approx., my survey' }
        ],
        details: [
          'Researched supercooling and nucleation: how a drink can stay liquid below freezing and turn to slush the moment it is disturbed.',
          'Developed six flavor concepts.',
          'Explored packaging: pouches, aluminum containers and phase-change-material liners for six-packs.',
          'Built a sodium polyacrylate demonstration for the pitch.',
          'Wrote and delivered a 15-minute venture-capital-style presentation.'
        ],
        notes: ['A researched product concept with prototypes and mockups. It has not been launched or sold commercially.']
      },
      {
        id: 'deca-states',
        short: 'DECA States',
        title: 'Arizona DECA States and Hardest Working Freshman',
        date: '2025–26',
        image: '/work/deca-superlative.webp',
        imageAlt: 'Ridge DECA 2025–26 certificate naming Aditya Pittala Hardest Working Freshman',
        intro: 'Snap Freeze took me to the Arizona DECA State conference, and Ridge DECA named me Hardest Working Freshman.',
        metrics: [{ value: 'States', label: 'advanced to Arizona DECA' }],
        notes: ['Advancing to States is a qualification, not a state placement.']
      },
      {
        id: 'fbla-early',
        short: 'FBLA',
        title: 'FBLA: Nationals as a freshman',
        date: '2025–26',
        image: '/work/fbla-stage.webp',
        imageAlt: 'Aditya on stage at an FBLA conference receiving recognition',
        intro: 'Placed at FBLA Arizona States and qualified for FBLA Nationals in my first year.',
        metrics: [
          { value: 'Nationals', label: 'qualified as a freshman' },
          { value: '4 of 4', label: 'Business Achievement Award levels completed' }
        ],
        details: [
          'FBLA is where I learned the basics of business, leadership, finance and running an organization.',
          'The Mountain Ridge FBLA chapter later became Ridge Tank’s home.'
        ]
      },
      {
        id: 'ridge-tank-founded',
        short: 'Founded Ridge Tank',
        title: 'Founded Ridge Tank',
        date: 'October 2026',
        imageSlot: 1,
        intro: 'Started a Shark Tank-style startup incubator at Mountain Ridge High School, where teams of 2–3 students build real startup ideas.',
        metrics: [
          { value: '2–3', label: 'students per startup team' },
          { value: '20', label: 'Academy levels in Season 1' }
        ],
        details: [
          'Founder and President. I also lead marketing and technology.',
          'Designed the program in stages: Spark (finding a problem), Build & Launch, The Tank (pitching to student Sharks) and a Finale.',
          'Built Ridge Tank Academy, an online course that takes a team from idea to launch, plus the student startup programming around it.',
          'Students pitch to student Sharks, who judge at meetings.',
          'Built relationships with entrepreneurs, speakers, mentors, judges and local businesses.'
        ],
        links: [{ label: 'Ridge Tank website', href: RIDGE_TANK_SITE }]
      },
      {
        id: 'first-meeting',
        short: 'First meeting',
        title: 'First meeting with Track3D’s CEO',
        date: 'Oct 21, 2026',
        imageSlot: 2,
        intro: 'More than 40 students came to the first meeting, a live Q&A with Chaitanya NK, co-founder and CEO of Track3D.',
        metrics: [
          { value: '40+', label: 'students attended' },
          { value: '~$14.3M', label: 'raised by Track3D, an AI construction startup', note: 'the company’s funding' }
        ]
      },
      {
        id: 'second-meeting',
        short: 'Second meeting',
        title: 'Second meeting: 60+ attendees',
        date: 'November 2026',
        image: '/work/ridge-tank-meeting.webp',
        imageAlt: 'Students at a Ridge Tank meeting in the school media center',
        intro: 'Attendance grew to more than 60 at the second meeting, where teams pitched to student Sharks.',
        metrics: [
          { value: '60+', label: 'attendees' },
          { value: '~200', label: 'students reached or aware of Ridge Tank', note: 'estimate' }
        ]
      },
      {
        id: 'outreach',
        short: 'Sponsors & outreach',
        title: 'Funding Ridge Tank through business outreach',
        date: 'Oct 2026 – now',
        image: '/work/ridge-tank-hoodie-sponsors.webp',
        imageAlt: 'Ridge Tank poster thanking its hoodie sponsors',
        intro: 'I run Ridge Tank’s fundraising myself: about 1,600 businesses contacted and $1,500 raised so far.',
        metrics: [
          { value: '$1,500', label: 'raised, in the account' },
          { value: '~1,600', label: 'businesses contacted' },
          { value: '~111 hrs', label: 'of outreach logged or estimated' }
        ],
        details: [
          'Confirmed sponsors: Sylvan Learning, Lund Mortgage Team, Ramsey Auto Center and Breakthrough Smash Room.',
          'About 70 individuals contacted in addition to businesses.',
          'Outreach tracker: 1,306 unique organizations and 1,464 logged outreach records.',
          'Time: 86.1 hours logged in the tracker plus about 25 estimated offline hours.',
          'Built sponsorship packages and the outreach process behind them.'
        ],
        notes: ['Contacted is not the same as sponsored: four sponsors are confirmed so far.']
      },
      {
        id: 'speakers',
        short: 'Speakers',
        title: 'Founders in front of students',
        date: 'Oct 2026 – now',
        image: '/work/cousins-maine-lobster.webp',
        imageAlt: 'Cousins Maine Lobster co-founders with Barbara Corcoran from Shark Tank',
        intro: 'I bring real founders to Ridge Tank meetings so students hear from people who have built companies.',
        metrics: [{ value: '2', label: 'founders have spoken so far' }],
        details: [
          'Chaitanya NK, co-founder and CEO of Track3D (October 21).',
          'Sabin Lomac, co-founder of the Shark Tank-backed Cousins Maine Lobster (November 19).',
          'Derek Wright of Suntec Concrete is scheduled to speak; not yet held as of November 2026.',
          'Ongoing outreach to more speakers, judges and mentors.'
        ]
      },
      {
        id: 'press',
        short: 'Press',
        title: 'Covered by the Peoria Independent',
        date: 'Nov 27, 2026',
        image: '/work/press-peoria-independent.webp',
        imageAlt: 'Ridge Tank adviser Paul Hintz and Ridge Tank President Aditya Pittala, as pictured in the Peoria Independent',
        intro: '“‘Shark Tank’-style program taking off at Mountain Ridge High,” by Philip Haldiman.',
        details: [
          'Covers Ridge Tank’s growth, student leadership, business partnerships and fundraising.',
          'Includes quotes from me, adviser Paul Hintz and CTE staff member Shawna Kessler.'
        ],
        links: [{ label: 'Read the article', href: ARTICLE }]
      },
      {
        id: 'next',
        short: 'Demo Day & Finale',
        title: 'Next: Demo Day and the spring finale',
        date: 'Feb – spring 2027',
        status: 'planned',
        imageSlot: 3,
        intro: 'Teams pitch what they built at Demo Day in February, then at a full-day finale in the spring.',
        metrics: [
          { value: '~300', label: 'students and families expected at the finale', note: 'target' },
          { value: '$8,000', label: 'fundraising goal for the year', note: 'target' }
        ],
        notes: ['These are plans and targets, not completed results.']
      }
    ]
  },

  /* ───────────────────────── 02 Finance ───────────────────────── */
  {
    id: 'finance',
    title: 'Finance & Investing',
    intro: 'Markets were my first obsession. The question changed from “what will go up?” to “how do I test an idea before trusting it?”',
    highlight: '~10,000 strategy configurations tested',
    milestones: [
      {
        id: 'age-9',
        short: 'First research',
        title: 'Started researching markets',
        date: 'Age 9',
        imageSlot: 4,
        intro: 'Began researching financial markets on my own and writing down what I noticed about how stocks move.'
      },
      {
        id: 'age-10',
        short: 'Paper trading',
        title: 'First trading research',
        date: 'Age 10',
        imageSlot: 5,
        intro: 'Logged about 30 stock-research entries, ran a simulated paper-trading exercise and joined the Stock Market Challenge.',
        metrics: [
          { value: '~30', label: 'documented research entries' },
          { value: '$1,000', label: 'starting capital', note: 'simulated' }
        ],
        details: ['This is where I moved from guessing where prices would go toward asking why markets move.'],
        notes: ['The $1,000 was simulated starting money, not real money or profit.']
      },
      {
        id: 'prediction-system',
        short: 'First ML system',
        title: 'A machine-learning market prediction system',
        date: 'Age 12–13',
        imageSlot: 6,
        intro: 'Built a Python system that learned from historical prices and 50+ technical indicators to predict market direction.',
        metrics: [
          { value: '50+', label: 'technical indicators' },
          { value: '~65%', label: 'directional accuracy', note: 'experimental testing' },
          { value: '~10,000', label: 'lines of code', note: 'reported' }
        ],
        details: [
          'Feature engineering on historical price data.',
          'Machine-learning prediction and classification.',
          'Rolling-window training and testing: train on one stretch of history, test on the next stretch the model has never seen.',
          'Studied where the model was reliable and where it broke down.'
        ],
        notes: ['Accuracy was measured in experiments on past data. It is not live trading performance.']
      },
      {
        id: 'strategy-research',
        short: 'Strategy research',
        title: 'Strategy research and optimization',
        date: '2025–26',
        imageSlot: 7,
        intro: 'Tested about 10,000 strategy configurations to see which indicator combinations and entry and exit rules actually held up.',
        metrics: [
          { value: '~10,000', label: 'strategy configurations' },
          { value: '13', label: 'tickers researched', note: 'Team 2' }
        ],
        details: [
          'Tested combinations of technical indicators and entry and exit conditions.',
          'Parameter optimization, including genetic algorithms that “evolve” better settings over generations.',
          'Compared how strategies behaved across different historical periods.',
          'Studied risk management, execution and portfolio construction.'
        ],
        notes: [
          'Configurations were evaluated many times over. Repeated evaluation runs (about a million logged) are not a million unique models.',
          'Backtest outputs are simulated, never real money earned.'
        ]
      },
      {
        id: 'vajra',
        short: 'Vajra',
        title: 'Vajra, a LightGBM research model',
        imageSlot: 8,
        intro: 'Built Vajra to study how a model’s size and structure relate to how well it predicts markets.',
        metrics: [
          { value: '~350', label: 'decision trees' },
          { value: '1,000s', label: 'of nodes' },
          { value: 'Dozens', label: 'of candidate features' }
        ],
        details: [
          'Explored model structure, feature behavior and which relationships the model actually relies on.',
          'Visualized the model’s structure in Obsidian to see how the trees branch.'
        ]
      },
      {
        id: 'etf-data',
        short: 'ETF data research',
        title: 'Five-minute data research on SPY, QQQ and IWM',
        date: '2026',
        imageSlot: 9,
        intro: 'Built a data pipeline for years of five-minute ETF prices so I could test strategies without fooling myself.',
        metrics: [
          { value: '458,000+', label: 'five-minute rows per ETF', note: 'per project records' },
          { value: '3', label: 'ETFs: SPY, QQQ, IWM' },
          { value: '829', label: 'historical trades analyzed' }
        ],
        details: [
          'Data cleaning, feature engineering and validation.',
          'Research into look-ahead bias (accidentally using future data), overfitting, slippage and execution timing.',
          'Studied exit logic, transaction costs, position sizing and risk.'
        ],
        notes: ['Historical trades are backtests, not live results.']
      },
      {
        id: 'vixvin',
        short: 'VixVin',
        title: 'VixVin: automated trading infrastructure',
        date: '2026',
        status: 'in-progress',
        imageSlot: 10,
        intro: 'Building a system that reads trade signals from Discord, manages open positions and enforces risk rules automatically.',
        metrics: [
          { value: '5,000+', label: 'lines of code', note: 'reported' },
          { value: '3', label: 'position-scaling modes' },
          { value: '10s', label: 'price-check interval' }
        ],
        details: [
          'Discord-based signal interpretation (the VIXVIN_BOT and discord-watcher components).',
          'Market-data integration, monitoring and automation.',
          'Researched broker integrations.',
          'A “Levels” system scales out of positions in stages: driven by alert messages, by profit tiers, or both.',
          'A price monitor applies a stop-loss floor and an optional take-profit ceiling.',
          'Studies how signal generation, execution and portfolio risk affect each other.'
        ],
        notes: ['Still in development. New order features are paper-traded before any live use, and no trading results are claimed.']
      },
      {
        id: 'pine-script',
        short: 'TradingView indicator',
        title: 'A TradingView indicator that doesn’t repaint',
        date: '2026',
        imageSlot: 11,
        intro: 'Extended an indicator in Pine Script v6 so its signals stay consistent and trustworthy on any chart.',
        metrics: [{ value: 'v6', label: 'Pine Script' }],
        details: [
          'Timeframe lock: signals are calculated on a chosen timeframe, such as 15 minutes, and stay the same when you view other timeframes.',
          'Used request.security() with a dedicated signal function and lookahead turned off, so no future data leaks in.',
          'Prevents repainting, where an indicator quietly rewrites its past signals and looks more accurate than it was.',
          'Added duplicate-label prevention.'
        ]
      },
      {
        id: 'options-research',
        short: 'Options & execution',
        title: 'Options and execution research',
        imageSlot: 12,
        intro: 'Researched how an options signal for SPY, QQQ or IWM turns into a real trade: finding the contract, pricing it and timing it.',
        metrics: [
          { value: '10,000', label: 'Monte Carlo simulations in one experiment', note: 'per project records' },
          { value: '3', label: 'ETFs: SPY, QQQ, IWM' }
        ],
        details: [
          'Options signal interpretation and Discord signal extraction.',
          'Timestamp handling and option-contract identification.',
          'E*TRADE market-data research and pricing workflows.',
          'TradingView monitoring.',
          'Automated trade-management concepts with risk caps and spread filtering.',
          'Research into execution windows and market conditions.'
        ],
        notes: ['Simulations measure ideas, not money made.']
      }
    ]
  },

  /* ───────────────────────── 03 Technology ───────────────────────── */
  {
    id: 'technology',
    title: 'Coding, AI & Technology',
    intro: 'The engineering behind my projects: data pipelines, machine learning, automation and the web.',
    highlight: 'Python, LightGBM, Pine Script, Next.js',
    milestones: [
      {
        id: 'first-programs',
        short: 'First programs',
        title: 'From Scratch to Python',
        date: 'Early on',
        imageSlot: 13,
        intro: 'Learned to code with Scratch, taught beginners, then moved to Python and building things that actually run.',
        details: [
          'Scratch taught me how programs think: events, loops and logic. Teaching it showed me that explaining something clearly is part of understanding it.',
          'Moving to Python meant building working systems instead of only finishing tutorials.'
        ]
      },
      {
        id: 'python-data',
        short: 'Python & data',
        title: 'Python data engineering',
        date: 'Age 12–13',
        imageSlot: 14,
        intro: 'Wrote the plumbing behind my market research: getting price history, cleaning it and turning it into features a model can learn from.',
        metrics: [
          { value: '50+', label: 'indicators calculated' },
          { value: '~10,000', label: 'lines in the prediction system', note: 'reported' }
        ],
        details: [
          'Historical data acquisition and cleaning.',
          'Preprocessing, feature engineering and technical indicator calculations.',
          'Rolling-window testing, model training and evaluation.',
          'Infrastructure to evaluate strategies at scale.'
        ]
      },
      {
        id: 'ml',
        short: 'Machine learning',
        title: 'Machine learning with LightGBM',
        imageSlot: 15,
        intro: 'Built Vajra, a LightGBM model (hundreds of decision trees whose answers add up), and mapped its structure to understand it.',
        metrics: [
          { value: '~350', label: 'trees' },
          { value: '1,000s', label: 'of nodes' }
        ],
        details: [
          'Candidate feature exploration: which inputs actually help.',
          'Visualized the model structure in Obsidian.',
          'Experiments on prediction reliability and model validation.'
        ]
      },
      {
        id: 'vixvin-engineering',
        short: 'VixVin engineering',
        title: 'VixVin: an AI pipeline for trade signals',
        date: '2026',
        status: 'in-progress',
        imageSlot: 16,
        intro: 'A Chrome extension and automation system that reads trade alerts in Discord, uses AI to understand them and turns them into structured orders.',
        metrics: [
          { value: '~0.8s', label: 'per message on the fast model' },
          { value: '2', label: 'AI models in the ladder, plus a fallback' },
          { value: '5,000+', label: 'lines across the system', note: 'reported' }
        ],
        details: [
          'A “model ladder”: a fast Gemini model reads every message first, and a stronger, slower one is used only when needed.',
          'Migrated the engine from Groq to Gemini’s native API after the compatibility endpoint kept hanging.',
          'Discord integration, signal extraction, market-data integrations and broker-related workflows.',
          'Trade monitoring, automation and risk-management systems.',
          'A dashboard to test connections and change settings without editing code.'
        ],
        notes: ['Built with AI-assisted coding. Still in development and being tested.']
      },
      {
        id: 'pine-engineering',
        short: 'Pine Script',
        title: 'Pine Script engineering',
        date: '2026',
        imageSlot: 17,
        intro: 'Engineered a timeframe lock so an indicator calculates on one timeframe and shows the same signals everywhere.',
        details: [
          'Pine Script v6 with request.security() and a dedicated signal function.',
          'Lookahead off and repainting prevention, so past signals never change after the fact.',
          'Duplicate-label handling.'
        ]
      },
      {
        id: 'ap-csp',
        short: 'AP CSP',
        title: 'AP Computer Science Principles',
        date: '2026–27',
        status: 'in-progress',
        imageSlot: 18,
        intro: 'Formal computer science coursework (data, algorithms and how the internet works) alongside my own projects.'
      },
      {
        id: 'ridge-tank-web',
        short: 'Ridge Tank website',
        title: 'Ridge Tank website and Academy',
        date: 'Oct – Nov 2026',
        imageSlot: 19,
        intro: 'Built and deployed Ridge Tank’s public website and its member Academy.',
        metrics: [{ value: '20', label: 'Academy levels' }],
        details: [
          'The site introduces the program, meetings and sponsors; the Academy guides teams through building a startup.',
          'Redesigned and relaunched on November 11, 2026.'
        ],
        links: [{ label: 'Visit the site', href: RIDGE_TANK_SITE }]
      },
      {
        id: 'this-site',
        short: 'This website',
        title: 'adityapittala.com',
        date: 'Nov 2026',
        imageSlot: 20,
        intro: 'This site, built in Next.js and TypeScript and deployed on Vercel.',
        details: [
          'Adapts open-source 21st.dev components into one design system with dark mode, a cursor spotlight, project folders and these interactive timelines.'
        ]
      }
    ]
  },

  /* ───────────────────────── 04 Education ───────────────────────── */
  {
    id: 'education',
    title: 'Education & Academic Achievement',
    intro: 'School is where curiosity turns into discipline.',
    highlight: '4.42 weighted GPA, top 5% three times',
    milestones: [
      {
        id: 'elementary',
        short: 'Elementary',
        title: 'Fifth-grade recognitions',
        date: 'Fifth grade',
        imageSlot: 21,
        intro: 'Earned three fifth-grade recognitions in different areas, plus a science award.',
        metrics: [
          { value: '3', label: 'fifth-grade recognitions' },
          { value: '1', label: 'science award' }
        ]
      },
      {
        id: 'middle-school',
        short: 'Middle school',
        title: 'Biology award',
        date: 'Middle school',
        imageSlot: 22,
        intro: 'Won a biology award and earned academic recognition.'
      },
      {
        id: 'basis',
        short: 'BASIS Peoria',
        title: 'BASIS Peoria',
        date: 'Before Mountain Ridge',
        imageSlot: 23,
        intro: 'Attended BASIS Peoria, an academically rigorous school, before transferring to Mountain Ridge High School.'
      },
      {
        id: 'freshman',
        short: 'Freshman year',
        title: 'Freshman year at Mountain Ridge',
        date: '2025–26',
        image: '/work/fbla-nationals.webp',
        imageAlt: 'The main stage at the FBLA National Leadership Conference',
        intro: 'Took accelerated college-level Economics and qualified for both FBLA Nationals and DECA States.',
        metrics: [
          { value: '~97%', label: 'in accelerated college-level Economics' },
          { value: 'Nationals', label: 'FBLA qualifier' },
          { value: 'States', label: 'DECA qualifier' }
        ],
        details: [
          'Economics combined Microeconomics and Macroeconomics in one year.',
          'Took part in the Stock Market Challenge.',
          'Placed at FBLA Arizona States and completed all four FBLA Business Achievement Award levels.',
          'Named Hardest Working Freshman by Ridge DECA, 2025–26.'
        ]
      },
      {
        id: 'sophomore',
        short: 'Sophomore year',
        title: 'Sophomore year',
        date: '2026–27',
        status: 'in-progress',
        imageSlot: 24,
        intro: 'Gifted and advanced coursework, including AP Computer Science Principles.',
        metrics: [
          { value: '4.42', label: 'weighted GPA' },
          { value: 'Top 5%', label: 'class ranking, three times' },
          { value: 'Top 15%', label: 'class ranking, multiple times' }
        ],
        details: ['Continued in FBLA and was named FBLA Member of the Month in November 2026.']
      },
      {
        id: 'beyond-class',
        short: 'Tri-M & MYAC',
        title: 'Beyond the classroom',
        imageSlot: 25,
        intro: 'Jr. Tri-M Music Honor Society as a violinist, and Glendale’s Mayor’s Youth Advisory Commission.'
      }
    ]
  },

  /* ───────────────────────── 05 Leadership ───────────────────────── */
  {
    id: 'leadership',
    title: 'Leadership, Community & Impact',
    intro: 'The work I care most about is the kind that gives other people a stage.',
    highlight: 'Founder of Ridge Tank',
    milestones: [
      {
        id: 'tri-m',
        short: 'Jr. Tri-M',
        title: 'Jr. Tri-M Music Honor Society',
        date: 'Before high school',
        imageSlot: 26,
        intro: 'A member of Jr. Tri-M, the junior music honor society, as a violinist.'
      },
      {
        id: 'myac',
        short: 'Glendale MYAC',
        title: 'Glendale Mayor’s Youth Advisory Commission',
        date: 'Aug 2026',
        image: '/work/myac-lact-flag.webp',
        imageAlt: 'Aditya carrying the American flag into the League of Arizona Cities and Towns conference',
        intro: 'Represented MYAC at the League of Arizona Cities and Towns conference and helped carry the flag in the opening procession.',
        details: ['MYAC is Glendale’s youth commission for civic engagement.']
      },
      {
        id: 'fbla-leadership',
        short: 'FBLA',
        title: 'FBLA Member of the Month',
        date: 'Nov 2026',
        image: '/work/ridge-tank-thank-you-fbla.webp',
        imageAlt: 'Ridge Tank poster thanking the Mountain Ridge FBLA chapter for giving Ridge Tank a home',
        intro: 'Named Member of the Month by the Mountain Ridge FBLA chapter, where I built Ridge Tank.',
        metrics: [{ value: '4 of 4', label: 'Business Achievement Award levels' }],
        details: ['Developed Ridge Tank inside the FBLA chapter’s structure and contribute to the chapter community.']
      },
      {
        id: 'ridge-tank-leadership',
        short: 'Leading Ridge Tank',
        title: 'Leading Ridge Tank',
        date: 'Oct 2026 – now',
        imageSlot: 27,
        intro: 'Built a program where any Mountain Ridge student can walk in, develop a real business idea and pitch it.',
        metrics: [
          { value: '60+', label: 'students at the November meeting' },
          { value: '0', label: 'sign-up forms or grades to join' }
        ],
        details: [
          'Recruited speakers, entrepreneurs and mentors.',
          'Built sponsor and business relationships.',
          'Built the organization and programming: officer roles, student Sharks, the Academy and peer startup teams.'
        ]
      }
    ]
  }
]
