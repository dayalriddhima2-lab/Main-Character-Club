import { useEffect, useState } from 'react'
import { rooms } from '../content/rooms'
import type { RoomId } from '../content/types'
import { navIcons } from '../assets'
import { Star } from './Doodles'
import { CdPlayer, MiniPlayer } from './Players'

interface Props { onOpen: (id: RoomId) => void; onHome: (scrollTo?: string) => void; current?: RoomId }

export function RoomList({ onOpen, current, compact = false, onPick }: { onOpen: Props['onOpen']; current?: RoomId; compact?: boolean; onPick?: () => void }) {
  return (
    <ul className={`rlist${compact ? ' rlist--compact' : ''}`}>
      {rooms.map(r => (
        <li key={r.id}>
          <button type="button" className={current === r.id ? 'is-on' : ''} onClick={() => { onPick?.(); onOpen(r.id) }}>
            <img src={navIcons[r.nav]} alt="" loading="lazy" />
            <span><b>{r.title.toLowerCase()}</b>{!compact && <em>{r.blurb}</em>}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}

export default function Header({ onOpen, onHome, current }: Props) {
  const [menu, setMenu] = useState(false)
  const [panel, setPanel] = useState(false)
  useEffect(() => { if (current) setPanel(false) }, [current])
  useEffect(() => {
    if (!menu) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [menu])

  return (
    <header className="topbar">
      <a className="logo" href="#/" onClick={e => { e.preventDefault(); onHome() }} aria-label="The Main Character Club — home">
        <span className="logo__the">THE MAIN</span>
        <span className="logo__main">Character Club</span>
        <Star className="logo__star" />
      </a>
      <p className="topbar__tag">life&rsquo;s happening. make it interesting.</p>
      <nav className="topbar__nav" aria-label="Main">
        <button type="button" onClick={() => onHome()}>her room</button>
        <button type="button" onClick={() => onHome('latest')}>latest</button>
        <button type="button" onClick={() => onHome('room-index')}>all sections</button>
        <button type="button" className="btn btn--sm" onClick={() => onOpen('clubhouse')}>say hello ♡</button>
      </nav>
      <div className="bar-player"><MiniPlayer variant="bar" expanded={panel} onExpand={() => setPanel(v => !v)} /></div>
      {panel && <div className="panel-pop"><CdPlayer onMinimise={() => setPanel(false)} /></div>}
      <button type="button" className="burger" aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu(m => !m)}>
        <span className="sr">menu</span><i /><i /><i />
      </button>
      {menu && (
        <div id="mobile-menu" className="drawer" role="dialog" aria-label="Site sections">
          <button type="button" className="drawer__x" onClick={() => setMenu(false)} aria-label="Close menu">×</button>
          <p className="hand">okay, you&rsquo;re here. pick a room:</p>
          <RoomList onOpen={onOpen} current={current} compact onPick={() => setMenu(false)} />
          <div className="drawer__links">
            <button type="button" onClick={() => { setMenu(false); onHome() }}>↑ back to her bedroom</button>
            <button type="button" onClick={() => { setMenu(false); onHome('latest') }}>latest stories</button>
          </div>
        </div>
      )}
    </header>
  )
}
