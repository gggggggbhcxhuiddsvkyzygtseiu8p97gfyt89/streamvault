import { useState, useEffect, useCallback, useRef } from 'react'
import {
  fetchTrending, fetchByCategory, searchVideos,
  fetchRelated, fetchVideo, CATEGORIES
} from '../data/youtube'

// ── generic fetch hook ────────────────────────────────────────
function useFetch(fetcher, deps = []) {
  const [data,    setData]    = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    setLoading(true)
    setError(null)
    fetcher()
      .then(d  => { if (mounted.current) { setData(d);  setLoading(false) } })
      .catch(e => { if (mounted.current) { setError(e); setLoading(false) } })
    return () => { mounted.current = false }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return { data, loading, error }
}

// ── trending ──────────────────────────────────────────────────
export function useTrending(max = 20) {
  return useFetch(() => fetchTrending(max), [max])
}

// ── category ─────────────────────────────────────────────────
export function useCategory(categoryId, max = 16) {
  return useFetch(() => fetchByCategory(categoryId, max), [categoryId, max])
}

// ── all category rows ─────────────────────────────────────────
export function useCategoryRows() {
  const [rows,    setRows]    = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      // fetch first 4 categories in parallel
      const cats = CATEGORIES.slice(0, 5)
      const results = await Promise.allSettled(
        cats.map(c => fetchByCategory(c.categoryId || '', 14).then(items => ({ ...c, items })))
      )
      if (!cancelled) {
        setRows(results.filter(r => r.status === 'fulfilled').map(r => r.value))
        setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  return { rows, loading }
}

// ── search ────────────────────────────────────────────────────
export function useYTSearch(query) {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const timer = useRef()

  useEffect(() => {
    if (!query.trim()) { setResults([]); return }
    setLoading(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      searchVideos(query, 12)
        .then(r  => { setResults(r); setLoading(false) })
        .catch(() => setLoading(false))
    }, 500)
    return () => clearTimeout(timer.current)
  }, [query])

  return { results, loading }
}

// ── related ───────────────────────────────────────────────────
export function useRelated(videoId) {
  return useFetch(() => fetchRelated(videoId, 12), [videoId])
}

// ── single video ──────────────────────────────────────────────
export function useVideo(videoId) {
  const [video,   setVideo]   = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    if (!videoId) return
    setLoading(true)
    fetchVideo(videoId)
      .then(v  => { setVideo(v);   setLoading(false) })
      .catch(e => { setError(e);   setLoading(false) })
  }, [videoId])

  return { video, loading, error }
}

// ── watchlist (localStorage) ──────────────────────────────────
export function useWatchlist() {
  const [list, setList] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sv_watchlist') || '[]') }
    catch { return [] }
  })
  useEffect(() => {
    localStorage.setItem('sv_watchlist', JSON.stringify(list))
  }, [list])
  const toggle = useCallback(id => setList(l => l.includes(id) ? l.filter(x => x !== id) : [...l, id]), [])
  const has    = useCallback(id => list.includes(id), [list])
  return { list, toggle, has }
}

// ── watch history ─────────────────────────────────────────────
export function useHistory() {
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sv_history') || '[]') }
    catch { return [] }
  })
  const addToHistory = useCallback(video => {
    setHistory(h => {
      const filtered = h.filter(v => v.id !== video.id)
      const next = [video, ...filtered].slice(0, 20)
      localStorage.setItem('sv_history', JSON.stringify(next))
      return next
    })
  }, [])
  return { history, addToHistory }
}
