import { useCallback, useState } from 'react'

/** localStorage that never throws (private windows, blocked storage, etc.). */
export function readStore<T>(key: string, fallback: T): T {
  try { const v = localStorage.getItem(key); return v ? (JSON.parse(v) as T) : fallback } catch { return fallback }
}
export function writeStore<T>(key: string, value: T) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* ignore */ }
}
export function useStored<T>(key: string, initial: T) {
  const [v, setV] = useState<T>(() => readStore(key, initial))
  const set = useCallback((next: T | ((p: T) => T)) => {
    setV(prev => { const n = typeof next === 'function' ? (next as (p: T) => T)(prev) : next; writeStore(key, n); return n })
  }, [key])
  return [v, set] as const
}
