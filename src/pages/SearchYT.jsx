import { useSearchParams } from 'react-router-dom'
import VideoCard from '../components/VideoCard'
import { useYTSearch } from '../hooks/youtube'
import styles from './SearchYT.module.css'

export default function SearchYT({ onWatchlist, isOnWatchlist }) {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const { results, loading } = useYTSearch(query)

  return (
    <main className={styles.main}>
      <h1 className={styles.heading}>
        {loading
          ? <>Searching for <span className={styles.hl}>"{query}"</span>…</>
          : results.length > 0
            ? <>Results for <span className={styles.hl}>"{query}"</span></>
            : <>No results for <span className={styles.hl}>"{query}"</span></>
        }
      </h1>

      {loading ? (
        <div className={styles.grid}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i}>
              <div className="skeleton" style={{ width: '100%', aspectRatio: '16/9', borderRadius: 8 }} />
              <div style={{ display: 'flex', gap: 10, padding: '10px 2px' }}>
                <div className="skeleton" style={{ width: 34, height: 34, borderRadius: '50%', flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div className="skeleton" style={{ height: 13, borderRadius: 4, marginBottom: 6 }} />
                  <div className="skeleton" style={{ height: 11, width: '60%', borderRadius: 4 }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : results.length > 0 ? (
        <div className={styles.grid}>
          {results.map((v, i) => (
            <div key={v.id} className={styles.item} style={{ animationDelay: `${i * 50}ms` }}>
              <VideoCard video={v} size="full" onWatchlist={onWatchlist} isOnWatchlist={isOnWatchlist} />
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <p>Try a different search term.</p>
        </div>
      )}
    </main>
  )
}
