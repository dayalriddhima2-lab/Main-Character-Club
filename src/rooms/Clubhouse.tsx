import { useState } from 'react'
import type { LayoutProps } from './types'
import { siteConfig } from '../lib/config'
import { Polaroid } from '../components/Bits'

const mail = (subject: string) => `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(subject)}`

const cards = [
  { h: 'Say hello', p: 'A compliment, a correction, a thought about something we wrote. Drop us a line.', cta: 'say hello ♡', subject: 'Hello from a reader' },
  { h: 'Work with us', p: 'Collaborations, partnerships and projects that suit the world we write about.', cta: 'work with us ♡', subject: 'Collaboration enquiry' },
  { h: 'Submit a story or creative idea', p: 'Have a piece, a concept or a visual idea? Send it over with a few lines about it.', cta: 'submit an idea ♡', subject: 'Story / creative idea submission' },
  { h: 'Suggest a topic', p: 'Something you want us to look at: a song, a film, a trend, an ad, a rabbit hole.', cta: 'suggest a topic ♡', subject: 'Topic suggestion' },
]

export default function Clubhouse(_: LayoutProps) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(siteConfig.contactEmail); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* the address is selectable text anyway */ }
  }
  return (
    <div className="r-club cc">
      <div className="cc__top">
        <Polaroid src="telephone" rot={-3} width={200} caption="ring ring" />
        <div>
          <p className="label">CONTACT &amp; COLLABORATIONS</p>
          <p>Questions, ideas, pitches or just a hello. Email us and we&rsquo;ll take it from there.</p>
          <p className="cc__mail">
            <span>Email:</span>
            <a className="cc__addr" href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
            <button type="button" className="btn btn--sm btn--ghost" onClick={copy}>{copied ? 'copied ✓' : 'copy address'}</button>
          </p>
        </div>
      </div>
      <div className="cc__grid">
        {cards.map(c => (
          <section key={c.h} className="cc__card">
            <h3>{c.h}</h3>
            <p>{c.p}</p>
            <a className="btn btn--sm" href={mail(c.subject)}>{c.cta}</a>
          </section>
        ))}
      </div>
      <p className="cc__fine">The buttons open your email app with a subject line filled in. If nothing opens, copy the address above and write to us from any email account.</p>
    </div>
  )
}
