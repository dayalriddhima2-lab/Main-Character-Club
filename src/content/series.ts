import type { SeriesId } from './types'

/** ✏️ The seven recurring editorial formats. Articles opt in with `series: '<id>'` in articles.ts. */
export const series: { id: SeriesId; title: string; line: string }[] = [
  { id: 'campaign-files', title: 'THE CAMPAIGN FILES', line: 'advertising and brand strategy breakdowns.' },
  { id: 'internet-report', title: 'INTERNET REPORT', line: 'internet culture and digital behaviour.' },
  { id: 'culture-deep-dive', title: 'THE CULTURE DEEP DIVE', line: 'films, music and cultural moments.' },
  { id: 'brand-crush', title: 'BRAND CRUSH', line: 'brands with interesting identities.' },
  { id: 'aesthetic-archive', title: 'THE AESTHETIC ARCHIVE', line: 'visual trends and their origins.' },
  { id: 'hot-take', title: 'HOT TAKE, COLD FACTS', line: 'opinions supported by reasoning.' },
  { id: 'creative-experiments', title: 'CREATIVE EXPERIMENTS', line: 'original campaign concepts.' },
]
export const seriesById = (id?: string) => series.find(s => s.id === id)
