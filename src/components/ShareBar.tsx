import { useRef, useState } from 'react'

/** Native share sheet where the browser has one, copy-link otherwise (and a select-me field if copying is blocked). */
export default function ShareBar({ title, hash }: { title: string; hash: string }) {
  const [msg, setMsg] = useState('')
  const [manual, setManual] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const url = `${window.location.href.split('#')[0]}${hash}`
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setMsg('link copied ♡'); setManual(false) }
    catch { setManual(true); setMsg('copy this link:'); setTimeout(() => input.current?.select(), 30) }
  }
  const share = async () => {
    if (typeof navigator.share === 'function') {
      try { await navigator.share({ title, text: title, url }); return } catch (e) { if ((e as DOMException).name === 'AbortError') return }
    }
    await copy()
  }
  const canNative = typeof navigator !== 'undefined' && typeof navigator.share === 'function'
  return (
    <div className="share" role="group" aria-label="Share this article">
      <span className="hand">send it to the group chat:</span>
      <button type="button" className="btn btn--sm" onClick={share}>{canNative ? 'share ↗' : 'copy link'}</button>
      {canNative && <button type="button" className="btn btn--sm btn--ghost" onClick={copy}>copy link</button>}
      <span className="share__msg" role="status" aria-live="polite">{msg}</span>
      {manual && <input ref={input} className="share__url" readOnly value={url} aria-label="Article link" onFocus={e => e.currentTarget.select()} />}
    </div>
  )
}
