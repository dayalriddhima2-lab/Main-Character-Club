import { useCallback, useEffect, useState } from 'react'
import type { RoomId } from '../content/types'

export interface Route { room?: RoomId; article?: string }

const parse = (hash: string): Route => {
  const m = hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  if (m[0] === 'room' && m[1]) return { room: m[1] as RoomId, article: m[2] }
  return {}
}

/** Where the last click happened (as % of viewport) so windows can "pop" out of the clicked object. */
export const popOrigin = { x: 50, y: 50 }
export const setPopOrigin = (el: Element) => {
  const r = el.getBoundingClientRect()
  popOrigin.x = ((r.left + r.width / 2) / window.innerWidth) * 100
  popOrigin.y = ((r.top + r.height / 2) / window.innerHeight) * 100
}

export function useRoute() {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash))
  useEffect(() => {
    const on = () => setRoute(parse(window.location.hash))
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const open = useCallback((room?: RoomId, article?: string) => {
    window.location.hash = room ? `#/room/${room}${article ? '/' + article : ''}` : '#/'
  }, [])
  return { route, open }
}
