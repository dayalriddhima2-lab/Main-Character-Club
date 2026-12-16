import { useState } from 'react'
import type { LayoutProps } from './types'
import { character } from '../assets'
import { ArticleCard } from '../components/Bits'

const fits = [
  { k: 'corset', n: 'the corset + cargo', for: 'for: a gig, a gallery, a "we should hang out more" coffee', note: 'wide-leg cargos, a corset top and one small red bag. confident from the knees up.' },
  { k: 'tee', n: 'star tee + pleated mini', for: 'for: college, matinees and being fashionably late', note: 'a baby tee with a star, grey pleats and striped knee-highs. a school uniform that got creative.' },
  { k: 'floral', n: 'the floral slip', for: 'for: weddings you actually want to attend', note: 'pink floral, thin straps, boots to ground it. romantic, with attitude.' },
  { k: 'sweater', n: 'oversized star sweater', for: 'for: bad hair days and good playlists', note: 'a huge faded sweater, white shorts, leg warmers. cosy with a very specific swagger.' },
] as const

export default function Fashion({ items, open }: LayoutProps) {
  const [f, setF] = useState(0)
  const fit = fits[f]
  return (
    <div className="r-fash">
      <section className="lookbook">
        <div className="rack" role="radiogroup" aria-label="Pick today's fit">
          {fits.map((x, i) => (
            <button key={x.k} type="button" role="radio" aria-checked={i === f} className={i === f ? 'on' : ''} onClick={() => setF(i)}>
              <img src={character.outfits[x.k]} alt={x.n} />
            </button>
          ))}
        </div>
        <div className="fit">
          <p className="hand">today&rsquo;s fit, picked by you:</p>
          <h3 className="sub">{fit.n}</h3>
          <p className="fit__for">{fit.for}</p>
          <p>{fit.note}</p>
          <div className="fit__nav">
            <button type="button" className="btn btn--sm btn--ghost" onClick={() => setF(v => (v + fits.length - 1) % fits.length)}>← prev</button>
            <button type="button" className="btn btn--sm" onClick={() => setF(v => (v + 1) % fits.length)}>next fit →</button>
          </div>
        </div>
      </section>
      <h3 className="sub">from the wardrobe</h3>
      <div className="grid3">{items.map(a => <ArticleCard key={a.id} a={a} onOpen={open} />)}</div>
    </div>
  )
}
