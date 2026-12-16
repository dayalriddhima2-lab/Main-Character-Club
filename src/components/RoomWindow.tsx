import { useEffect, useRef } from 'react'
import { articleById, articlesFor } from '../content/articles'
import { rooms } from '../content/rooms'
import type { Room, RoomId } from '../content/types'
import { navIcons } from '../assets'
import RetroWindow from './RetroWindow'
import { MiniPlayer } from './Players'
import ArticleReader from './ArticleReader'
import InternetDiaries from '../rooms/InternetDiaries'
import AestheticFiles from '../rooms/AestheticFiles'
import CultureEdit from '../rooms/CultureEdit'
import CreativeRoom from '../rooms/CreativeRoom'
import BrandBehaviour from '../rooms/BrandBehaviour'
import MusicFeatures from '../rooms/MusicFeatures'
import BollywoodFilm from '../rooms/BollywoodFilm'
import Fashion from '../rooms/Fashion'
import Clubhouse from '../rooms/Clubhouse'
import type { LayoutProps } from '../rooms/types'
import type { ComponentType } from 'react'

const layouts: Record<RoomId, ComponentType<LayoutProps>> = {
  'internet-diaries': InternetDiaries, 'aesthetic-files': AestheticFiles, 'culture-edit': CultureEdit,
  'creative-room': CreativeRoom, 'brand-behaviour': BrandBehaviour, music: MusicFeatures,
  'bollywood-film': BollywoodFilm, fashion: Fashion, clubhouse: Clubhouse,
}

interface Props { room: Room; articleId?: string; go: (room?: RoomId, article?: string) => void }

export default function RoomWindow({ room, articleId, go }: Props) {
  const Layout = layouts[room.id]
  const items = articlesFor(room.id)
  const article = articleId ? articleById(articleId) : undefined
  const body = useRef<HTMLDivElement>(null)
  useEffect(() => { document.querySelector('[data-scroll]')?.scrollTo({ top: 0 }) }, [room.id])

  return (
    <RetroWindow
      title={article ? `${room.windowTitle} › ${article.id}` : room.windowTitle}
      accent={room.accent}
      onClose={() => go()}
      taskbar={
        <>
          <button type="button" className="start" onClick={() => go()}>← back to the bedroom</button>
          <MiniPlayer variant="task" />
          <div className="task__icons" role="navigation" aria-label="Jump to another section">
            {rooms.map(r => (
              <button key={r.id} type="button" className={r.id === room.id ? 'on' : ''} onClick={() => go(r.id)} title={r.title.toLowerCase()} aria-label={r.title} aria-current={r.id === room.id}>
                <img src={navIcons[r.nav]} alt="" />
              </button>
            ))}
          </div>
        </>
      }
    >
      <div ref={body} className="roomwrap">
        <header className="roomhead">
          <img src={navIcons[room.nav]} alt="" className="roomhead__ico" />
          <div>
            <p className="hand">{room.heading}</p>
            <h2 className="roomhead__t"><span>{room.title}</span></h2>
            <p className="roomhead__b">{room.blurb}</p>
          </div>
        </header>
        {article
          ? <ArticleReader a={article} roomTitle={room.title} onBack={() => go(room.id)} onOpen={(r, id) => go(r as RoomId, id)} />
          : <Layout room={room} items={items} open={id => go(room.id, id)} />}
      </div>
    </RetroWindow>
  )
}
