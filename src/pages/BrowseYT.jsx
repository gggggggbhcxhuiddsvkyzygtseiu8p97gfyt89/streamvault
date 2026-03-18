import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import VideoCard from '../components/VideoCard'
import { useCategory } from '../hooks/youtube'
import { CATEGORIES } from '../data/youtube'
import styles from './BrowseYT.module.css'

export default function BrowseYT({ onWatchlist, isOnWatchlist }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const initCat = CATEGORIES.find(c => c.id === searchParams.get('cat')) || CATEGORIES[0]
  const [selected, setSelected] = useState(initCat)
  const { data: videos, loading } = useCategory(selected.categoryId, 24)

  function pickCat(cat) {
    setSelected(cat)
    setSearchParams({ cat: cat.id })
  }

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Browse</h1>

      {/* Category pills */}
      <div className={styles.pills}>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            className={`${styles.pill} ${selected.id === cat.id ? styles.pillActive : ''}`}
            onClick={() => pickCat(cat)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <p className={styles.count}>{loading ? 'Loading…' : `${videos.length} videos`}</p>

      {/* Grid */}
      <div className={styles.grid}>
        {loading
          ? Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)
          : videos.map((v, i) => (
              <div key={v.id} className={styles.item} style={{ animationDelay: `${Math.min(i * 35, 500)}ms` }}>
                <VideoCard
                  video={v}
                  size="full"
                  onWatchlist={onWatchlist}
                  isOnWatchlist={isOnWatchlist}
                />
              </div>
            ))
        }
      </div>
    </main>
  )
}

function SkeletonCard() {
  return (
    <div>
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
