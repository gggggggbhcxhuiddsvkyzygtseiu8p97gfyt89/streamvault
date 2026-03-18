import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useVideo, useRelated } from '../hooks/youtube'
import { fmtViews, fmtDate, fmtDuration } from '../data/youtube'
import VideoCard from '../components/VideoCard'
import styles from './WatchYT.module.css'

export default function Watch({ onWatchlist, isOnWatchlist }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const { video,   loading: vLoad } = useVideo(id)
  const { data: related, loading: rLoad } = useRelated(id)
  const [autoplay, setAutoplay] = useState(true)
  const inList = isOnWatchlist(id)

  useEffect(() => { window.scrollTo(0, 0) }, [id])

  if (vLoad) return <LoadingScreen />

  if (!video) return (
    <div className={styles.notFound}>
      <h2>Video not found</h2>
      <button onClick={() => navigate('/')}>← Back to Home</button>
    </div>
  )

  const embedSrc = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`

  return (
    <main className={styles.main}>
      <div className={styles.layout}>
        {/* ── LEFT: Player + info ── */}
        <div className={styles.left}>
          {/* Back */}
          <button className={styles.backBtn} onClick={() => navigate(-1)}>
            <ArrowLeft /> Back
          </button>

          {/* Player */}
          <div className={styles.playerWrap}>
            <iframe
              className={styles.player}
              src={embedSrc}
              title={video.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          {/* Title & actions */}
          <div className={styles.videoInfo}>
            <h1 className={styles.videoTitle}>{video.title}</h1>
            <div className={styles.metaRow}>
              <div className={styles.metaLeft}>
                <div className={styles.channelAvatar}>{video.channel?.[0]?.toUpperCase()}</div>
                <div>
                  <div className={styles.channelName}>{video.channel}</div>
                  <div className={styles.metaStats}>
                    {fmtViews(video.views)} · {fmtDate(video.published)}
                    {video.duration && ` · ${fmtDuration(video.duration)}`}
                  </div>
                </div>
              </div>
              <div className={styles.actions}>
                <button
                  className={`${styles.actionBtn} ${inList ? styles.inList : ''}`}
                  onClick={() => onWatchlist(id)}
                >
                  {inList ? <><CheckIcon /> Saved</> : <><PlusIcon /> My List</>}
                </button>
                <a
                  href={`https://www.youtube.com/watch?v=${id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.actionBtn}
                >
                  <YTIcon /> YouTube
                </a>
              </div>
            </div>

            {/* Description */}
            <ExpandableDesc text={video.description} />
          </div>
        </div>

        {/* ── RIGHT: Related ── */}
        <aside className={styles.right}>
          <h2 className={styles.relatedHeading}>Up Next</h2>
          {rLoad
            ? Array.from({ length: 6 }).map((_, i) => <RelatedSkeleton key={i} />)
            : related.map(v => (
                <RelatedCard
                  key={v.id}
                  video={v}
                  onWatchlist={onWatchlist}
                  isOnWatchlist={isOnWatchlist}
                />
              ))
          }
        </aside>
      </div>
    </main>
  )
}

/* ── Expandable description ── */
function ExpandableDesc({ text }) {
  const [expanded, setExpanded] = useState(false)
  if (!text) return null
  const short = text.length > 300
  return (
    <div className={styles.desc}>
      <p>{expanded || !short ? text : text.slice(0, 300) + '…'}</p>
      {short && (
        <button className={styles.descToggle} onClick={() => setExpanded(v => !v)}>
          {expanded ? 'Show less ▲' : 'Show more ▼'}
        </button>
      )}
    </div>
  )
}

/* ── Related card (compact) ── */
function RelatedCard({ video, onWatchlist, isOnWatchlist }) {
  const navigate = useNavigate()
  return (
    <div className={styles.relCard} onClick={() => navigate(`/watch/${video.id}`)}>
      <div className={styles.relThumb}>
        <img src={video.thumb} alt={video.title} loading="lazy" />
        {video.duration && <span className={styles.relDur}>{fmtDuration(video.duration)}</span>}
      </div>
      <div className={styles.relInfo}>
        <p className={styles.relTitle}>{video.title}</p>
        <p className={styles.relChannel}>{video.channel}</p>
        <p className={styles.relStats}>{fmtViews(video.views)}</p>
      </div>
    </div>
  )
}

function RelatedSkeleton() {
  return (
    <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
      <div className="skeleton" style={{ width: 160, height: 90, borderRadius: 6, flexShrink: 0 }} />
      <div style={{ flex: 1 }}>
        <div className="skeleton" style={{ height: 13, borderRadius: 4, marginBottom: 6 }} />
        <div className="skeleton" style={{ height: 11, width: '70%', borderRadius: 4, marginBottom: 6 }} />
        <div className="skeleton" style={{ height: 11, width: '40%', borderRadius: 4 }} />
      </div>
    </div>
  )
}

function LoadingScreen() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 48, height: 48, border: '3px solid var(--surface2)', borderTopColor: 'var(--red)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
    </div>
  )
}

/* Icons */
const ArrowLeft = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
const PlusIcon  = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
const CheckIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
const YTIcon    = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M23 7s-.3-2-1.2-2.8c-1.1-1.2-2.4-1.2-3-1.3C16.2 2.8 12 2.8 12 2.8s-4.2 0-6.8.1c-.6.1-1.9.1-3 1.3C1.3 5 1 7 1 7S.7 9.2.7 11.3v2c0 2.2.3 4.3.3 4.3s.3 2 1.2 2.8c1.1 1.2 2.6 1.1 3.3 1.2C7.2 21.8 12 21.8 12 21.8s4.2 0 6.8-.2c.6-.1 1.9-.1 3-1.3.9-.8 1.2-2.8 1.2-2.8s.3-2.1.3-4.3v-2C23.3 9.2 23 7 23 7zM9.7 15.5V8.4l8.1 3.6-8.1 3.5z"/></svg>
