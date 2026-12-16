import { useState } from 'react'
import type { LayoutProps } from './types'
import { Polaroid } from '../components/Bits'

/** The bar works as a "queue" control: it steps through features (no audio is played — there is no audio on the site). */
export default function MusicFeatures({ items, open }: LayoutProps) {
  const [i, setI] = useState(0)
  const a = items[i]
  const step = (d: number) => setI(v => (v + d + items.length) % items.length)
  return (
    <div className="r-music">
      <div className="deck">
        <Polaroid src="recordPlayer" rot={-2} width={240} className="deck__img bob" />
        <div className="deck__now">
          <p className="hand">now spinning · side A, track {i + 1}</p>
          <h3 className="deck__t">{a.title}</h3>
          <p>{a.dek}</p>
          <button type="button" className="btn btn--sm" onClick={() => open(a.id)}>read this feature ♡</button>
        </div>
      </div>
      <div className="player" role="group" aria-label="Feature queue">
        <button type="button" onClick={() => step(-1)} aria-label="Previous feature">⏮</button>
        <div className="player__trk"><span>{a.title}</span><div className="player__bar"><i style={{ width: `${((i + 1) / items.length) * 100}%` }} /></div></div>
        <button type="button" onClick={() => step(1)} aria-label="Next feature">⏭</button>
      </div>
      <ol className="tracks" aria-label="Tracklist">
        {items.map((t, k) => (
          <li key={t.id} className={k === i ? 'on' : ''}>
            <button type="button" onClick={() => setI(k)}><b>{String(k + 1).padStart(2, '0')}</b><span>{t.title}</span><em>{t.tag}</em></button>
          </li>
        ))}
      </ol>
    </div>
  )
}
