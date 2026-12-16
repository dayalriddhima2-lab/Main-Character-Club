import { useCallback, useEffect, useRef } from 'react'
import Header from './components/Header'
import Bedroom from './components/Bedroom'
import RoomWindow from './components/RoomWindow'
import { ArticleCard, Polaroid } from './components/Bits'
import { RoomList } from './components/Header'
import { Cherry, Heart, Star } from './components/Doodles'
import { roomById, rooms } from './content/rooms'
import { featured } from './content/featured'
import { series } from './content/series'
import { AudioProvider } from './lib/audio'
import { useRoute } from './hooks/useRoute'
import type { RoomId } from './content/types'
import { siteConfig } from './lib/config'

const ticker = ['okay, you\'re here. make yourself at home.', 'things we\'ve been thinking about lately', 'did you see what happened?', 'wait, that\'s actually genius.', 'terminally online, unfortunately.', 'girls, gather around.']
const topics = ['bollywood, films & pop culture', 'music', 'fashion, beauty & aesthetics', 'internet trends', 'advertising, branding & consumer behaviour', 'social media & creator culture', 'creative concepts & visual storytelling']

export default function App() {
  const { route, open } = useRoute()
  const room = route.room ? roomById(route.room) : undefined
  const page = useRef<HTMLDivElement>(null)
  // while a window is open the page behind it is inert (no tabbing / clicking through, hidden from screen readers)
  useEffect(() => { if (page.current) (page.current as HTMLElement & { inert: boolean }).inert = !!room }, [room])

  const goHome = useCallback((scrollTo?: string) => {
    open()
    setTimeout(() => {
      if (scrollTo) document.getElementById(scrollTo)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 60)
  }, [open])
  const openRoom = (id: RoomId) => open(id)

  return (
    <AudioProvider>
      <div ref={page}>
      <a className="sr" href="#room-index">Skip to all sections</a>
      <Header onOpen={openRoom} onHome={goHome} current={room?.id} />
      <main>
        <Bedroom onOpen={openRoom} />

        <div className="marquee" aria-hidden><div className="marquee__in">{[...ticker, ...ticker].map((t, i) => <span key={i}>&nbsp;✦ {t}&nbsp;</span>)}</div></div>

        <section className="sec welcome" id="about">
          <Polaroid src="girlOnBed" rot={-2} caption="her, on a perfectly ordinary night." />
          <div>
            <p className="label">YOUR NEW INTERNET HANGOUT</p>
            <h2 className="sec__h">okay, <mark>let&rsquo;s get into it.</mark></h2>
            <p>We&rsquo;re interested in the things that make up your world. The songs you play on repeat, the brands you secretly admire, the trends you don&rsquo;t understand, the films you quote and the internet rabbit holes you accidentally spend three hours in.</p>
            <p>We look at culture, creativity, fashion, entertainment and marketing — not just what&rsquo;s happening, but why it matters.</p>
            <p>Think of us as that one friend who sends you an interesting article and then proceeds to explain the entire cultural significance of it.</p>
            <ul className="topics" aria-label="What we cover">{topics.map(t => <li key={t}>{t}</li>)}</ul>
          </div>
        </section>

        <section className="latest" id="latest">
          <div className="sec">
            <p className="hand">fresh from the room</p>
            <h2 className="sec__h">things we&rsquo;ve been <mark>thinking about lately</mark></h2>
            <div className="grid3">{featured.map((a, i) => <ArticleCard key={a.id} a={a} n={i + 1} onOpen={id => open(a.room, id)} />)}</div>
          </div>
        </section>

        <section className="sec" id="series">
          <p className="hand">recurring columns</p>
          <h2 className="sec__h">seven ways we like to <mark>overthink things</mark></h2>
          <ul className="series">
            {series.map((sr, i) => {
              const first = featured.find(a => a.series === sr.id)
              const inner = <><b>{sr.title}</b><span>{sr.line}</span><em>{first ? 'read the latest →' : 'first issue coming soon'}</em></>
              return <li key={sr.id} style={{ ['--r' as string]: `${[-1.2, .8, -.6, 1.1, -.9, .6, -1][i]}deg` }}>
                {first ? <button type="button" onClick={() => open(first.room, first.id)}>{inner}</button> : <div className="is-soon">{inner}</div>}
              </li>
            })}
          </ul>
        </section>

        <section className="roomgrid-wrap" id="room-index">
          <div className="sec">
            <p className="hand">can&rsquo;t reach the shelf? start here.</p>
            <h2 className="sec__h">every corner of <mark>her world</mark> <Cherry className="inl" /></h2>
            <p>the same nine doors as the bedroom, in a list. {rooms.length} sections, all open.</p>
            <RoomList onOpen={openRoom} />
          </div>
        </section>

      </main>

      <footer className="foot">
        <a className="logo" href="#/" onClick={e => { e.preventDefault(); goHome() }}><span className="logo__main">The Main Character Club</span></a>
        <p><Star className="inl" /> {siteConfig.tagline} <Heart className="inl" /></p>
        <nav aria-label="Footer">{rooms.map(r => <button key={r.id} type="button" onClick={() => openRoom(r.id)}>{r.title.toLowerCase()}</button>)}</nav>
        <p>an independent publication.</p>
      </footer>
      </div>

      {room && <RoomWindow key={room.id} room={room} articleId={route.article} go={open} />}
    </AudioProvider>
  )
}
