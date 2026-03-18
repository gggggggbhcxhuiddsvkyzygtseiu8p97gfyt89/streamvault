import { useRef, useState } from 'react'
import MovieCard from './MovieCard'
import styles from './MovieRow.module.css'

export default function MovieRow({ row, onWatchlist, isOnWatchlist, progressMap = {} }) {
  const rowRef  = useRef()
  const [showLeft,  setShowLeft]  = useState(false)
  const [showRight, setShowRight] = useState(true)

  function scroll(dir) {
    const el = rowRef.current
    if (!el) return
    el.scrollBy({ left: dir * 680, behavior: 'smooth' })
  }

  function onScroll() {
    const el = rowRef.current
    if (!el) return
    setShowLeft(el.scrollLeft > 20)
    setShowRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 20)
  }

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>{row.label}</h2>
      <div className={styles.wrapper}>
        {showLeft && (
          <button className={`${styles.chevron} ${styles.chevLeft}`} onClick={() => scroll(-1)} aria-label="Scroll left">
            <ChevLeft />
          </button>
        )}
        <div className={`scroll-row ${styles.row}`} ref={rowRef} onScroll={onScroll}>
          {row.items.filter(Boolean).map(movie => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onWatchlist={onWatchlist}
              isOnWatchlist={isOnWatchlist}
              progress={progressMap[movie.id]}
            />
          ))}
        </div>
        {showRight && (
          <button className={`${styles.chevron} ${styles.chevRight}`} onClick={() => scroll(1)} aria-label="Scroll right">
            <ChevRight />
          </button>
        )}
      </div>
    </section>
  )
}

function ChevLeft() {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
}
function ChevRight() {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
}
