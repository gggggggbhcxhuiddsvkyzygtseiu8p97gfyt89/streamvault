import { useNavigate } from 'react-router-dom'
import MovieCard from '../components/MovieCard'
import styles from './MyList.module.css'

export default function MyList({ watchlistItems, onWatchlist, isOnWatchlist }) {
  const navigate = useNavigate()

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <h1 className={styles.title}>My List</h1>
        <p className={styles.sub}>{watchlistItems.length} title{watchlistItems.length !== 1 ? 's' : ''} saved</p>
      </div>

      {watchlistItems.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <h2>Your list is empty</h2>
          <p>Save movies and shows to watch later.</p>
          <button onClick={() => navigate('/browse')} className={styles.browseBtn}>
            Browse Titles
          </button>
        </div>
      ) : (
        <div className={styles.grid}>
          {watchlistItems.map((movie, i) => (
            <div
              key={movie.id}
              className={styles.gridItem}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <MovieCard
                movie={movie}
                onWatchlist={onWatchlist}
                isOnWatchlist={isOnWatchlist}
              />
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
