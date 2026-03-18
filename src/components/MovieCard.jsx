import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './MovieCard.module.css'

export default function MovieCard({ movie, onWatchlist, isOnWatchlist, progress }) {
  const [hovered, setHovered] = useState(false)
  const navigate = useNavigate()

  function handlePlay(e) {
    e.stopPropagation()
    navigate(`/watch/${movie.id}`)
  }
  function handleWatchlist(e) {
    e.stopPropagation()
    onWatchlist(movie.id)
  }

  const inList = isOnWatchlist(movie.id)

  return (
    <div
      className={`${styles.card} ${hovered ? styles.hovered : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/watch/${movie.id}`)}
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && navigate(`/watch/${movie.id}`)}
    >
      {/* Thumbnail */}
      <div className={styles.thumb}>
        <img src={movie.thumb} alt={movie.title} loading="lazy" />
        {movie.tag && <span className={styles.tag}>{movie.tag}</span>}
        {progress != null && (
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${progress}%` }} />
          </div>
        )}
      </div>

      {/* Hover preview */}
      <div className={styles.preview}>
        <img src={movie.hero} alt={movie.title} className={styles.previewImg} />
        <div className={styles.previewGrad} />
        <div className={styles.previewContent}>
          <div className={styles.previewActions}>
            <button className={styles.playBtn} onClick={handlePlay} aria-label="Play">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
            </button>
            <button
              className={`${styles.listBtn} ${inList ? styles.inList : ''}`}
              onClick={handleWatchlist}
              aria-label="Add to list"
            >
              {inList
                ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              }
            </button>
            <button className={styles.infoBtn} onClick={handlePlay} aria-label="Info">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
            </button>
          </div>
          <div className={styles.previewTitle}>{movie.title}</div>
          <div className={styles.previewMeta}>
            <span className={styles.rating}>★ {movie.rating}</span>
            <span>{movie.year}</span>
            <span>{movie.duration}</span>
          </div>
          <div className={styles.previewGenre}>{movie.genre}</div>
        </div>
      </div>
    </div>
  )
}
