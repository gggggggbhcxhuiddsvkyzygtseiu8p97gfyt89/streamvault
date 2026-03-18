import { useRef, useState } from 'react'
import VideoCard from './VideoCard'
import styles from './VideoRow.module.css'

export default function VideoRow({ label, videos, loading, onWatchlist, isOnWatchlist }) {
  const rowRef = useRef()
  const [showLeft,  setShowLeft]  = useState(false)
  const [showRight, setShowRight] = useState(true)

  function scroll(dir) {
    rowRef.current?.scrollBy({ left: dir * 700, behavior: 'smooth' })
  }
  function onScroll() {
    const el = rowRef.current; if (!el) return
    setShowLeft(el.scrollLeft > 20)
    setShowRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 20)
  }

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>{label}</h2>
      <div className={styles.wrapper}>
        {showLeft && (
          <button className={`${styles.chev} ${styles.chevLeft}`} onClick={() => scroll(-1)}>
            <Chev dir="left" />
          </button>
        )}
        <div className={`scroll-row ${styles.row}`} ref={rowRef} onScroll={onScroll}>
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : videos.map(v => (
                <VideoCard
                  key={v.id}
                  video={v}
                  onWatchlist={onWatchlist}
                  isOnWatchlist={isOnWatchlist}
                />
              ))
          }
        </div>
        {showRight && (
          <button className={`${styles.chev} ${styles.chevRight}`} onClick={() => scroll(1)}>
            <Chev dir="right" />
          </button>
        )}
      </div>
    </section>
  )
}

function SkeletonCard() {
  return (
    <div style={{ flexShrink: 0, width: 280 }}>
      <div className="skeleton" style={{ width: '100%', aspectRatio: '16/9', borderRadius: 8 }} />
      <div style={{ display: 'flex', gap: 10, padding: '10px 2px' }}>
        <div className="skeleton" style={{ width: 34, height: 34, borderRadius: '50%', flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <div className="skeleton" style={{ height: 13, borderRadius: 4, marginBottom: 6 }} />
          <div className="skeleton" style={{ height: 11, width: '60%', borderRadius: 4 }} />
        </div>
      </div>
    </div>
  )
}

function Chev({ dir }) {
  return dir === 'left'
    ? <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
    : <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
}
