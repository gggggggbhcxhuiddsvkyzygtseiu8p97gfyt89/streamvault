import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useSearch } from '../hooks'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { to: '/',         label: 'Home' },
  { to: '/browse',   label: 'Movies' },
  { to: '/series',   label: 'Series' },
  { to: '/my-list',  label: 'My List' },
]

export default function Navbar({ watchlistCount = 0 }) {
  const [scrolled,   setScrolled]   = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query,      setQuery]      = useState('')
  const [menuOpen,   setMenuOpen]   = useState(false)
  const searchRef = useRef()
  const navigate  = useNavigate()
  const location  = useLocation()
  const results   = useSearch(query)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus()
  }, [searchOpen])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  function handleSearchKey(e) {
    if (e.key === 'Enter' && query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`)
      setSearchOpen(false)
      setQuery('')
    }
    if (e.key === 'Escape') {
      setSearchOpen(false)
      setQuery('')
    }
  }

  function goToResult(id) {
    navigate(`/watch/${id}`)
    setSearchOpen(false)
    setQuery('')
  }

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.left}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>S</span>
          <span className={styles.logoText}>StreamVault</span>
        </Link>
        <nav className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          {NAV_LINKS.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className={`${styles.link} ${location.pathname === l.to ? styles.active : ''}`}
            >{l.label}</Link>
          ))}
        </nav>
      </div>

      <div className={styles.right}>
        {/* Search */}
        <div className={`${styles.searchWrap} ${searchOpen ? styles.searchActive : ''}`}>
          <button className={styles.iconBtn} onClick={() => setSearchOpen(v => !v)} aria-label="Search">
            <SearchIcon />
          </button>
          <input
            ref={searchRef}
            className={styles.searchInput}
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleSearchKey}
            placeholder="Titles, genres, cast…"
          />
          {results.length > 0 && searchOpen && (
            <div className={styles.dropdown}>
              {results.slice(0,6).map(r => (
                <button key={r.id} className={styles.dropItem} onClick={() => goToResult(r.id)}>
                  <img src={r.thumb} alt={r.title} className={styles.dropThumb} />
                  <div>
                    <div className={styles.dropTitle}>{r.title}</div>
                    <div className={styles.dropMeta}>{r.year} · {r.genre}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Watchlist */}
        <Link to="/my-list" className={styles.iconBtn} aria-label="My List">
          <BookmarkIcon />
          {watchlistCount > 0 && <span className={styles.badge}>{watchlistCount}</span>}
        </Link>

        {/* Profile */}
        <button className={styles.avatar} onClick={() => navigate('/profile')}>
          <span>JD</span>
        </button>

        {/* Hamburger */}
        <button className={styles.hamburger} onClick={() => setMenuOpen(v=>!v)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
    </svg>
  )
}
function BookmarkIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
    </svg>
  )
}
