import { useState } from 'react'
import type { LayoutProps } from './types'
import { character } from '../assets'
import { Heart } from '../components/Doodles'
import { Polaroid } from '../components/Bits'

const habits = [
  'i have 40+ unread chats and i\'m "fine"',
  'i\'ve screenshotted something "for later"',
  'i know the exact timestamp of a stranger\'s tweet',
  'my screen time report has a plot twist',
  'i\'ve said "i\'m going to bed" and kept scrolling',
  'i\'ve explained a meme to a family member',
]
const verdicts = [
  { t: 'touch grass? no need. you\'re balanced.', e: 'dreamy' },
  { t: 'casually online. a healthy glow.', e: 'thinking' },
  { t: 'a regular. you know the lore.', e: 'tongue' },
  { t: 'terminally online, unfortunately.', e: 'bored' },
  { t: 'you ARE the algorithm. call your mum.', e: 'shock' },
] as const

export default function InternetDiaries({ items, open }: LayoutProps) {
  const [checked, setChecked] = useState<boolean[]>(habits.map(() => false))
  const [likes, setLikes] = useState<Record<string, boolean>>({})
  const n = checked.filter(Boolean).length
  const v = verdicts[Math.min(4, Math.floor((n / habits.length) * 4.99))]
  return (
    <div className="r-diaries">
      <div className="r-diaries__feed">
        <h3 className="sub">did you see what happened?</h3>
        {items.map((a, i) => (
          <article className="post" key={a.id}>
            <header className="post__h">
              <img className="avatar" src={Object.values(character.expressions)[i % 5]} alt="" />
              <div><b>the club</b><span>{a.readTime} read</span></div>
              <span className="chip">{a.tag}</span>
            </header>
            <button type="button" className="post__body" onClick={() => open(a.id)} aria-label={`Read: ${a.title}`}>
              <strong>{a.title}</strong>
              <span>{a.dek}</span>
            </button>
            <footer className="post__f">
              <button type="button" className={`like${likes[a.id] ? ' on' : ''}`} aria-pressed={!!likes[a.id]} onClick={() => setLikes(l => ({ ...l, [a.id]: !l[a.id] }))}>
                <Heart /> {likes[a.id] ? 'liked' : 'like'}
              </button>
              <button type="button" className="linkbtn" onClick={() => open(a.id)}>read the thread →</button>
            </footer>
          </article>
        ))}
      </div>
      <aside className="meter">
        <Polaroid src="computerLamp" rot={-3} width={190} />
        <h3 className="sub">the terminally online meter</h3>
        <p className="muted">tick whatever applies. be honest.</p>
        <ul>
          {habits.map((h, i) => (
            <li key={h}>
              <label><input type="checkbox" checked={checked[i]} onChange={() => setChecked(c => c.map((x, j) => (j === i ? !x : x)))} /> <span>{h}</span></label>
            </li>
          ))}
        </ul>
        <div className="bar" role="meter" aria-valuemin={0} aria-valuemax={habits.length} aria-valuenow={n} aria-label="Terminally online score"><i style={{ width: `${(n / habits.length) * 100}%` }} /></div>
        <div className="verdict"><img src={character.expressions[v.e]} alt="" /><p className="hand">{v.t}</p></div>
      </aside>
    </div>
  )
}
