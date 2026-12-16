import { useState } from 'react'
import type { LayoutProps } from './types'
import { ArticleCard, Polaroid } from '../components/Bits'
import { Sparkle } from '../components/Doodles'

const palette = [
  { c: '#F58FC0', n: 'bubblegum', d: 'loud, sweet and a little bit too much. exactly right.' },
  { c: '#FAD8E7', n: 'light blush', d: 'soft focus. for mornings you didn\'t plan to be good.' },
  { c: '#FFF5E9', n: 'warm cream', d: 'old paper, new notebook. clean slate energy.' },
  { c: '#792A48', n: 'cherry wine', d: 'dramatic lip, midnight phone call, a plot twist.' },
  { c: '#B9A8E8', n: 'computer-screen lilac', d: 'the glow of a monitor in a dark room. very 1999.' },
]

export default function AestheticFiles({ items, open }: LayoutProps) {
  const [p, setP] = useState(0)
  const [lead, ...rest] = items
  return (
    <div className="r-aes">
      <div className="r-aes__grid">
        <button type="button" className="aes-lead" onClick={() => open(lead.id)} aria-label={`Read: ${lead.title}`}>
          <Polaroid src={lead.img} rot={-2} className="aes-lead__img" />
          <span className="chip">{lead.tag}</span>
          <span className="aes-lead__t">{lead.title}</span>
          <span className="aes-lead__d">{lead.dek}</span>
          <span className="card__more">read the file ♡</span>
        </button>
        {rest.length > 0 && <div className="aes-rest">{rest.map(a => <ArticleCard key={a.id} a={a} onOpen={open} variant="wide" />)}</div>}
        {rest.length === 0 && <Swatch p={p} setP={setP} />}
      </div>
      {rest.length > 0 && <Swatch p={p} setP={setP} />}
    </div>
  )
}

function Swatch({ p, setP }: { p: number; setP: (n: number) => void }) {
  return (
      <section className="swatch" aria-label="Palette of the day">
        <h3 className="sub">palette of the day <Sparkle className="inl" /></h3>
        <div className="swatch__row" role="radiogroup" aria-label="Pick a colour">
          {palette.map((c, i) => (
            <button key={c.n} type="button" role="radio" aria-checked={p === i} aria-label={c.n} className={p === i ? 'on' : ''} style={{ background: c.c }} onClick={() => setP(i)} />
          ))}
        </div>
        <div className="swatch__card" style={{ background: palette[p].c, color: [3].includes(p) ? '#FFF5E9' : '#29252B' }}>
          <b>{palette[p].n}</b><span>{palette[p].d}</span>
        </div>
      </section>
  )
}
