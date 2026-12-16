import { useState } from 'react'
import type { LayoutProps } from './types'
import { Polaroid } from '../components/Bits'
import { Heart, Squiggle } from '../components/Doodles'
import { excerpt } from '../lib/article'

export default function CreativeRoom({ items, open }: LayoutProps) {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const go = (n: number) => { setDir(n > i ? 1 : -1); setI((n + items.length) % items.length) }
  const a = items[i]
  return (
    <div className="r-cre">
      <div className="diary-tabs" role="tablist" aria-label="Diary pages">
        {items.map((x, k) => (
          <button key={x.id} type="button" role="tab" aria-selected={k === i} className={k === i ? 'on' : ''} onClick={() => go(k)}>
            p.{k + 1}<span>{x.tag}</span>
          </button>
        ))}
      </div>
      <div className={`spread ${dir > 0 ? 'fwd' : 'back'}`} key={a.id}>
        <section className="page page--l">
          <p className="hand">{a.fiction ? 'fictional creative exercise' : 'from the creative room'}</p>
          <Polaroid src={a.img} rot={-2} width={300} caption="pinned for inspiration" />
          <Squiggle className="rule" />
          <p className="scribble">{a.pullQuote ?? 'idea first. polish later.'}</p>
        </section>
        <section className="page page--r">
          <span className="chip">{a.tag}</span>
          <h3 className="page__t">{a.title}</h3>
          <p className="page__d">{a.dek}</p>
          <p className="page__p">{excerpt(a, 190)}</p>
          <button type="button" className="btn btn--sm" onClick={() => open(a.id)}>read the full piece ♡</button>
          <Heart className="page__heart" />
        </section>
      </div>
      {items.length > 1 && <div className="flip">
        <button type="button" className="linkbtn" onClick={() => go(i - 1)} aria-label="Previous page">← prev page</button>
        <span>{i + 1} / {items.length}</span>
        <button type="button" className="linkbtn" onClick={() => go(i + 1)} aria-label="Next page">next page →</button>
      </div>}
    </div>
  )
}
