import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { MOVIES } from '../data/movies'
import MovieCard from '../components/MovieCard'
import styles from './Watch.module.css'

export default function Watch({ onWatchlist, isOnWatchlist, setWatch }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const movie = MOVIES.find(m => m.id === Number(id))

  const [playing,    setPlaying]    = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [progress,   setProgress]   = useState(12)
  const [volume,     setVolume]     = useState(80)
  const [muted,      setMuted]      = useState(false)
  const [showCtrl,   setShowCtrl]   = useState(true)
  const [showPlayer, setShowPlayer] = useState(false)
  const timerRef = useRef()
  const ctrlRef  = useRef()

  const related = MOVIES.filter(m => m.id !== movie?.id && m.genre === movie?.genre).slice(0, 6)

  // Auto-hide controls
  useEffect(() => {
    if (!playing) return
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setShowCtrl(false), 3000)
    return () => clearTimeout(timerRef.current)
  }, [playing, showCtrl])

  // Fake playback progress
  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => {
      setProgress(p => {
        const next = Math.min(p + 0.15, 100)
        setWatch(movie.id, next)
        return next
      })
    }, 500)
    return () => clearInterval(t)
  }, [playing, movie?.id, setWatch])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!movie) return (
    <div className={styles.notFound}>
      <h2>Title not found</h2>
      <button onClick={() => navigate('/')}>← Back to Home</button>
    </div>
  )

  function togglePlay() { setPlaying(v => !v); setShowCtrl(true) }

  function handleMouseMove() {
    setShowCtrl(true)
    clearTimeout(timerRef.current)
    if (playing) timerRef.current = setTimeout(() => setShowCtrl(false), 3000)
  }

  const mins = parseInt(movie.duration)
  const elapsed = Math.floor((progress / 100) * (mins || 130))

  return (
    <main className={styles.main}>
      {/* ── FULL-SCREEN PLAYER ── */}
      {showPlayer && (
        <div className={`${styles.player} ${fullscreen ? styles.playerFull : ''}`} onMouseMove={handleMouseMove}>
          {/* Fake video bg */}
          <div className={styles.videoArea}>
            <img src={movie.hero} alt={movie.title} className={styles.videoImg} />
            {!playing && <div className={styles.pauseOverlay} />}
          </div>

          {/* Controls overlay */}
          <div className={`${styles.controls} ${showCtrl || !playing ? styles.ctrlVisible : ''}`} ref={ctrlRef}>
            {/* Top bar */}
            <div className={styles.ctrlTop}>
              <button className={styles.ctrlBack} onClick={() => setShowPlayer(false)}>
                <ArrowLeft /> Back
              </button>
              <span className={styles.ctrlTitle}>{movie.title}</span>
              <div />
            </div>

            {/* Center play */}
            <button className={styles.centerPlay} onClick={togglePlay}>
              {playing ? <PauseIcon /> : <PlayIcon />}
            </button>

            {/* Bottom bar */}
            <div className={styles.ctrlBottom}>
              {/* Progress */}
              <div className={styles.progressWrap}>
                <input
                  type="range" min="0" max="100" value={progress}
                  className={styles.progressSlider}
                  onChange={e => setProgress(Number(e.target.value))}
                />
              </div>

              <div className={styles.ctrlRow}>
                <button className={styles.ctrlBtn} onClick={togglePlay}>
                  {playing ? <PauseIcon /> : <PlayIcon />}
                </button>
                <button className={styles.ctrlBtn} onClick={() => setMuted(v => !v)}>
                  {muted ? <MuteIcon /> : <VolumeIcon />}
                </button>
                <input
                  type="range" min="0" max="100" value={muted ? 0 : volume}
                  className={styles.volSlider}
                  onChange={e => { setVolume(Number(e.target.value)); setMuted(false) }}
                />
                <span className={styles.timeLabel}>{elapsed}m / {movie.duration}</span>
                <div style={{ flex: 1 }} />
                <button className={styles.ctrlBtn} onClick={() => setFullscreen(v => !v)}>
                  {fullscreen ? <ExitFullIcon /> : <FullIcon />}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── DETAIL PAGE ── */}
      <div className={styles.detail}>
        {/* Hero backdrop */}
        <div className={styles.backdrop}>
          <img src={movie.hero} alt={movie.title} />
          <div className={styles.backdropGrad} />
        </div>

        <div className={styles.detailContent}>
          {/* Back */}
          <button className={styles.backBtn} onClick={() => navigate(-1)}>
            <ArrowLeft /> Back
          </button>

          <div className={styles.detailLayout}>
            {/* Poster */}
            <div className={styles.posterWrap}>
              <img src={movie.poster} alt={movie.title} className={styles.poster} />
              {movie.tag && <span className={styles.posterTag}>{movie.tag}</span>}
            </div>

            {/* Info */}
            <div className={styles.info}>
              <h1 className={styles.infoTitle}>{movie.title}</h1>
              <div className={styles.infoMeta}>
                <span className={styles.ratingBadge}>★ {movie.rating}</span>
                <span>{movie.year}</span>
                <span>{movie.duration}</span>
                <span className={styles.genreBadge}>{movie.genre}</span>
              </div>
              <p className={styles.infoDesc}>{movie.description}</p>

              <div className={styles.castRow}>
                <strong>Cast: </strong>
                {movie.cast.join(', ')}
              </div>

              {/* Progress bar (if watching) */}
              {progress > 0 && progress < 98 && (
                <div className={styles.watchProgress}>
                  <div className={styles.watchFill} style={{ width: `${progress}%` }} />
                  <span className={styles.watchLabel}>{Math.round(progress)}% watched</span>
                </div>
              )}

              <div className={styles.infoActions}>
                <button className={styles.btnPlayBig} onClick={() => setShowPlayer(true)}>
                  <PlayIcon /> {progress > 5 && progress < 98 ? 'Continue' : 'Play'}
                </button>
                <button
                  className={`${styles.btnListBig} ${isOnWatchlist(movie.id) ? styles.inList : ''}`}
                  onClick={() => onWatchlist(movie.id)}
                >
                  {isOnWatchlist(movie.id)
                    ? <><CheckIcon /> In My List</>
                    : <><PlusIcon /> My List</>
                  }
                </button>
              </div>

              {/* Extras */}
              <div className={styles.extraTags}>
                <span>HD</span><span>5.1</span><span>CC</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── RELATED ── */}
      {related.length > 0 && (
        <section className={styles.related}>
          <h2 className={styles.relatedHeading}>More Like This</h2>
          <div className={styles.relatedGrid}>
            {related.map(m => (
              <MovieCard
                key={m.id}
                movie={m}
                onWatchlist={onWatchlist}
                isOnWatchlist={isOnWatchlist}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}

/* ── Icons ── */
function PlayIcon()     { return <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg> }
function PauseIcon()    { return <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg> }
function VolumeIcon()   { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg> }
function MuteIcon()     { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg> }
function FullIcon()     { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg> }
function ExitFullIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="10" y1="14" x2="3" y2="21"/><line x1="21" y1="3" x2="14" y2="10"/></svg> }
function ArrowLeft()    { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg> }
function PlusIcon()     { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> }
function CheckIcon()    { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg> }
