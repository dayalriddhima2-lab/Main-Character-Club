import type { Article } from '../content/types'

export type Block =
  | { t: 'h'; text: string }
  | { t: 'p'; text: string }
  | { t: 'b'; text: string }
  | { t: 'ol' | 'ul'; items: string[] }

/** Turns the article's tiny markup into blocks (see the note on Article.body). */
export function parseBody(body: Article['body']): Block[] {
  const src = Array.isArray(body) ? body.join('\n\n') : body
  const out: Block[] = []
  for (const chunk of src.split(/\n\s*\n/)) {
    const lines = chunk.split('\n').map(l => l.trim()).filter(Boolean)
    if (!lines.length) continue
    if (lines[0].startsWith('### ')) { out.push({ t: 'h', text: lines[0].slice(4) }); lines.shift() }
    if (!lines.length) continue
    if (lines.every(l => /^\d+\.\s/.test(l))) out.push({ t: 'ol', items: lines.map(l => l.replace(/^\d+\.\s/, '')) })
    else if (lines.every(l => l.startsWith('- '))) out.push({ t: 'ul', items: lines.map(l => l.slice(2)) })
    else if (lines.length === 1 && /^\*\*.+\*\*$/.test(lines[0])) out.push({ t: 'b', text: lines[0].slice(2, -2) })
    else out.push({ t: 'p', text: lines.join(' ') })
  }
  return out
}

export const excerpt = (a: Article, n = 170) => {
  const p = parseBody(a.body).find(b => b.t === 'p') as { text: string } | undefined
  const t = p?.text ?? a.dek
  return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, '') + '…' : t
}
