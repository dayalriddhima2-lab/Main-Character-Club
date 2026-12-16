import { useEffect, useRef, useState, type ReactNode } from 'react'
import { popOrigin } from '../hooks/useRoute'

interface Props { title: string; accent: string; onClose: () => void; children: ReactNode; taskbar?: ReactNode }

/** A retro computer-style window: title bar, working close + maximise buttons, Esc to close, focus handling. */
export default function RetroWindow({ title, accent, onClose, children, taskbar }: Props) {
  const [max, setMax] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') { // keep focus inside the window
        const f = bodyRef.current?.closest('.win')?.querySelectorAll<HTMLElement>('button, a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])')
        if (!f || !f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', k)
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = prev; opener?.focus?.() }
  }, [onClose])

  return (
    <div className="scrim" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div
        className={`win${max ? ' win--max' : ''}`}
        role="dialog" aria-modal="true" aria-label={title}
        style={{ ['--accent' as string]: accent, ['--ox' as string]: `${popOrigin.x}%`, ['--oy' as string]: `${popOrigin.y}%` }}
      >
        <div className="win__bar">
          <span className="win__ico" aria-hidden>♡</span>
          <span className="win__title">{title}</span>
          <button type="button" className="win__btn" onClick={() => setMax(m => !m)} aria-label={max ? 'Restore window size' : 'Maximise window'} title={max ? 'restore' : 'maximise'}>{max ? '❐' : '□'}</button>
          <button type="button" className="win__btn win__btn--x" ref={closeRef} onClick={onClose} aria-label="Close window and go back to the bedroom" title="close">×</button>
        </div>
        <div className="win__body" ref={bodyRef} data-scroll>{children}</div>
        {taskbar && <div className="win__task">{taskbar}</div>}
      </div>
    </div>
  )
}
