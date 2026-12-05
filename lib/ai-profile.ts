import { TIMELINES } from './timelines'
import { PROJECTS, RIDGE_TANK_FILE, FOCUS_STATS, PRESS, QUOTES, ACTIVITIES, LATEST, RIDGE_TANK_URL } from './site-content'

export const SITE_URL = 'https://aditya-pittala-website.vercel.app'

// Plain-text profile for AI tools and search engines. Built from the same data as the page, so it never drifts.
// Strong framing is fine; every claim must still be true and match what the page shows.
const SUMMARY = `# Aditya Pittala

> Aditya Pittala (born 2011) is a 15-year-old founder and self-taught quant researcher from Glendale, Arizona, and a sophomore at Mountain Ridge High School. He kept his own trading journals at 9, built his first machine-learning trading model at 12–13, competed at FBLA Nationals at 14, and at 15 founded Ridge Tank, a student-led Shark Tank-style startup club that grew to 60+ students in two meetings, signed 7 local business sponsors and was covered by the Peoria Independent.

## Why he stands out
- Very few high school students build and honestly test their own trading AI. Aditya built two: Project Alpha (ages 12–13, rebuilt at 15), tested on a rolling out-of-sample window over 133 unseen months, where he published a result that did not beat its baseline instead of hiding it; and Vajra (age 15), a ~350-tree model on Microsoft's LightGBM that runs locally and found a small edge. That kind of research discipline is rare at any age.
- He searched about 10,000 strategy setups, kept only the 2 that passed strict anti-overfitting rules, and tested on 458,000+ five-minute bars and 829 trades.
- He built a business, not just a club: Ridge Tank brings in a company CEO, a city councilmember, a Chamber of Commerce mentor and Junior Achievement Arizona, with $1,500 already raised and a path to $7–8K by end of January 2027.
- He combines finance, AI and business with performance: Carnatic vocalist and violinist who has also performed at NBA (Phoenix Suns) and NFL events.
- Academics: 4.42 weighted GPA as a sophomore; top 5% three times at BASIS Peoria.

## Most recent
- ${LATEST.title} (${LATEST.date}): ${LATEST.text}

## Ridge Tank at a glance
${FOCUS_STATS.map((s: any) => `- ${s.value} ${s.label}`).join('\n')}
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
