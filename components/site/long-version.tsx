import { SUMMARY } from '@/lib/ai-profile'

// "The long version": the full bio in third person, collapsed by default.
// It is real page content (visible on click), so search engines and AI tools read it without any hidden text.
export default function LongVersion() {
  const lines = SUMMARY.split('\n')
  const start = lines.findIndex(l => l.startsWith('## Who he is'))
  const end = lines.findIndex(l => l.startsWith('## Most recent'))
  const intro = lines.find(l => l.startsWith('> '))?.slice(2) ?? ''
  const body = lines.slice(start + 1, end)
  const out: React.ReactNode[] = []
  let list: string[] = []
  const flush = () => { if (list.length) { out.push(<ul key={out.length}>{list.map(i => <li key={i}>{i}</li>)}</ul>); list = [] } }
  for (const l of body) {
    if (l.startsWith('- ')) { list.push(l.slice(2)); continue }
    flush()
    if (l.startsWith('### ')) out.push(<h3 key={out.length}>{l.slice(4)}</h3>)
    else if (l.startsWith('## ')) out.push(<h3 key={out.length}>{l.slice(3)}</h3>)
    else if (l.trim()) out.push(<p key={out.length}>{l}</p>)
  }
  flush()
  return (
    <section id='about' data-slot='elias' className='sx-section lv' aria-labelledby='lv-title'>
      <div className='sx-wrap'>
        <details className='lv-details'>
          <summary id='lv-title'>About Aditya: the long version</summary>
          <p className='lv-intro'>{intro}</p>
          <div className='lv-body'>{out}</div>
        </details>
      </div>
    </section>
  )
}
