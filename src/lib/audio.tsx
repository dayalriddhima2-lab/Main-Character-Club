import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { tracks } from '../content/tracks'
import { readStore, writeStore } from './storage'

interface AudioApi {
  track: (typeof tracks)[number]
  index: number
  playing: boolean
  loading: boolean
  error: string | null
  time: number
  duration: number
  volume: number
  muted: boolean
  multi: boolean
  toggle: () => void
  next: () => void
  prev: () => void
  seek: (t: number) => void
  setVolume: (v: number) => void
  toggleMute: () => void
}
const Ctx = createContext<AudioApi | null>(null)
export const useAudio = () => { const c = useContext(Ctx); if (!c) throw new Error('useAudio outside provider'); return c }

/**
 * ONE <audio> element for the whole site. It lives above the router/windows, so opening or closing windows
 * and moving between sections never recreates it or restarts the song. Playback only starts from a click on Play.
 */
export function AudioProvider({ children }: { children: ReactNode }) {
  const el = useRef<HTMLAudioElement>(null)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVol] = useState(() => readStore('mcc.volume', 0.7))
  const [muted, setMuted] = useState(() => readStore('mcc.muted', false))
  const track = tracks[index]
  const multi = tracks.length > 1
  const wantPlay = useRef(false)

  useEffect(() => { if (el.current) { el.current.volume = volume; el.current.muted = muted } }, [volume, muted])

  const play = useCallback(async () => {
    const a = el.current; if (!a) return
    wantPlay.current = true; setError(null); setLoading(a.readyState < 3)
    try { await a.play() } catch (e) {
      wantPlay.current = false; setLoading(false)
      if ((e as DOMException).name !== 'AbortError') setError("couldn't start the music. press play again, or check the audio file path in src/content/tracks.ts")
    }
  }, [])
  const pause = useCallback(() => { wantPlay.current = false; el.current?.pause() }, [])
  const toggle = useCallback(() => { (el.current?.paused ?? true) ? void play() : pause() }, [play, pause])
  const go = useCallback((i: number) => {
    setIndex(i); setTime(0); setDuration(0)
    // after the new src is applied, continue playing only if the visitor was already playing
    setTimeout(() => { if (wantPlay.current) void play() }, 0)
  }, [play])
  const next = useCallback(() => go((index + 1) % tracks.length), [go, index])
  const prev = useCallback(() => go((index - 1 + tracks.length) % tracks.length), [go, index])
  const seek = useCallback((t: number) => { if (el.current) { el.current.currentTime = t; setTime(t) } }, [])
  const setVolume = useCallback((v: number) => { setVol(v); writeStore('mcc.volume', v); if (v > 0 && muted) { setMuted(false); writeStore('mcc.muted', false) } }, [muted])
  const toggleMute = useCallback(() => setMuted(m => { writeStore('mcc.muted', !m); return !m }), [])

  const api = useMemo<AudioApi>(() => ({ track, index, playing, loading, error, time, duration, volume, muted, multi, toggle, next, prev, seek, setVolume, toggleMute }),
    [track, index, playing, loading, error, time, duration, volume, muted, multi, toggle, next, prev, seek, setVolume, toggleMute])

  return (
    <Ctx.Provider value={api}>
      <audio
        ref={el} src={track.src} preload="metadata" loop={!multi}
        onPlay={() => setPlaying(true)} onPause={() => { setPlaying(false); setLoading(false) }}
        onPlaying={() => setLoading(false)} onWaiting={() => wantPlay.current && setLoading(true)}
        onTimeUpdate={e => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={e => setDuration(e.currentTarget.duration)}
        onEnded={() => { if (multi) next() }}
        onError={() => { setPlaying(false); setLoading(false); setError(`couldn't load "${track.file}". check the file path in src/content/tracks.ts`) }}
      />
      {children}
    </Ctx.Provider>
  )
}

export const fmt = (s: number) => (isFinite(s) && s > 0 ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00')
