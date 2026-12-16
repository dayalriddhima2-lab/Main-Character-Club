import { fmt, useAudio } from '../lib/audio'
import { Cherry, Heart, Star } from './Doodles'

/** The spinning disc. Rotation is paused (not reset) with the music. */
export const Disc = ({ size = 84 }: { size?: number }) => {
  const { playing } = useAudio()
  return <span className={`cd${playing ? ' is-on' : ''}`} style={{ width: size, height: size }} aria-hidden />
}

const PlayIcon = ({ on }: { on: boolean }) => on
  ? <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><rect x="5" y="4" width="5" height="16" rx="1.2" fill="currentColor" /><rect x="14" y="4" width="5" height="16" rx="1.2" fill="currentColor" /></svg>
  : <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><path d="M7 4.500v15l12-7.500Z" fill="currentColor" /></svg>
const SpeakerIcon = ({ muted }: { muted: boolean }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 9.500h3.500L12 5.500v13L7.500 14.500H4Z" fill="currentColor" />
    {muted ? <path d="M16 9l5 6M21 9l-5 6" /> : <><path d="M15.500 9.500a3.500 3.500 0 0 1 0 5" /><path d="M18 7a7 7 0 0 1 0 10" /></>}
  </svg>
)

/** Compact pill used in the site header and in each window's taskbar. */
export function MiniPlayer({ variant, expanded, onExpand }: { variant: 'bar' | 'task'; expanded?: boolean; onExpand?: () => void }) {
  const a = useAudio()
  return (
    <div className={`mini mini--${variant}${a.playing ? ' is-on' : ''}`} role="group" aria-label="Music player">
      <Disc size={variant === 'bar' ? 34 : 26} />
      <button type="button" className="mini__t" onClick={onExpand} disabled={!onExpand} title={onExpand ? (expanded ? 'minimise player' : 'open player') : a.track.title} aria-expanded={onExpand ? expanded : undefined}>
        <span className="mini__title">{a.error ? 'audio problem' : a.track.title}</span>
        <span className="mini__sub">{a.error ? 'see the player' : a.playing ? 'now playing ♪' : 'press play ♡'}</span>
      </button>
      <button type="button" className="key key--sm" onClick={a.toggle} aria-label={a.playing ? 'Pause music' : 'Play music'} aria-pressed={a.playing}><PlayIcon on={a.playing} /></button>
      <button type="button" className="key key--sm key--ghost" onClick={a.toggleMute} aria-label={a.muted ? 'Unmute' : 'Mute'} aria-pressed={a.muted}><SpeakerIcon muted={a.muted || a.volume === 0} /></button>
    </div>
  )
}

/** The full "portable CD player" object. */
export function CdPlayer({ onMinimise }: { onMinimise: () => void }) {
  const a = useAudio()
  return (
    <section className={`cdp${a.playing ? ' is-on' : ''}`} aria-label="Retro CD player">
      <div className="cdp__top">
        <span className="cdp__brand">MC-90 <i>portable cd</i></span>
        <button type="button" className="key key--sm key--ghost" onClick={onMinimise} aria-label="Minimise player" title="minimise">–</button>
      </div>
      <div className="cdp__main">
        <div className="cdp__lid">
          <Disc size={104} />
          <Heart className="cdp__heart" /><Star className="cdp__star" /><Cherry className="cdp__cherry" />
        </div>
        <div className="cdp__side">
          <div className="lcd" aria-live="polite">
            <span className="lcd__state">{a.error ? 'ERR' : a.loading ? 'LOADING…' : a.playing ? '▶ PLAY' : '❚❚ PAUSE'}</span>
            <span className="lcd__title">{a.track.title}</span>
            {a.track.artist && <span className="lcd__artist">{a.track.artist}</span>}
            <span className="lcd__time">{fmt(a.time)} / {fmt(a.duration)}</span>
            <span className="eq" aria-hidden><i /><i /><i /><i /><i /></span>
          </div>
          <label className="sr" htmlFor="cdp-seek">Seek</label>
          <input id="cdp-seek" className="range" type="range" min={0} max={Math.max(1, a.duration)} step={1} value={Math.min(a.time, a.duration || 0)} onChange={e => a.seek(Number(e.target.value))} disabled={!a.duration} />
        </div>
      </div>
      {a.error && <p className="cdp__err" role="alert">{a.error}</p>}
      <div className="cdp__keys">
        {a.multi && <button type="button" className="key" onClick={a.prev} aria-label="Previous track">⏮</button>}
        <button type="button" className="key key--big" onClick={a.toggle} aria-label={a.playing ? 'Pause music' : 'Play music'} aria-pressed={a.playing}><PlayIcon on={a.playing} /> <span>{a.playing ? 'PAUSE' : 'PLAY'}</span></button>
        {a.multi && <button type="button" className="key" onClick={a.next} aria-label="Next track">⏭</button>}
        <button type="button" className="key key--ghost" onClick={a.toggleMute} aria-label={a.muted ? 'Unmute' : 'Mute'} aria-pressed={a.muted}><SpeakerIcon muted={a.muted || a.volume === 0} /></button>
        <label className="vol"><span className="sr">Volume</span>
          <input className="range" type="range" min={0} max={1} step={0.01} value={a.muted ? 0 : a.volume} onChange={e => a.setVolume(Number(e.target.value))} aria-label="Volume" />
        </label>
      </div>
      <p className="cdp__note">press play to start. it keeps going while you wander.</p>
    </section>
  )
}
