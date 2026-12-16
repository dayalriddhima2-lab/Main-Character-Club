import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { rooms } from '../content/rooms'
import type { Room, RoomId } from '../content/types'
import { navIcons, sceneImg } from '../assets'
import { setPopOrigin } from '../hooks/useRoute'
import { Heart, Sparkle, Star, Squiggle } from './Doodles'
import { useAudio } from '../lib/audio'

interface Props { onOpen: (id: RoomId) => void }

const debug = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('debug')

function HotspotButton({ room, onOpen, index }: { room: Room; onOpen: Props['onOpen']; index: number }) {
  const { x, y, w, h, label } = room.hotspot
  // The lifted "sticker" is the very same illustration, cropped to the hotspot — so it can never drift out of alignment.
  const style: CSSProperties = {
    left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`,
    ['--bgw' as string]: `${10000 / w}%`, ['--bgh' as string]: `${10000 / h}%`,
    ['--bgx' as string]: w >= 100 ? '0%' : `${(x / (100 - w)) * 100}%`,
    ['--bgy' as string]: h >= 100 ? '0%' : `${(y / (100 - h)) * 100}%`,
    ['--bg' as string]: `url(${sceneImg})`,
    ['--d' as string]: `${index * 0.35}s`,
  }
  return (
    <button
      type="button"
      className={`hot hot--${label}${debug ? ' hot--debug' : ''}`}
      style={style}
      aria-label={`${room.object} — ${room.title}`}
      onClick={e => { setPopOrigin(e.currentTarget); onOpen(room.id) }}
    >
      <span className="hot__lift" aria-hidden />
      <span className="hot__pin" aria-hidden><img src={navIcons[room.nav]} alt="" /></span>
      <span className="hot__tag" aria-hidden>
        <img src={navIcons[room.nav]} alt="" />
        <span>
          <b>{room.title.toLowerCase()}</b>
          <em>click the {room.object.toLowerCase()} ↗</em>
        </span>
      </span>
    </button>
  )
}

export default function Bedroom({ onOpen }: Props) {
  const [peek, setPeek] = useState(false)
  const scroller = useRef<HTMLDivElement>(null)
  const { playing } = useAudio()

  // On small screens the room is a wider, swipeable stage: start in the middle.
  useEffect(() => {
    const el = scroller.current
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2
  }, [])

  return (
    <section className="hero" aria-label="Her bedroom — click objects to explore">
      <div className={`hero__copy${peek ? ' is-peeking' : ''}`}>
        <button className="hero__peek" type="button" onClick={() => setPeek(p => !p)} aria-pressed={peek}>
          {peek ? 'show headline ↑' : 'peek at the room ↓'}
        </button>
        <p className="hero__label">A LITTLE CULTURE, A LITTLE CHAOS.</p>
        <h1 className="hero__title">
          <span className="t-serif">you seem pretty tired</span>{' '}
          <span className="t-hand">for a girl whose</span>{' '}
          <span className="t-serif t-hl">dreams touch the sky.</span>
        </h1>
        <p className="hero__sub">the internet is loud, the world is moving, and you&rsquo;ve got approximately 47 tabs open in your brain. come in. we&rsquo;ve got things to talk about.</p>
        <a className="btn btn--cta" href="#room-index" onClick={e => { e.preventDefault(); document.getElementById('room-index')?.scrollIntoView({ behavior: 'smooth' }) }}>
          ENTER HER WORLD <span aria-hidden>→</span>
        </a>
        <Star className="d d-star1" /><Heart className="d d-heart1" /><Sparkle className="d d-spark1" />
      </div>

      <div className="hero__scroll" ref={scroller}>
        <div className="stage">
          <img className="stage__img" src={sceneImg} alt="An illustrated 90s-style pink bedroom: a girl in headphones lies on a gingham bed with a laptop and magazine, surrounded by a record player, vanity mirror, bookshelf, posters and a rotary phone." width={1536} height={1024} fetchPriority="high" decoding="async" />
          <div className="stage__dim" aria-hidden />
          {playing && <div className="notes" aria-hidden><span>♪</span><span>♫</span><span>♪</span></div>}
          {rooms.map((r, i) => <HotspotButton key={r.id} room={r} onOpen={onOpen} index={i} />)}
        </div>
      </div>

      <p className="hero__hint"><Squiggle className="hint-sq" /><span>swipe around &amp; tap the things in her room</span></p>
    </section>
  )
}
