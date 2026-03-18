import { useState, useEffect, useCallback } from 'react'
import { MOVIES } from '../data/movies'

/* ── WATCHLIST ── */
export function useWatchlist() {
  const [list, setList] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sv_watchlist') || '[]') }
    catch { return [] }
  })
  useEffect(() => {
    localStorage.setItem('sv_watchlist', JSON.stringify(list))
  }, [list])
  const toggle  = useCallback(id => setList(l => l.includes(id) ? l.filter(x=>x!==id) : [...l,id]), [])
  const has     = useCallback(id => list.includes(id), [list])
  const items   = MOVIES.filter(m => list.includes(m.id))
  return { list, toggle, has, items }
}

/* ── CONTINUE WATCHING (persisted progress) ── */
export function useContinue() {
  const [progress, setProgress] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sv_progress') || '{}') }
    catch { return {} }
  })
  const setWatch = useCallback((id, pct) => {
    setProgress(p => {
      const next = { ...p, [id]: pct }
      localStorage.setItem('sv_progress', JSON.stringify(next))
      return next
    })
  }, [])
  const items = MOVIES.filter(m => progress[m.id] != null && progress[m.id] < 98)
    .map(m => ({ ...m, progress: progress[m.id] }))
  return { progress, setWatch, items }
}

/* ── SEARCH ── */
export function useSearch(query) {
  const [results, setResults] = useState([])
  useEffect(() => {
    if (!query.trim()) { setResults([]); return }
    const q = query.toLowerCase()
    setResults(MOVIES.filter(m =>
      m.title.toLowerCase().includes(q) ||
      m.genre.toLowerCase().includes(q) ||
      m.cast.some(c => c.toLowerCase().includes(q))
    ))
  }, [query])
  return results
}
