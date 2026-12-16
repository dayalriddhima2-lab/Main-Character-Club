import type { LayoutProps } from './types'
import { Polaroid } from '../components/Bits'
import { Star } from '../components/Doodles'

export default function CultureEdit({ items, open }: LayoutProps) {
  const [cover, ...rest] = items
  return (
    <div className="r-cult">
      <div className="mag">
        <div className="mag__cover">
          <p className="mag__issue">THE COVER STORY</p>
          <button type="button" onClick={() => open(cover.id)} aria-label={`Read cover story: ${cover.title}`}>
            <Polaroid src={cover.img} rot={1.5} width={260} />
            <span className="mag__cover-t">{cover.title}</span>
            <span className="mag__cover-d">{cover.pullQuote ?? cover.dek}</span>
            <span className="card__more">cover story →</span>
          </button>
        </div>
        <div className="mag__contents">
          <h3 className="sub">in this issue <Star className="inl" /></h3>
          <ol>
            {[cover, ...rest].map((a, i) => (
              <li key={a.id}>
                <button type="button" onClick={() => open(a.id)}>
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  <span><strong>{a.title}</strong><em>{a.tag} · {a.readTime} read</em></span>
                  <i aria-hidden>p.{i * 4 + 6}</i>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
