import HeroYT    from '../components/HeroYT'
import VideoRow  from '../components/VideoRow'
import { useTrending, useCategoryRows } from '../hooks/youtube'
import styles from './Home.module.css'

export default function Home({ onWatchlist, isOnWatchlist }) {
  const { data: trending, loading: trendLoad } = useTrending(20)
  const { rows, loading: rowsLoad }            = useCategoryRows()

  return (
    <main className={styles.main}>
      <HeroYT
        videos={trending}
        loading={trendLoad}
        onWatchlist={onWatchlist}
        isOnWatchlist={isOnWatchlist}
      />
      <div className={styles.rows}>
        <VideoRow
          label="🔥 Trending Now"
          videos={trending}
          loading={trendLoad}
          onWatchlist={onWatchlist}
          isOnWatchlist={isOnWatchlist}
        />
        {rows.map(row => (
          <VideoRow
            key={row.id}
            label={row.label}
            videos={row.items || []}
            loading={rowsLoad}
            onWatchlist={onWatchlist}
            isOnWatchlist={isOnWatchlist}
          />
        ))}
      </div>
    </main>
  )
}
