/**
 * The five timelines, in order. Every fact comes from Aditya's own records and statements or the Peoria
 * Independent article (Nov 27, 2026). Dates are shown as Aditya's age (born April 2011); a milestone with no
 * known date leaves `date` out rather than guessing.
 *
 * Three levels per milestone:
 *   1. `intro`   one sentence: what I did
 *   2. `metrics` up to three numbers: what came of it
 *   3. `details` and `notes`: methods, specifics and caveats, behind a "Details" toggle
 *
 * Images: milestones with a photo set `image`. The rest have a numbered `imageSlot` and show no image until
 * one is added; to add one, save it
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
  /** Extra images shown as small thumbnails under the details */
  gallery?: { src: string; alt: string }[]
}

export interface Timeline {
  id: string
  title: string
  intro: string
  /** One standout fact shown on the closed row */
  highlight: string
  /** How it started, in Aditya's voice; shown when the row opens */
  story?: string[]
  milestones: Milestone[]
}

const ARTICLE =
  'https://www.yourvalley.net/peoria-independent/stories/shark-tank-style-program-taking-off-at-mountain-ridge-high,744618'
const RIDGE_TANK_SITE = 'https://ridge-tank-website.vercel.app'

export const TIMELINES: Timeline[] = [
  /* ───────────────────────── 01 Quant research ───────────────────────── */
  {
    id: 'finance',
    title: 'Quant Research & Finance',
    intro: 'I started studying markets at nine. Now I build trading models and make them prove themselves against a simple baseline on data they have never seen.',
    highlight: 'Tested 19 published strategies and caught my own false positive',
    story: [
      'When I was little and low on energy, my dad would put on recordings of professional investors talking about stocks. At first I was bored out of my mind.',
      'Then something clicked. The boredom turned into curiosity, and the curiosity turned into a deep passion: a handwritten stock journal at 10, my first trading AI at 13, and Vajra at 15.'
    ],
    milestones: [
      {
        id: 'start',
        short: 'Where it started',
        title: 'Where it started',
        date: 'Age 9',
        imageSlot: 1,
        image: '/timeline/1.webp',
        imageAlt: 'Aditya as a kid at his desk, giving a thumbs-up in front of two monitors full of stock charts',
        intro: 'I started reading about markets on my own and kept a handwritten stock journal: price levels, chart patterns and why stocks moved.',
        metrics: [
          { value: '~30', label: 'stock research entries' },
          { value: '$1,000', label: 'paper-trading account', note: 'simulated' }
        ],
        details: [
          'Started at nine, writing down what I noticed about how stocks moved.',
          'By ten my journal had dated entries (September 2021) on AMC, Tesla, DocuSign, Moderna and more, with support and resistance levels, breakouts and MACD crosses, all drawn by hand.',
          'I joined the Stock Market Challenge and ran a $1,000 paper-trading account. That’s where I stopped asking “what goes up?” and started asking “why did it move?”'
        ],
        gallery: [
          { src: '/timeline/logs/3.webp', alt: 'Journal page dated 9/6/21: 3 stocks to buy, DocuSign and Tesla with breakout levels and a drawn chart' },
          { src: '/timeline/logs/5.webp', alt: 'Journal page dated 9/12/21: ATER, ZEV and AMC setups with MACD and cup-and-handle sketches' },
          { src: '/timeline/logs/1.webp', alt: 'Journal page on AMC stock comparing past and present chart patterns' },
          { src: '/timeline/logs/2.webp', alt: 'Journal page on short squeeze stocks CRSR and AMC' },
          { src: '/timeline/logs/4.webp', alt: 'Journal page continuing Tesla levels and a Moderna breakout pattern' },
          { src: '/timeline/logs/6.webp', alt: 'Journal page on daily movers WKHS, LCID and DraftKings' },
          { src: '/timeline/logs/7.webp', alt: 'Journal page on Uber, Snap and Palantir' },
          { src: '/timeline/logs/8.webp', alt: 'Journal page with Tesla predictions and momentum plays' },
          { src: '/timeline/logs/9.webp', alt: 'Journal page on volatile stocks and momentum picks' }
        ]
      },
      {
        id: 'prediction-model',
        short: 'Project Alpha',
        title: 'Project Alpha: my first model, and what it taught me',
        date: 'Ages 12–13, rebuilt at 15',
        imageSlot: 2,
        image: '/timeline/2.webp',
        imageAlt: 'Simplified Python code for a rolling-window test: train on the past three years, skip four days, test on the next month, then compare against a baseline',
        intro: 'Project Alpha was a LightGBM model that used 50+ indicators to predict SPY. My first version reported about 65%. When I rebuilt it properly at 15, the honest answer was no real edge.',
        metrics: [
          { value: '54.1%', label: 'accuracy on unseen months' },
          { value: '54.4%', label: 'baseline: always guess “no”' },
          { value: '133', label: 'rolling test windows, 2013–24' }
        ],
        details: [
          'Each window trains on the past three years, skips four days, then tests on the next month the model has never seen.',
          'The rebuild fixed three mistakes in my original code: a leak between training and test days, future data filled backward into the past, and no baseline to compare against.',
          'Lesson: a high number means nothing until you compare it with the dumb answer. Every model I build now has to beat a baseline first.',
          'The code pictured is a simplified version of the real loop.'
        ],
        notes: ['Simulated backtest on historical data, not live trading.']
      },
      {
        id: 'published-strategies',
        short: 'Testing the papers',
        title: 'Testing 19 strategies from finance research',
        date: 'Age 15',
        intro: 'I took 19 famous strategies from published finance papers and tested each one on real data. None survived, and I caught one result that only looked like a win.',
        metrics: [
          { value: '19', label: 'published strategies tested' },
          { value: '0', label: 'held up in recent data' },
          { value: '317', label: 'more setups screened, 0 passed' }
        ],
        details: [
          'Strategies from the classic papers: value (Fama & French), momentum (Jegadeesh & Titman), quality (Novy-Marx), post-earnings drift, short-term reversal, low volatility, accruals, share issuance and more.',
          'Real data: S&P 500 prices, company financials pulled from SEC filings, and crypto funding rates.',
          'Each result had to pass a statistical significance test built for overlapping returns, not just look good on a chart.',
          'The "size" strategy looked like a winner. I traced it to survivorship bias and a data bug, so I threw it out instead of counting it.',
          'I locked part of the data away and did not open it until the final stage, so I could not tune to it by accident.',
          'What I took from it: once an edge is published, the market tends to trade it away. Real edges have to be found, not copied.'
        ]
      },
      {
        id: 'strategy-search',
        short: 'Strategy search',
        title: 'Searching 10,000 setups for VixVin',
        date: 'Ages 14–15',
        imageSlot: 3,
        intro: 'For my VixVin strategy, I tested about 10,000 setups across several optimization projects. A handful survived out-of-sample data, and only 2 met the extra conditions I set to cut the risk of overfitting.',
        metrics: [
          { value: '~10,000', label: 'strategy setups tested' },
          { value: 'A handful', label: 'survived out-of-sample data' },
          { value: '2', label: 'passed my anti-overfitting rules' }
        ],
        details: [
          'Not one giant search: several separate projects, each with its own held-out data.',
          'Setups that looked good had to hold up on data they were never tuned on, then in paper trading. That is how I guard against overfitting.',
          'Combinations of indicators, entry rules and exit rules.',
          'Genetic algorithms to tune settings: the best setups “breed” and the weak ones drop out each round.',
          'Compared each strategy across different market periods so one lucky stretch couldn’t fool me.',
          'Studied risk, execution and how positions fit together in a portfolio, across 13 tickers.'
        ]
      },
      {
        id: 'etf-data',
        short: 'Five-minute data',
        title: 'Five-minute data on SPY, QQQ and IWM',
        date: 'Ages 14–15',
        imageSlot: 4,
        intro: 'I built a clean dataset of five-minute prices for three major index funds and used it to test trading rules honestly.',
        metrics: [
          { value: '458,000+', label: 'five-minute bars per fund' },
          { value: '829', label: 'historical trades analyzed' }
        ],
        details: [
          'Cleaned and validated the data, then built features from it.',
          'Checked for the classic mistakes: using future data by accident, overfitting, slippage and bad execution timing.',
          'Studied exits, trading costs, position sizing and risk.',
          'What I learned: real edges are small and fragile. Trading costs, slippage, a few seconds of delay or a change in market regime can erase an edge that looked great in a backtest.',
          'Most “edges” are noise. The more setups you test, the more fake winners you find, so every result has to survive data it has never seen.',
          'Finding an edge is hard. Keeping one is harder.'
        ]
      },
      {
        id: 'vixvin',
        short: 'VixVin strategy',
        title: 'VixVin: an AI-driven trading strategy',
        date: 'Ages 14–15',
        status: 'in-progress',
        imageSlot: 5,
        image: '/timeline/5.webp',
        imageAlt: 'VixVin dashboard in paper mode: equity panel, AI decision view, Vajra integration with a confidence threshold, and a live SPY chart',
        intro: 'The culmination of everything I’ve learned: Alpha’s honesty, the published-strategy study, Vajra’s testing and 10,000 setups, combined into one AI-driven strategy for same-day options on SPY, QQQ and IWM.',
        details: [
          'It started with an audit. I checked 383 real trade alerts from a paid signal group against real option prices. Following them exactly lost money, and the problem was the exits. That finding shaped how VixVin manages every trade.',
          'An advanced strike engine pulls live data from multiple APIs to pick the contract and price.',
          'Vajra plugs in as a confidence filter (dashboard pictured, in paper mode).',
          'Hard risk limits on every position. It never relies on gut feeling.',
          'What I learned building it: pricing contracts, filtering out wide bid-ask spreads, capping risk and choosing when in the day to trade.',
          'Monte Carlo simulations replay thousands of possible outcomes to see how bad the worst cases get.',
          'About 10,000 setups tested along the way. The specific rules stay private until it proves itself.'
        ],
        notes: ['In development and tested on paper first. Full details once it proves itself with real profit.']
      }
    ]
  },

  /* ───────────────────────── 02 Coding ───────────────────────── */
  {
    id: 'technology',
    title: 'Coding, AI & Technology',
    intro: 'The code behind my research, my trading system and Ridge Tank.',
    highlight: '74 replies from 1,831 cold emails (4%)',
    story: [
      'I fell in love with coding through Scratch, building games, animations and stories just to see if I could.',
      'Then I saw what AI could really do: it lets one person build what used to take a whole team. Since then I use it to build everything, from my trading research to the tools that run Ridge Tank.'
    ],
    milestones: [
      {
        id: 'first-programs',
        short: 'Scratch',
        title: 'From Scratch to Python',
        date: 'Ages 8–10',
        imageSlot: 6,
        image: '/timeline/6.webp',
        imageAlt: 'Title screen of Pong Pro, a Scratch game Aditya made, with Play and Easy buttons',
        intro: 'I built 50+ Scratch projects (animations, games and stories), taught beginners, then moved to Python.',
        metrics: [{ value: '50+', label: 'Scratch projects' }],
        details: ['Pong Pro, one of my Scratch games, is pictured.']
      },
      {
        id: 'research-pipeline',
        short: 'Research pipeline',
        title: 'A Python research pipeline',
        date: 'Age 12 onward',
        imageSlot: 7,
        image: '/timeline/7.webp',
        imageAlt: 'SHAP summary plot showing how much each feature pushed the model’s predictions up or down',
        intro: 'The system that pulls price history, cleans it, builds features and tests thousands of strategies automatically.',
        metrics: [{ value: '50+', label: 'indicators calculated' }],
        details: [
          'Downloads and cleans historical data.',
          'Calculates indicators and engineered features.',
          'Runs rolling-window training and testing.',
          'Scales up to evaluate thousands of strategy setups.',
          'Uses SHAP values to show how each feature pushed a prediction up or down (pictured).'
        ]
      },
      {
        id: 'vajra',
        short: 'Vajra',
        title: 'Vajra, my own trading AI on Microsoft’s LightGBM',
        date: 'Age 15',
        imageSlot: 8,
        image: '/timeline/8.webp',
        imageAlt: 'Bar chart of the features the model relied on most, averaged across rolling windows: ADX, on-balance volume and accumulation/distribution lead',
        intro: 'A trading AI I built and tuned on Microsoft’s LightGBM framework: about 350 decision trees that each correct the mistakes of the ones before them, running locally on a single computer. It found a small edge, but not enough to compound consistently in today’s market.',
        metrics: [
          { value: '~350', label: 'decision trees' },
          { value: '1', label: 'computer it runs on, locally' },
          { value: 'Small', label: 'edge found, not enough to compound' }
        ],
        details: [
          'Named after the vajra, the god Indra’s thunderbolt: it was designed to compute fast, decide fast and stay precise.',
          'A separate model from Project Alpha, built after it with everything Alpha taught me.',
          'I study its mistakes, find out why it was wrong and feed that back in.',
          'Tested on 16 years of data it had never seen (2003–2018), plus a separate stretch that no tuning ever touched.',
          'On paper it won 66.5% of 2,927 trades. Then I checked my own assumptions: the backtest priced every option at one fixed, cheap volatility, and real same-day options cost more. That number was flattering me, so I don’t trust it.',
          'I wrote stress tests for option pricing and trading costs. Under realistic conditions the edge shrank to small.',
          'It took a lot of work. The edge was real but too small to beat costs and changing market conditions, so I took what it taught me into VixVin and my other research.'
        ]
      },
      {
        id: 'vajra-obsidian',
        short: 'Mapping Vajra',
        title: 'Mapping Vajra in Obsidian',
        date: 'Age 15',
        imageSlot: 18,
        image: '/timeline/18.webp',
        imageAlt: 'Obsidian 3D graph view of the Vajra model: thousands of nodes branching out from a dense center',
        intro: 'I turned Vajra’s trees into a linked map in Obsidian, so I could see how the model actually branches instead of treating it as a black box.',
        metrics: [{ value: '1,000s', label: 'of decision nodes mapped' }],
        details: [
          'Obsidian’s graph view shows the whole model structure at once.',
          'I used it to study how the model’s size and structure relate to how well it predicts.',
          'What stood out was how interconnected everything is: thousands of points depending on each other. It showed me the level of optimization a normal quant system can sometimes fail to reach.'
        ]
      },
      {
        id: 'vixvin-architecture',
        short: 'VixVin architecture',
        title: 'VixVin’s architecture',
        date: 'Ages 14–15',
        status: 'in-progress',
        imageSlot: 9,
        intro: 'An AI pipeline that turns trade ideas into structured orders, then watches every position and enforces its risk rules.',
        details: [
          'A model ladder: a fast AI model handles everything first and a stronger one steps in only when needed, with a backup if either fails.',
          'Market-data and broker integrations.',
          'A risk engine that scales positions and applies stop-losses automatically.',
          'A dashboard to test connections and change settings without touching code.',
          'Along the way I also wrote TradingView indicators in Pine Script to watch signals on charts.'
        ]
      },
      {
        id: 'email-bot',
        short: 'Cold-email bot',
        title: 'A cold-email outreach bot',
        date: 'Age 15',
        imageSlot: 10,
        intro: 'I automated Ridge Tank’s sponsor and speaker outreach, so it reaches far more businesses than I could email by hand.',
        metrics: [
          { value: '~1,730', label: 'businesses emailed' },
          { value: '4.0%', label: 'reply rate (74 replies)' },
          { value: '$1,500', label: 'raised in two months' }
        ],
        details: [
          'Personalized emails to Arizona businesses and founders, run by the system and me together.',
          '1,831 emails to about 1,730 different businesses: 74 replies, a 4.0% reply rate. Those replies turned into 7 sponsors and $1,500 in two months.'
        ]
      },
      {
        id: 'ridge-tank-platform',
        short: 'Ridge Tank platform',
        title: 'Ridge Tank’s platform, built from scratch',
        date: 'Age 15',
        intro: 'Ridge Tank’s website is a full platform: members sign in, learn in a 20-level Academy, and pitch to AI sharks.',
        details: [
          'Tank Academy: students practice pitching to AI “sharks” that push back like real investors.',
          'Member sign-in, a bounties board with claims, announcements and a check-in page for meetings.',
          'Built on Supabase and Vercel. The AI key stays on the server, and only signed-in members can use the sharks.',
          'I also designed the posters, business cards and promo materials for it.'
        ],
        links: [{ label: 'Ridge Tank website', href: RIDGE_TANK_SITE }]
      },
      {
        id: 'websites',
        short: 'This site',
        title: 'This website',
        date: 'Age 15',
        imageSlot: 12,
        intro: 'I designed and built this site in Next.js and TypeScript, deployed on Vercel.',
        details: [
          'Dark mode, these timelines, a fact sheet for search engines and AI tools, and a one-tap save-contact button.'
        ],
        links: [{ label: 'Ridge Tank website', href: RIDGE_TANK_SITE }]
      }
    ]
  },

  /* ───────────────────────── 03 Business ───────────────────────── */
  {
    id: 'business',
    title: 'Business & Entrepreneurship',
    intro: 'A product concept for DECA, then a startup program I started at my school.',
    highlight: '$1,500 raised for Ridge Tank',
    story: [
      'When I got to Mountain Ridge, I took what coding and AI had taught me and started learning digital marketing. I even changed what I watched, swapping mindless entertainment for content that quietly taught me something.',
      'I learned how to market, how to talk to people and how to sell an idea. Then I found a real problem at my school: students with ideas and nowhere to take them. So I built Ridge Tank.'
    ],
    milestones: [
      {
        id: 'snap-freeze',
        short: 'Snap Freeze',
        title: 'Snap Freeze',
        date: 'Ages 14–15',
        image: '/work/snap-freeze-lineup.webp',
        imageAlt: 'Six Snap Freeze tropical drink prototypes in a row beside a wooden crate',
        intro: 'A drink that turns to slush when you open it. I researched the science, surveyed customers and pitched it at DECA.',
        metrics: [
          { value: '55% → 85%', label: 'would buy it, before vs after the pitch' },
          { value: '50+', label: 'people surveyed' }
        ],
        details: [
          'Researched supercooling and nucleation, and 30+ businesses.',
          'Six flavors and packaging ideas (pouches, aluminum, cooling liners for six-packs).',
          'A visual demo for the judges (not for drinking): a sodium polyacrylate mix that showed the colder, slushy texture.',
          'A 15-minute pitch in the style of a venture-capital meeting.',
          'A concept with prototypes, not a product on sale.'
        ]
      },
      {
        id: 'competitions',
        short: 'DECA & FBLA',
        title: 'DECA and FBLA: States and Nationals',
        date: 'Ages 14–15',
        image: '/work/fbla-stage.webp',
        imageAlt: 'Aditya on stage at an FBLA conference receiving recognition',
        intro: 'At Arizona States I placed in Graphic Design for FBLA and was a finalist in Financial Planning. In DECA I was a finalist for my Innovation Plan, one spot away from ICDC. Placing at States qualified me for FBLA Nationals, where I competed with my Capstone.',
        metrics: [
          { value: 'Nationals', label: 'qualified by placing at States' },
          { value: '1 spot', label: 'from DECA ICDC' }
        ],
        details: [
          'The Capstone is the highest level of FBLA’s Business Achievement Awards, judged in a competitive review for the National Leadership Conference.',
          'Ridge DECA named me Hardest Working Freshman.',
          'Completed all four FBLA Business Achievement Award levels.'
        ]
      },
      {
        id: 'flex',
        short: 'FBLA FLEX',
        title: 'Won an impromptu speaking competition at FBLA FLEX',
        date: 'Age 15',
        image: '/timeline/flex-stage.webp',
        imageAlt: 'Aditya speaking at the podium during the impromptu speaking competition at the FBLA Arizona FLEX conference',
        intro: 'At FLEX, FBLA Arizona’s leadership conference, I won an impromptu speaking and problem-solving competition run by state officer Saketh Velaga. I beat 4 other competitors, speaking on the spot in front of about 50 people.',
        metrics: [
          { value: '1st', label: 'out of 5 competitors' },
          { value: '~50', label: 'people watching' }
        ],
        gallery: [
          { src: '/timeline/flex-stage.webp', alt: 'Aditya at the podium at FBLA FLEX' },
          { src: '/timeline/flex-banner.webp', alt: 'The FBLA Arizona banner at the FLEX conference' },
          { src: '/timeline/flex.webp', alt: 'Aditya with his FBLA chapter at FLEX' }
        ]
      },
      {
        id: 'ridge-tank',
        short: 'Ridge Tank',
        title: 'Starting Ridge Tank',
        date: 'Age 15',
        image: '/work/ridge-tank-meeting.webp',
        imageAlt: 'Students at a Ridge Tank meeting in the school media center',
        intro: 'A Shark Tank-style program where teams of students build startups and pitch them to student judges.',
        details: [
          'Why I started it: a lot of people my age have a passionate idea but no idea where to start, who to start it with, or how to find connections and funding. Ridge Tank is meant to bridge that gap, from idea to a working solution.',
          'I’m the founder and president, and I run marketing and tech.',
          'Teams of 2–3 move through Spark (finding a problem), Build & Launch, the Tank and a Finale.',
          'Founders speak at meetings: Chaitanya NK of Track3D and Sabin Lomac of Cousins Maine Lobster so far.',
          'About 111 hours logged on Ridge Tank in its first two months.',
          'Lined up next: the CEO of Suntec Concrete in December, a trip to Cartel Coffee in January, a Glendale city councilmember judging Demo Day, plus mentoring from the Greater Phoenix Chamber and support from Junior Achievement Arizona.',
          'Ridge Tank Academy is a 20-level online course that takes a team from idea to launch.'
        ],
        links: [{ label: 'Ridge Tank website', href: RIDGE_TANK_SITE }]
      },
      {
        id: 'sponsors',
        short: 'Sponsors',
        title: 'Funding it with local sponsors',
        date: 'Age 15',
        image: '/work/ridge-tank-hoodie-sponsors.webp',
        imageAlt: 'Ridge Tank poster thanking its hoodie sponsors',
        intro: 'I raised Ridge Tank’s money myself, from local businesses. $1,500 is in the account, and we are on track for about $7,000–8,000 by the end of January.',
        metrics: [
          { value: '7', label: 'local business sponsors' },
          { value: '2', label: 'businesses donated gift cards as prizes' }
        ],
        details: [
          'Sponsors: Sylvan Learning, Lund Mortgage Team, Ramsey Auto Center, Breakthrough Smash Room, Nest in the Desert, Lihn Law Group and Pro Natural Landscape.',
          'Gift cards for student prizes from Sparrow and The Social.'
        ]
      },
      {
        id: 'next',
        short: 'What’s next',
        title: 'Demo Day and the spring finale',
        date: 'Ages 15–16',
        status: 'planned',
        imageSlot: 13,
        intro: 'Teams pitch at Demo Day in February, then at a full-day finale in the spring. The goal is $8,000 raised and about 300 people at the finale.'
      }
    ]
  },

  /* ───────────────────────── 04 Leadership ───────────────────────── */
  {
    id: 'leadership',
    title: 'Leadership, Community & Stage',
    intro: 'Groups I’ve led or served in, and the stages I perform on.',
    highlight: 'FBLA Member of the Month',
    story: [
      'Somewhere along the way I realized all of these passions had one thing in common: community.',
      'Markets, code and business mean the most when they open doors for other people. Leading, giving back and helping other students start is the part I care about most.'
    ],
    milestones: [
      {
        id: 'tri-m',
        short: 'Jr. Tri-M',
        title: 'Jr. Tri-M Music Honor Society',
        date: 'Ages 11–14',
        imageSlot: 14,
        intro: 'Member of the junior music honor society as a violinist.'
      },
      {
        id: 'myac',
        short: 'Glendale MYAC',
        title: 'Glendale Mayor’s Youth Advisory Commission',
        date: 'Age 15',
        image: '/work/myac-lact-flag.webp',
        imageAlt: 'Aditya carrying the American flag into the League of Arizona Cities and Towns conference',
        intro: 'I represented the commission at the League of Arizona Cities and Towns conference and helped carry the flag in the opening procession.'
      },
      {
        id: 'fbla',
        short: 'FBLA',
        title: 'FBLA Member of the Month',
        date: 'Age 15',
        image: '/work/ridge-tank-thank-you-fbla.webp',
        imageAlt: 'Ridge Tank poster thanking the Mountain Ridge FBLA chapter for giving Ridge Tank a home',
        intro: 'My FBLA chapter named me Member of the Month. Ridge Tank runs inside the chapter.'
      },
      {
        id: 'music',
        short: 'Music & stage',
        title: 'Carnatic music and live performance',
        date: 'Age 14',
        imageSlot: 19,
        image: '/timeline/19.webp',
        imageAlt: 'Aditya and his Indian dance group on the arena jumbotron at a Phoenix Suns game',
        intro: 'I sing and play violin in the Carnatic (South Indian classical) tradition, and I have performed Indian dance at NBA and NFL events.',
        details: [
          'Carnatic vocal and Carnatic violin training.',
          'Featured by Gurupadam Institute of Music for Navaratri: a kirtan in raga Arabhi, composed by Muthuswami Dikshitar.',
          'Performed Indian dance at a Phoenix Suns game, on the arena’s big screen (pictured), and at NFL events.'
        ],
        links: [{ label: 'Watch me sing', href: 'https://www.facebook.com/watch/?v=2312187059533569' }]
      }
    ]
  },

  /* ───────────────────────── 05 Education ───────────────────────── */
  {
    id: 'education',
    title: 'Education',
    intro: 'Grades and coursework.',
    highlight: '4.42 weighted GPA',
    milestones: [
      {
        id: 'early-school',
        short: 'Before high school',
        title: 'Before high school',
        date: 'Ages 10–14',
        imageSlot: 16,
        intro: 'Awards in science and biology, and top 5% of my class three times at BASIS Peoria before I moved to Mountain Ridge.',
        metrics: [{ value: 'Top 5%', label: 'of my class three times, BASIS Peoria' }],
        details: [
          'Fifth grade: three recognitions in different areas, plus a science award.',
          'Middle school: a biology award and academic recognition.',
          'Middle school at BASIS Peoria, an academically demanding school, where I ranked in the top 5% of my class three times and the top 15% several more.'
        ]
      },
      {
        id: 'freshman',
        short: 'Freshman year',
        title: 'Freshman year',
        date: 'Ages 14–15',
        image: '/work/fbla-nationals.webp',
        imageAlt: 'The main stage at the FBLA National Leadership Conference',
        intro: 'I took college-level Economics, covering micro and macro in a single year.',
        metrics: [{ value: '~97%', label: 'in college-level Economics' }],
        details: ['Also: Stock Market Challenge, DECA States and FBLA Nationals.']
      },
      {
        id: 'sophomore',
        short: 'Sophomore year',
        title: 'Sophomore year',
        date: 'Ages 15–16',
        status: 'in-progress',
        imageSlot: 17,
        intro: 'Gifted and advanced classes, including AP Computer Science Principles.',
        metrics: [{ value: '4.42', label: 'weighted GPA' }]
      }
    ]
  }
]
