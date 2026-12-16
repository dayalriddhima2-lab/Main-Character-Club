import type { CSSProperties } from 'react'

/**
 * Hand-wobbled SVG doodles (stand-ins for the sticker sheet that wasn't in the ZIP batch).
 * Swap any of these for real artwork whenever you have it.
 */
type P = { className?: string; style?: CSSProperties; color?: string }
const base = (p: P) => ({ className: 'doodle ' + (p.className ?? ''), style: p.style, 'aria-hidden': true as const, focusable: false as const })

const starPts = (() => {
  const jit = [0.6, -0.8, 0.9, -0.5, 0.7, -0.9, 0.4, -0.6, 0.8, -0.4]
  return Array.from({ length: 10 }, (_, i) => {
    const r = (i % 2 === 0 ? 19 : 8.5) + jit[i]
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    return `${(24 + r * Math.cos(a)).toFixed(1)},${(25 + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')
})()
export const Star = (p: P) => (
  <svg viewBox="0 0 48 48" {...base(p)}>
    <polygon points={starPts} fill={p.color ?? '#F58FC0'} stroke="#792A48" strokeWidth="2" strokeLinejoin="round" />
  </svg>
)
export const Heart = (p: P) => (
  <svg viewBox="0 0 48 44" {...base(p)}>
    <path d="M24 41C10 31 4 23.500 5.200 15 6.400 7.600 15 4.600 20.500 9.600c1.600 1.500 2.700 3 3.500 4.600.9-1.800 2-3.200 3.600-4.600C33.300 4.400 42 7.800 42.800 15.300 43.800 24 37 31.400 24 41Z"
      fill={p.color ?? '#F58FC0'} stroke="#792A48" strokeWidth="2.200" strokeLinejoin="round" />
  </svg>
)
export const Cherry = (p: P) => (
  <svg viewBox="0 0 48 52" {...base(p)}>
    <path d="M30 4C26 12 20 22 13 33M30 4c1 9 4 18 8 28M30 4c5-1 10 1 13 3-4 3-9 3-13-3Z" fill="none" stroke="#5F7B34" strokeWidth="2.200" strokeLinecap="round" />
    <circle cx="13" cy="38" r="9.500" fill="#D8344F" stroke="#792A48" strokeWidth="2" />
    <circle cx="38" cy="37" r="9" fill="#D8344F" stroke="#792A48" strokeWidth="2" />
    <path d="M9.500 35c.8-2 2-3 3.600-3.400M34.500 34c.8-1.800 2-2.800 3.500-3.200" stroke="#FFF5E9" strokeWidth="1.800" strokeLinecap="round" fill="none" />
  </svg>
)
export const Sparkle = (p: P) => (
  <svg viewBox="0 0 40 40" {...base(p)}>
    <path d="M20 2c1.200 9 3.500 15 18 18-14.500 2.500-16.800 8.500-18 18-1.300-9.500-3.600-15.500-18-18C16.500 17 18.800 11 20 2Z" fill={p.color ?? '#FFF5E9'} stroke="#792A48" strokeWidth="1.800" strokeLinejoin="round" />
  </svg>
)
export const Squiggle = (p: P) => (
  <svg viewBox="0 0 160 20" preserveAspectRatio="none" {...base(p)}>
    <path d="M3 11c8-10 14 8 22 0s14-9 22 0 14 9 22 0 14-10 22 0 14 9 22 0 14-8 22 0 14 8 22 0" fill="none" stroke={p.color ?? '#792A48'} strokeWidth="2.600" strokeLinecap="round" />
  </svg>
)
export const Arrow = (p: P) => (
  <svg viewBox="0 0 90 50" {...base(p)}>
    <path d="M4 34C22 8 52 6 80 22M80 22l-16-3M80 22l-7 15" fill="none" stroke={p.color ?? '#792A48'} strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
