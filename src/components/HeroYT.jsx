import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { fmtViews, fmtDate } from '../data/youtube'
import styles from './HeroYT.module.css'

export default function HeroYT({ videos = [], loading, onWatchlist, isOnWatchlist }) {
  const [current,  setCurrent]  = useState(0)
  const [animating, setAnimating] = useState(false)
  const navigate = useNavigate()

  const featured = videos.slice(0, 5)
  const movie    = featured[current]

  const go = useCallback((idx) => {
    if (animating || !featured.length) return
    setAnimating(true)
    setTimeout(() => { setCurrent(idx); setAnimating(false) }, 300)
  }, [animating, featured.length])

  const next = useCallback(() => go((current + 1) % (featured.length || 1)), [current, go, featured.length])

  useEffect(() => {
    if (!featured.length) return
    const t = setInterval(next, 8000)
    return () => clearInterval(t)
  }, [next, featured.length])

  if (loading) return <div className={styles.heroSkeleton}><div className={styles.heroSkeletonInner} /></div>
  if (!movie)  return null

  return (
    <section className={styles.hero}>
      {/* BG images */}
      {featured.map((v, i) => (
        <div
          key={v.id}
          className={`${styles.bg} ${i === current ? styles.bgActive : ''}`}
          style={{ backgroundImage: `url(${v.thumb})` }}
        />
      ))}
      <div className={styles.gradLeft} />
      <div className={styles.gradBottom} />
      <div className={styles.gradTop} />

      {/* Content */}
      <div className={`${styles.content} ${animating ? styles.hiding : styles.showing}`}>
        {movie.live && <span className={styles.livePill}>● LIVE NOW</span>}
        <h1 className={styles.title}>{movie.title}</h1>
        <div className={styles.meta}>
          <span className={styles.channel}>{movie.channel}</span>
          <span>{fmtViews(movie.views)}</span>
          <span>{fmtDate(movie.published)}</span>
        </div>
        {movie.description && (
          <p className={styles.desc}>{movie.description.slice(0, 160)}{movie.description.length > 160 ? '…' : ''}</p>
        )}
        <div className={styles.actions}>
          <button className={styles.btnPlay} onClick={() => navigate(`/watch/${movie.id}`)}>
            <PlayIcon /> Play Now
          </button>
          <button className={styles.btnInfo} onClick={() => navigate(`/watch/${movie.id}`)}>
            <InfoIcon /> More Info
          </button>
          <button
            className={`${styles.btnList} ${isOnWatchlist(movie.id) ? styles.inList : ''}`}
            onClick={() => onWatchlist(movie.id)}
          >
            {isOnWatchlist(movie.id) ? <CheckIcon /> : <PlusIcon />}
          </button>
        </div>
      </div>

      {/* Dots */}
      <div className={styles.dots}>
        {featured.map((_, i) => (
          <button key={i} className={`${styles.dot} ${i === current ? styles.dotActive : ''}`} onClick={() => go(i)} />
        ))}
      </div>

      {/* Arrows */}
      <button className={`${styles.arrow} ${styles.arrowL}`} onClick={() => go((current - 1 + featured.length) % featured.length)}><ChevL /></button>
      <button className={`${styles.arrow} ${styles.arrowR}`} onClick={next}><ChevR /></button>
    </section>
  )
}

const PlayIcon  = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
const InfoIcon  = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
const PlusIcon  = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
const CheckIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
const ChevL     = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
const ChevR     = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
