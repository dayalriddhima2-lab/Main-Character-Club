import { Fragment, useEffect } from 'react'
import { articles } from '../content/articles'
import { seriesById } from '../content/series'
import type { Article } from '../content/types'
import { parseBody, type Block } from '../lib/article'
import { ArticleCard, Polaroid } from './Bits'
import ShareBar from './ShareBar'
import { Heart, Squiggle } from './Doodles'

type Kind = 'plain' | 'takeaway' | 'try'
interface Section { head?: string; kind: Kind; blocks: Block[] }

const kindOf = (h: string): Kind => (/TAKE ?AWAY/i.test(h) ? 'takeaway' : /^(TRY THIS|A CREATIVE EXERCISE)/i.test(h) ? 'try' : 'plain')
function sections(blocks: Block[]): Section[] {
  const out: Section[] = [{ kind: 'plain', blocks: [] }]
  for (const b of blocks) {
    if (b.t === 'h') out.push({ head: b.text, kind: kindOf(b.text), blocks: [] })
    else out[out.length - 1].blocks.push(b)
  }
  return out.filter(s => s.head || s.blocks.length)
}

const render = (b: Block, i: number, first: boolean) => {
  if (b.t === 'p') return <p key={i} className={first && b.text.length > 140 ? 'dropcap' : ''}>{b.text}</p>
  if (b.t === 'b') return <p key={i} className="rbold">{b.text}</p>
  if (b.t === 'h') return null
  const L = b.t === 'ol' ? 'ol' : 'ul'
  return <L key={i} className={`rlistx rlistx--${b.t}`}>{b.items.map((t, k) => <li key={k}>{t}</li>)}</L>
}

/** Related = hand-picked ids first, then same section, then the rest. */
export const relatedTo = (a: Article, n = 3) => {
  const picked = (a.related ?? []).map(id => articles.find(x => x.id === id)).filter((x): x is Article => !!x && x.id !== a.id)
  const rest = [...articles.filter(x => x.id !== a.id && x.room === a.room), ...articles.filter(x => x.id !== a.id && x.room !== a.room)]
  return [...picked, ...rest.filter(x => !picked.includes(x))].slice(0, n)
}

export default function ArticleReader({ a, onBack, onOpen, roomTitle }: { a: Article; onBack: () => void; onOpen: (room: string, id: string) => void; roomTitle: string }) {
  useEffect(() => { document.querySelector('[data-scroll]')?.scrollTo({ top: 0 }) }, [a.id])
  const secs = sections(parseBody(a.body))
  const ser = seriesById(a.series)
  const rel = relatedTo(a)
  let firstDone = false
  // detail photos sit between sections: the 1st after the first headed section, the 2nd after the third (clamped to what exists)
  const dets = a.images?.details ?? []
  const slots = [Math.min(1, secs.length - 1), Math.min(3, secs.length - 1)]
  const detailAfter = (si: number) => dets.map((d, k) => (slots[k] === si
    ? <figure key={d.src} className="afig"><img src={d.src} alt={d.alt} width={d.w} height={d.h} loading="lazy" />{d.caption && <figcaption>{d.caption}</figcaption>}</figure>
    : null))
  return (
    <article className="reader">
      <button type="button" className="linkbtn" onClick={onBack}>← back to {roomTitle.toLowerCase()}</button>
      <header className="reader__head">
        {a.images
          ? <Polaroid src={a.images.hero.src} alt={a.images.hero.alt} rot={2} className="reader__img reader__img--photo" />
          : <Polaroid src={a.img} rot={2} className="reader__img" />}
        <div>
          <p className="reader__chips">
            <span className="chip">{roomTitle.toLowerCase()}</span>
            {ser && <span className="chip chip--ser">{ser.title.toLowerCase()}</span>}
            {a.fiction && <span className="chip chip--fic">fictional creative exercise</span>}
          </p>
          <h2 className="reader__title">{a.title}</h2>
          <p className="reader__dek">{a.subtitle ?? a.dek}</p>
          <p className="reader__by">by the club · {a.readTime} read</p>
        </div>
      </header>
      <ShareBar title={a.title} hash={`#/room/${a.room}/${a.id}`} />
      <Squiggle className="rule" />
      {a.fiction && <p className="fic-note"><b>heads up:</b> this is a made-up brand exercise, not a real brand, case study or campaign.</p>}
      <div className="reader__body">
        {secs.map((s, si) => (
          <section key={si} className={`rsec rsec--${s.kind}`}>
            {s.head && <h3 className="rh">{s.head}</h3>}
            {s.blocks.map((b, i) => {
              const isFirst = !firstDone && b.t === 'p' && !s.head; if (isFirst) firstDone = true
              return (
                <Fragment key={i}>
                  {render(b, i, isFirst)}
                  {isFirst && a.pullQuote && <blockquote className="pull"><Heart className="pull__h" />“{a.pullQuote}”</blockquote>}
                </Fragment>
              )
            })}
            {detailAfter(si)}
          </section>
        ))}
      </div>
      {a.sources && a.sources.length > 0 && (
        <aside className="sources" aria-label="Sources and further reading">
          <h3>SOURCES / FURTHER READING</h3>
          <ul>{a.sources.map(src => <li key={src.url}><a href={src.url} target="_blank" rel="noopener noreferrer">{src.title}</a>{src.note && <span>{src.note}</span>}</li>)}</ul>
        </aside>
      )}
      <ShareBar title={a.title} hash={`#/room/${a.room}/${a.id}`} />
      {rel.length > 0 && (
        <aside className="related" aria-label="Related articles">
          <h3 className="sub">keep reading</h3>
          <div className="related__grid">{rel.map(r => <ArticleCard key={r.id} a={r} variant="mini" onOpen={() => onOpen(r.room, r.id)} />)}</div>
        </aside>
      )}
    </article>
  )
}
