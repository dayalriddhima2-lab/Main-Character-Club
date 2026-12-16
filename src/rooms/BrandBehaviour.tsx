import { useState } from 'react'
import type { LayoutProps } from './types'
import { Polaroid } from '../components/Bits'

const stamps = ['UNSTAMPED', 'GENIUS', 'MID', 'UNHINGED', 'PURE MANIPULATION'] as const

export default function BrandBehaviour({ items, open }: LayoutProps) {
  const [st, setSt] = useState<Record<string, number>>({})
  return (
    <div className="r-brand">
      <p className="lede">{items.length} case files on why people buy, scroll and stay loyal. read, then give each one your own verdict.</p>
      <div className="files">
        {items.map((a, i) => {
          const s = st[a.id] ?? 0
          return (
            <article className="folder" key={a.id}>
              <div className="folder__tab">CASE {String(i + 1).padStart(3, '0')}</div>
              <div className="folder__body">
                <Polaroid src={a.img} rot={i % 2 ? 2 : -2} width={170} />
                <span className="chip">{a.tag}</span>
                <h3 className="folder__t">{a.title}</h3>
                <p>{a.dek}</p>
                <div className="folder__row">
                  <button type="button" className="btn btn--sm" onClick={() => open(a.id)}>open file →</button>
                  <button type="button" className="btn btn--sm btn--ghost" onClick={() => setSt(x => ({ ...x, [a.id]: (s + 1) % stamps.length }))}>stamp it</button>
                </div>
                <span className={`stamp s${s}`} aria-live="polite">{s === 0 ? '' : stamps[s]}</span>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
