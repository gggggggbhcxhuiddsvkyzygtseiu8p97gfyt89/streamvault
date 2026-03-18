import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { fmtViews, fmtDate, fmtDuration } from '../data/youtube'
import styles from './VideoCard.module.css'

export default function VideoCard({ video, onWatchlist, isOnWatchlist, size = 'md' }) {
  const [imgErr, setImgErr] = useState(false)
  const navigate = useNavigate()
  const inList   = isOnWatchlist(video.id)

  function handleWatchlist(e) {
    e.stopPropagation()
    onWatchlist(video.id)
  }

  return (
    <div
      className={`${styles.card} ${styles[size]}`}
      onClick={() => navigate(`/watch/${video.id}`)}
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && navigate(`/watch/${video.id}`)}
    >
      {/* Thumbnail */}
      <div className={styles.thumb}>
        {!imgErr
          ? <img src={video.thumb} alt={video.title} loading="lazy" onError={() => setImgErr(true)} />
          : <div className={styles.thumbFallback}><PlayFallback /></div>
        }
        {video.live && <span className={styles.liveBadge}>● LIVE</span>}
        {video.duration && !video.live && (
          <span className={styles.duration}>{fmtDuration(video.duration)}</span>
        )}
        <div className={styles.overlay}>
          <div className={styles.playCircle}><PlayIcon /></div>
          <button
            className={`${styles.listBtn} ${inList ? styles.inList : ''}`}
            onClick={handleWatchlist}
            aria-label="Watchlist"
          >
            {inList ? <CheckIcon /> : <PlusIcon />}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className={styles.info}>
        <div className={styles.channelAvatar}>
          {video.channel?.[0]?.toUpperCase() || 'Y'}
        </div>
        <div className={styles.meta}>
          <p className={styles.title}>{video.title}</p>
          <p className={styles.channel}>{video.channel}</p>
          <p className={styles.stats}>
            {fmtViews(video.views)}
            {video.published && <> · {fmtDate(video.published)}</>}
          </p>
        </div>
      </div>
    </div>
  )
}

function PlayIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
}
function PlusIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
}
function CheckIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
}
function PlayFallback() {
  return <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><polygon points="5,3 19,12 5,21"/></svg>
}
