import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar      from './components/Navbar'
import Footer      from './components/Footer'
import Home        from './pages/Home'
import BrowseYT    from './pages/BrowseYT'
import WatchYT     from './pages/WatchYT'
import MyList      from './pages/MyList'
import SearchYT    from './pages/SearchYT'
import Profile     from './pages/Profile'
import { useWatchlist, useHistory } from './hooks/youtube'

export default function App() {
  const { list, toggle, has } = useWatchlist()
  const { history, addToHistory } = useHistory()
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  // Build watchlist items from history for MyList
  const watchlistVideos = history.filter(v => list.includes(v.id))

  return (
    <>
      <Navbar watchlistCount={list.length} />
      <Routes>
        <Route path="/"        element={<Home       onWatchlist={toggle} isOnWatchlist={has} />} />
        <Route path="/browse"  element={<BrowseYT   onWatchlist={toggle} isOnWatchlist={has} />} />
        <Route path="/series"  element={<BrowseYT   onWatchlist={toggle} isOnWatchlist={has} />} />
        <Route path="/watch/:id" element={<WatchYT  onWatchlist={toggle} isOnWatchlist={has} addToHistory={addToHistory} />} />
        <Route path="/my-list" element={<MyList     watchlistItems={watchlistVideos} onWatchlist={toggle} isOnWatchlist={has} />} />
        <Route path="/search"  element={<SearchYT   onWatchlist={toggle} isOnWatchlist={has} />} />
        <Route path="/profile" element={<Profile    watchlistCount={list.length} />} />
        <Route path="*"        element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

function NotFound() {
  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:20, paddingTop:'var(--nav-h)' }}>
      <h1 style={{ fontFamily:'var(--font-head)', fontSize:120, color:'var(--red)', lineHeight:1 }}>404</h1>
      <p style={{ fontSize:20, color:'var(--text2)' }}>This page doesn't exist.</p>
      <a href="/" style={{ padding:'12px 32px', background:'var(--white)', color:'var(--bg)', borderRadius:'var(--r-md)', fontWeight:700, fontSize:15 }}>Back to Home</a>
    </div>
  )
}
