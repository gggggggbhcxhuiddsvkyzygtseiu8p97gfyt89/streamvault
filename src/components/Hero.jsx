import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { HERO_SLIDES } from '../data/movies'
import styles from './Hero.module.css'

export default function Hero({ onWatchlist, isOnWatchlist }) {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)
  const navigate = useNavigate()
  const movie = HERO_SLIDES[current]

  const go = useCallback((idx) => {
    if (animating) return
    setAnimating(true)
    setTimeout(() => {
      setCurrent(idx)
      setAnimating(false)
    }, 300)
  }, [animating])

  const next = useCallback(() => go((current + 1) % HERO_SLIDES.length), [current, go])

  useEffect(() => {
    const t = setInterval(next, 7000)
    return () => clearInterval(t)
  }, [next])

  return (
    <section className={styles.hero}>
      {/* Background slides */}
      {HERO_SLIDES.map((m, i) => (
        <div
          key={m.id}
          className={`${styles.bg} ${i === current ? styles.bgActive : ''}`}
          style={{ backgroundImage: `url(${m.hero})` }}
        />
      ))}

      {/* Gradient overlays */}
      <div className={styles.gradLeft} />
      <div className={styles.gradBottom} />
      <div className={styles.gradTop} />

      {/* Content */}
      <div className={`${styles.content} ${animating ? styles.hiding : styles.showing}`}>
        {movie.tag && <span className={styles.tag}>{movie.tag}</span>}
        <h1 className={styles.title}>{movie.title}</h1>
        <div className={styles.meta}>
          <span className={styles.rating}>★ {movie.rating}</span>
          <span>{movie.year}</span>
          <span>{movie.duration}</span>
          <span className={styles.genrePill}>{movie.genre}</span>
        </div>
        <p className={styles.desc}>{movie.description}</p>
        <div className={styles.cast}>
          {movie.cast.map((c, i) => (
            <span key={i} className={styles.castMember}>{c}{i < movie.cast.length - 1 ? ', ' : ''}</span>
          ))}
        </div>
        <div className={styles.actions}>
          <button className={styles.btnPlay} onClick={() => navigate(`/watch/${movie.id}`)}>
            <PlayIcon /> Play
          </button>
          <button className={styles.btnInfo} onClick={() => navigate(`/watch/${movie.id}`)}>
            <InfoIcon /> More Info
          </button>
          <button
            className={`${styles.btnWatchlist} ${isOnWatchlist(movie.id) ? styles.inList : ''}`}
            onClick={() => onWatchlist(movie.id)}
            aria-label="Add to watchlist"
          >
            {isOnWatchlist(movie.id) ? <CheckIcon /> : <PlusIcon />}
          </button>
        </div>
      </div>

      {/* Slide indicators */}
      <div className={styles.dots}>
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
            onClick={() => go(i)}
          />
        ))}
      </div>

      {/* Arrow nav */}
      <button className={`${styles.arrow} ${styles.arrowLeft}`} onClick={() => go((current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}>
        <ChevronLeft />
      </button>
      <button className={`${styles.arrow} ${styles.arrowRight}`} onClick={next}>
        <ChevronRight />
      </button>
    </section>
  )
}

function PlayIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
}
function InfoIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
}
function PlusIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
}
function CheckIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
}
function ChevronLeft() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
}
function ChevronRight() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
}
