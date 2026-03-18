import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import MovieCard from '../components/MovieCard'
import { MOVIES, GENRES } from '../data/movies'
import styles from './Browse.module.css'

const SORT_OPTIONS = [
  { value: 'rating', label: 'Top Rated' },
  { value: 'year',   label: 'Newest' },
  { value: 'title',  label: 'A – Z' },
]

export default function Browse({ onWatchlist, isOnWatchlist, title = 'All Movies' }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [genre,  setGenre]  = useState(searchParams.get('genre') || 'all')
  const [sort,   setSort]   = useState('rating')
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(timeout)
  }, [])

  useEffect(() => {
    const g = searchParams.get('genre')
    if (g) setGenre(g)
  }, [searchParams])

  function selectGenre(g) {
    setGenre(g)
    setSearchParams(g !== 'all' ? { genre: g } : {})
  }

  const filtered = MOVIES
    .filter(m => genre === 'all' || m.genre === genre)
    .sort((a, b) => {
      if (sort === 'rating') return parseFloat(b.rating) - parseFloat(a.rating)
      if (sort === 'year')   return b.year - a.year
      return a.title.localeCompare(b.title)
    })

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <h1 className={styles.title}>{title}</h1>
        <select
          className={styles.sortSelect}
          value={sort}
          onChange={e => setSort(e.target.value)}
        >
          {SORT_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* Genre pills */}
      <div className={styles.genres}>
        {GENRES.map(g => (
          <button
            key={g.id}
            className={`${styles.pill} ${genre === g.id ? styles.pillActive : ''}`}
            onClick={() => selectGenre(g.id)}
          >
            {g.label}
          </button>
        ))}
      </div>

      {/* Count */}
      <p className={styles.count}>{filtered.length} titles</p>

      {/* Grid */}
      <div className={`${styles.grid} ${loaded ? styles.loaded : ''}`}>
        {filtered.map((movie, i) => (
          <div
            key={movie.id}
            className={styles.gridItem}
            style={{ animationDelay: `${Math.min(i * 40, 600)}ms` }}
          >
            <MovieCard
              movie={movie}
              onWatchlist={onWatchlist}
              isOnWatchlist={isOnWatchlist}
            />
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className={styles.empty}>
          <span>😶</span>
          <p>No titles found in this genre.</p>
        </div>
      )}
    </main>
  )
}
