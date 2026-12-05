import { TIMELINES } from './timelines'
import { PROJECTS, RIDGE_TANK_FILE, FOCUS_STATS, PRESS, QUOTES, ACTIVITIES, LATEST, RIDGE_TANK_URL } from './site-content'

export const SITE_URL = 'https://aditya-pittala-website.vercel.app'

// Plain-text profile for AI tools and search engines. Built from the same data as the page, so it never drifts.
// Every claim must be true and match what the page shows.
export const SUMMARY = `# Aditya Pittala

> Aditya Pittala is a 15-year-old founder and student quant researcher from Glendale, Arizona, a sophomore at Mountain Ridge High School. He got into markets at 9, built his first trading model at 13, qualified for FBLA Nationals at 14, and at 15 founded Ridge Tank, a student-led Shark Tank (40+ students at the first meeting, 60+ at the second) that was covered by the Peoria Independent.

## Who he is

### Passionate since age 9
- It started when his dad played recordings of professional investors to keep him company. He was bored at first, then curious.
- By 10 he kept a handwritten stock journal (about 30 research entries) with price levels, chart patterns and why stocks moved.
- He came back to the model he first built at 12–13 and rebuilt it properly at 15. He has since tested 19 strategies from published finance research on real market and SEC data, and run models over 458,000+ five-minute bars.

### Building things
- He noticed that students his age had ideas but no idea where to start, who to build with, or how to find connections and funding. So he started Ridge Tank: 40+ students at the first meeting and 60+ at the second, with teams moving from finding a problem to pitching in the Tank.
- He wrote a cold-email bot that emailed about 1,730 businesses (1,831 emails) and got 74 replies (4%). Those replies turned into $1,500 in two months and 7 local sponsors.
- He brought in founders to speak to members, including the founder of Track3D and Sabin Lomac (co-founder of Shark Tank's Cousins Maine Lobster). Lined up next: the CEO of Suntec Concrete, a Glendale city councilmember as Demo Day judge, a Greater Phoenix Chamber mentor and Junior Achievement Arizona.
- He built a full platform for Ridge Tank: member sign-in, a 20-level Academy where students pitch to AI sharks, a bounties board and meeting check-in.

### Competing and speaking
- At 14 he placed at FBLA Arizona States and qualified for FBLA Nationals; at 15 he competed there with his Capstone.
- At 15 he won an impromptu speaking and problem-solving competition at FBLA Arizona's FLEX conference, against 4 other competitors with about 50 people watching.

### Research habits
- About 111 hours on Ridge Tank in its first two months, on top of a 4.42 weighted GPA.
- He tested 19 well-known strategies from finance papers with significance tests and a locked holdout; none survived in recent data. When the "size" strategy looked like a winner, he traced it to survivorship bias and a data bug and threw it out. He screened 317 more setups; none passed.
- He paper-tests before risking anything real.

### Reporting results as they are
- His first model, Project Alpha, did not beat its baseline: 54.1% accuracy against 54.4% for simply guessing "no" every time, over 133 unseen months. The lesson: a high number means nothing until it beats the simplest possible guess.
- Vajra, a trading model he built on Microsoft's LightGBM (about 350 trees), won 66.5% of 2,927 simulated trades on 16 years of data it had never seen. He then found the options in that test were simulated and priced too cheaply, stress-tested costs, and found the edge was too small after realistic costs.
- VixVin, his main project, is up $1,196 on paper across 71 tracked trades, priced at real fills.
- Before building VixVin, he audited 383 real alerts from a paid trading signal group against real option prices. Following them as given lost money; the exits were the problem.

### Learning
- Each project builds on the last one: Alpha taught him baselines, the published-strategy study taught him how edges disappear, Vajra taught him to question his own assumptions, and VixVin, his main project now, combines all of it.
- He mapped Vajra's 350 trees in a 3D graph to understand how every decision connects.
- Outside finance: four languages (English, Spanish, Telugu, and Hindi in progress) and college-level Economics.

### Outside of work
- Carnatic vocalist and violinist; has also performed rooted semi-classical Indian dance at NBA (Phoenix Suns) and NFL games.
- Tennis, figure skating, photography, video production, and designing Ridge Tank's hoodies and posters.
- Glendale Mayor's Youth Advisory Commission, Jr. Tri-M Music Honor Society, FBLA and DECA.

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
