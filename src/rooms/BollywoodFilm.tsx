import { useEffect, useState } from 'react'
import type { LayoutProps } from './types'
import { Polaroid } from '../components/Bits'

export default function BollywoodFilm({ items, open }: LayoutProps) {
  const [ch, setCh] = useState(0)
  const [static_, setStatic] = useState(false)
  const tune = (n: number) => { if (n === ch) return; setStatic(true); setCh(n) }
  useEffect(() => { if (!static_) return; const t = setTimeout(() => setStatic(false), 420); return () => clearTimeout(t) }, [static_, ch])
  const a = items[ch]
  return (
    <div className="r-tv">
      <div className="crt">
        <div className="crt__screen">
          <div className={`crt__static${static_ ? ' on' : ''}`} aria-hidden />
          <div className="crt__content" key={a.id}>
            <p className="crt__ch">CH {String(ch + 1).padStart(2, '0')} · {a.tag.toUpperCase()}</p>
            <Polaroid src={a.img} rot={-1} width={210} />
            <h3>{a.title}</h3>
            <p>{a.dek}</p>
            <button type="button" className="btn btn--sm" onClick={() => open(a.id)}>watch (read) ♡</button>
          </div>
        </div>
        <div className="crt__knobs" aria-hidden><i /><i /><span>● REC-ORD</span></div>
      </div>
      <div className="remote" role="group" aria-label="Channel list">
        <p className="hand">girls, gather around. pick a channel:</p>
        {items.map((t, k) => (
          <button key={t.id} type="button" className={k === ch ? 'on' : ''} onClick={() => tune(k)} aria-pressed={k === ch}>
            <b>{k + 1}</b><span>{t.title}</span>
          </button>
        ))}
        <div className="remote__ud">
          <button type="button" onClick={() => tune((ch + items.length - 1) % items.length)} aria-label="Previous channel">CH ▲</button>
          <button type="button" onClick={() => tune((ch + 1) % items.length)} aria-label="Next channel">CH ▼</button>
        </div>
      </div>
    </div>
  )
}
