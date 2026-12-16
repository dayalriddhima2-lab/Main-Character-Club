import type { ArticleImages } from './articleImages'
export type RoomId =
  | 'internet-diaries' | 'aesthetic-files' | 'culture-edit' | 'creative-room' | 'brand-behaviour'
  | 'music' | 'bollywood-film' | 'clubhouse' | 'fashion'

export type SeriesId = 'campaign-files' | 'internet-report' | 'culture-deep-dive' | 'brand-crush' | 'aesthetic-archive' | 'hot-take' | 'creative-experiments'

export type ImgKey =
  | 'bookshelf' | 'bunny' | 'cameraCandle' | 'denimJacket' | 'computerLamp' | 'girlOnBed' | 'magazines'
  | 'posters' | 'recordPlayer' | 'telephone' | 'vanity' | 'wardrobe' | 'window'

export interface Article {
  id: string
  room: RoomId
  title: string
  dek: string
  tag: string
  date?: string
  readTime: string
  img: ImgKey
  /** Subtitle shown under the headline (falls back to `dek`). */
  subtitle?: string
  /** Editorial series label (see content/series.ts). */
  series?: SeriesId
  /** true = a fictional creative exercise, labelled as such on the site. */
  fiction?: boolean
  /** Ids of hand-picked related articles (falls back to same-section articles). */
  related?: string[]
  /** Real sources for the "Sources / Further reading" box. Only list sources that were actually read. */
  sources?: { title: string; url: string; note?: string }[]
  /**
   * Article text in a tiny markup: blank line = new paragraph, "### " = heading, "1. " = numbered list,
   * "- " = bullet list, "**Label**" on its own line = bold label. (An array of paragraphs also works.)
   */
  body: string | string[]
  pullQuote?: string
  /** Hero + detail photos (set automatically from content/articleImages.ts). */
  images?: ArticleImages
}

/** Hotspot rectangle, in % of the 1536x1024 bedroom illustration. */
export interface Hotspot { x: number; y: number; w: number; h: number; label: 'top' | 'bottom' | 'left' | 'right' }

export interface Room {
  id: RoomId
  object: string          // the thing in the bedroom you click
  title: string           // section name
  windowTitle: string     // retro window title-bar text
  heading: string         // handwritten section heading
  blurb: string
  nav: string             // key into navIcons
  hotspot: Hotspot
  accent: string
}
