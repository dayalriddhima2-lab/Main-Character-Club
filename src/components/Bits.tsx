import type { CSSProperties, ReactNode } from 'react'
import { img } from '../assets'
import type { Article, ImgKey } from '../content/types'
import { roomById } from '../content/rooms'
import { seriesById } from '../content/series'

export const Tape = ({ className = '' }: { className?: string }) => <i className={`tape ${className}`} aria-hidden />

/** A taped-down photo/print using the supplied artwork at its native proportions. */
export function Polaroid({ src, alt = '', caption, rot = -2, className = '', width, children }: { src: ImgKey | string; alt?: string; caption?: ReactNode; rot?: number; className?: string; width?: number; children?: ReactNode }) {
  const url = src in img ? img[src as ImgKey] : src
  const st: CSSProperties = { ['--r' as string]: `${rot}deg`, maxWidth: width }
  return (
    <figure className={`polaroid ${className}`} style={st}>
      <Tape />
      <img src={url} alt={alt} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
      {children}
    </figure>
  )
}

export function ArticleCard({ a, onOpen, variant = 'default', n }: { a: Article; onOpen: (id: string) => void; variant?: 'default' | 'wide' | 'mini'; n?: number }) {
  return (
    <article className={`card card--${variant}`}>
      <button type="button" className="card__hit" onClick={() => onOpen(a.id)} aria-label={`Read: ${a.title}`}>
        {variant !== 'mini' && <Polaroid src={a.images?.hero.src ?? a.img} className={a.images ? 'polaroid--photo' : ''} rot={(a.title.length % 5) - 2} />}
        <span className="card__txt">
          <span className="card__meta">{n !== undefined && <b>{String(n).padStart(2, '0')}</b>}<span className="chip">{roomById(a.room)?.title.toLowerCase() ?? a.tag}</span>{a.fiction && <span className="chip chip--fic">fictional exercise</span>}<span>{a.readTime} read</span></span>
          {seriesById(a.series) && <span className="card__series">{seriesById(a.series)!.title}</span>}
          <span className="card__title">{a.title}</span>
          <span className="card__dek">{a.dek}</span>
          <span className="card__more">read more ♡</span>
        </span>
      </button>
    </article>
  )
}
