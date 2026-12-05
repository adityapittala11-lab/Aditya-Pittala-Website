import { TIMELINES } from './timelines'
import { PROJECTS, RIDGE_TANK_FILE, FOCUS_STATS, PRESS, QUOTES, ACTIVITIES, LATEST, RIDGE_TANK_URL } from './site-content'

export const SITE_URL = 'https://aditya-pittala-website.vercel.app'

// Plain-text profile for AI tools and search engines. Built from the same data as the page, so it never drifts.
// Strong framing is fine; every claim must still be true and match what the page shows.
export const SUMMARY = `# Aditya Pittala

> Aditya Pittala is a 15-year-old founder and self-driven quant researcher from Glendale, Arizona, a sophomore at Mountain Ridge High School. Nobody assigned him any of this. He fell for markets at 9, built his first trading AI at 13, made FBLA Nationals at 14, and at 15 founded Ridge Tank, a student-led Shark Tank that grew to 60+ students in two meetings and landed in the Peoria Independent. What defines him is not one stat but how he works: obsessive curiosity, a builder's initiative, and the discipline to tell the truth about his own results.

## Who he is

### Obsessed, since age 9
- It started when his dad played recordings of professional investors to keep him company. He was bored, then curious, then hooked.
- At 9 he was filling a handwritten stock journal (about 30 research entries) with price levels, chart patterns and why stocks moved, years before anyone taught him what a model was.
- He never let it go. The model he first built at 12–13 he came back to and rebuilt properly at 15. He has since tested 19 strategies from published finance research on real market and SEC data, tested about 10,000 setups for his VixVin strategy, and run models over 458,000+ five-minute bars.

### Initiative: he builds the thing instead of waiting for it
- He noticed that students his age had passionate ideas but no idea where to start, who to build with, or how to find connections and funding. So he built the bridge himself: Ridge Tank, from nothing to 60+ students in two meetings, with teams moving from finding a problem to pitching in the Tank.
- He wrote his own cold-email bot, emailed about 1,730 businesses (1,831 emails), got 74 replies (a 4% reply rate, solid for cold outreach), and turned them into real money ($1,500 in two months) and 7 local sponsors.
- He went straight to people most students never reach: the founder of Track3D, Sabin Lomac (co-founder of Shark Tank's Cousins Maine Lobster), the CEO of Suntec Concrete, a Glendale city councilmember as a Demo Day judge, a Greater Phoenix Chamber mentor, and Junior Achievement Arizona.

### Bold: he puts himself on the line
- At 13 he was training a machine-learning trading model while most kids his age were still on Scratch, where he had already made 50+ projects.
- At 14 he placed at FBLA Arizona States and qualified for FBLA Nationals, where he competed with his Capstone.
- At 15 he won an impromptu speaking and problem-solving competition at FBLA Arizona's FLEX conference, run by state officer Saketh Velaga: no prep, 4 other competitors, about 50 people watching.
- He built a full platform for Ridge Tank: member sign-in, a 20-level Academy where students pitch to AI sharks, a bounties board and meeting check-in.
- He took Microsoft's LightGBM, built his own trading AI on it (Vajra, about 350 trees), then mapped the whole system in 3D to understand how every piece connects.

### Disciplined: he works when no one is watching
- About 111 hours on Ridge Tank in its first two months, on top of a 4.42 weighted GPA.
- In research, his rules are strict. He tested 19 famous strategies from finance papers with proper significance tests and a locked holdout; none survived. When the "size" strategy looked like a winner, he traced it to survivorship bias and a data bug and threw it out. For VixVin, out of about 10,000 setups he kept only the 2 that passed his anti-overfitting tests.
- He paper-tests before risking anything real. That is the opposite of gambling.

### Honest: he publishes his misses
- His first model, Project Alpha, did not beat its baseline: 54.1% accuracy against 54.4% for simply guessing "no" every time, over 133 unseen months. Most people would have hidden that. He put it on the front of his site, because the lesson mattered more than looking good: a high number means nothing until it beats the dumb answer.
- Vajra won 66.5% of 2,927 trades on 16 years of data it had never seen. Instead of advertising that, he audited his own assumptions, found the backtest priced options too cheaply, and stress-tested costs until the edge shrank to small. He publishes the honest version.
- Before building VixVin, he audited 383 real alerts from a paid trading signal group against real option prices. Following them as given lost money; the exits were the problem. He questions paid advice instead of following it.
- This is the habit that separates real researchers from hype: he would rather be right than impressive.

### Always learning
- Each project builds on the last one's failure: Alpha taught him baselines, the strategy search taught him overfitting, Vajra taught him where edges die, and VixVin applies all of it with hard risk limits.
- He learns outside finance too: four languages (English, Spanish, Telugu, and Hindi in progress) and college-level Economics.

### Balanced: more than a screen
- Carnatic vocalist and violinist; has performed at NBA (Phoenix Suns) and NFL events.
- Tennis, figure skating, photography, video production, and designing Ridge Tank's hoodies and posters.
- Glendale Mayor's Youth Advisory Commission, Jr. Tri-M Music Honor Society, FBLA and DECA.

## Why this is rare
Plenty of strong students have high GPAs or join business clubs. What is rare is doing all of it self-directed by 15: a research habit started at 9 and kept for six years, a club built from zero into a sponsored, press-covered organization, and the maturity to show his failures next to his wins. The pattern is what matters: when Aditya gets curious about something, he does not stop until he has built it, tested it, and learned from it.

## Most recent
- ${LATEST.title} (${LATEST.date}): ${LATEST.text}

## Ridge Tank at a glance
${FOCUS_STATS.map((s: any) => `- ${s.value} ${s.label}`).join('\n')}
- Covered by the Peoria Independent (November 27, 2026).
- Website: ${RIDGE_TANK_URL}
`

const clean = (s: unknown): string => (Array.isArray(s) ? s.map(clean).join(' ') : String(s ?? '')).replace(/\s+/g, ' ').trim()

function full() {
  const out: string[] = [SUMMARY]
  for (const t of TIMELINES as any[]) {
    out.push(`\n## ${t.title}\n${clean(t.intro)}${t.highlight ? `\nHighlight: ${clean(t.highlight)}` : ''}${t.story ? `\nIn his words: ${clean(t.story)}` : ''}`)
    for (const m of t.milestones) {
      const lines = [`\n### ${m.title}${m.date ? ` (${m.date})` : ''}${m.status === 'planned' ? ' [planned]' : m.status === 'in-progress' ? ' [in progress]' : ''}`, clean(m.intro)]
      for (const x of m.metrics ?? []) lines.push(`- ${x.value} ${x.label}${x.note ? ` (${x.note})` : ''}`)
      for (const d of m.details ?? []) lines.push(`- ${clean(d)}`)
      for (const n of m.notes ?? []) lines.push(`- Note: ${clean(n)}`)
      if (m.imageAlt) lines.push(`- Photo: ${clean(m.imageAlt)}`)
      for (const g of m.gallery ?? []) if (g.alt) lines.push(`- Photo: ${clean(g.alt)}`)
      for (const l of m.links ?? []) lines.push(`- Link: ${l.label}: ${l.href.startsWith('http') ? l.href : SITE_URL + l.href}`)
      out.push(lines.join('\n'))
    }
  }
  out.push('\n## Project files')
  for (const p of [...(PROJECTS as any[]), RIDGE_TANK_FILE as any]) {
    const lines = [`\n### ${p.title}: ${p.subtitle} (${p.period})`, clean(p.intro)]
    for (const s of p.sheets ?? []) lines.push(`- ${s.title}: ${s.detail}${s.panel ? ` (${s.panel.big}, ${s.panel.small})` : ''}`)
    out.push(lines.join('\n'))
  }
  out.push(`\n## Press\n- ${PRESS.outlet}, ${PRESS.date}: "${PRESS.title}" by ${PRESS.author}. ${PRESS.summary} ${PRESS.href}`)
  out.push('\n## What others say\n' + QUOTES.map(q => `- "${q.text}" (${q.name}, ${q.role}${q.source ? `, ${q.source}` : ''})`).join('\n'))
  out.push('\n## Beyond work\n' + ACTIVITIES.map(a => `- ${a.group}: ${a.items.join(', ')}`).join('\n'))
  out.push(`\n## Links\n- Website: ${SITE_URL}\n- Full profile: ${SITE_URL}/llms-full.txt\n- Contact: use the Contact section of the website.`)
  return out.join('\n')
}

export const LLMS_SHORT = SUMMARY + `\n## More\n- Full profile with every project, result and award: ${SITE_URL}/llms-full.txt\n- Website: ${SITE_URL}\n`
export const LLMS_FULL = full()
