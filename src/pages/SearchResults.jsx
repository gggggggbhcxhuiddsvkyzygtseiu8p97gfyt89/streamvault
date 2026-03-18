import { useSearchParams } from 'react-router-dom'
import MovieCard from '../components/MovieCard'
import { useSearch } from '../hooks'
import styles from './SearchResults.module.css'

export default function SearchResults({ onWatchlist, isOnWatchlist }) {
  const [searchParams] = useSearchParams()
  const query   = searchParams.get('q') || ''
  const results = useSearch(query)

  return (
    <main className={styles.main}>
      <h1 className={styles.heading}>
        {results.length > 0
          ? <>Results for <span className={styles.hl}>"{query}"</span></>
          : <>No results for <span className={styles.hl}>"{query}"</span></>
        }
      </h1>
      {results.length > 0
        ? (
          <div className={styles.grid}>
            {results.map((movie, i) => (
              <div key={movie.id} className={styles.item} style={{ animationDelay: `${i * 50}ms` }}>
                <MovieCard movie={movie} onWatchlist={onWatchlist} isOnWatchlist={isOnWatchlist} />
              </div>
            ))}
          </div>
        )
        : (
          <div className={styles.empty}>
            <p>Try searching for a title, genre, or cast member.</p>
          </div>
        )
      }
    </main>
  )
}
