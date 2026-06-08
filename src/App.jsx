import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import ApiKeyModal from './components/ApiKeyModal'
import { validateApiKey } from './hooks/useTMDB'
import styles from './App.module.css'
import './index.css'

// Pages
import MoviePicker from './components/MoviePicker'
import Watchlist from './pages/Watchlist'
import MyRatings from './pages/MyRatings'
import Trending from './pages/Trending'
import Collections from './pages/Collections'

const STORAGE_KEY = 'tmdb_api_key'

export default function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem(STORAGE_KEY) || '')
  const [showModal, setShowModal] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [activePage, setActivePage] = useState('discover')

  // Global state shared across pages
  const [watchlist, setWatchlist] = useState([])
  const [ratings, setRatings] = useState([])

  useEffect(() => {
    if (!apiKey) setShowModal(true)
  }, [])

  const handleApiKey = async (key) => {
    const valid = await validateApiKey(key)
    if (!valid) return false
    localStorage.setItem(STORAGE_KEY, key)
    setApiKey(key)
    setShowModal(false)
    return true
  }

  const addToWatchlist = (movie) => {
    setWatchlist(w => w.find(m => m.id === movie.id) ? w : [movie, ...w])
  }

  const removeFromWatchlist = (id) => {
    setWatchlist(w => w.filter(m => m.id !== id))
  }

  const addRating = (movie, userRating) => {
    setRatings(r => {
      const exists = r.find(m => m.id === movie.id)
      if (exists) return r.map(m => m.id === movie.id ? { ...m, userRating, ratedAt: Date.now() } : m)
      return [{ ...movie, userRating, ratedAt: Date.now() }, ...r]
    })
  }

  const removeRating = (id) => setRatings(r => r.filter(m => m.id !== id))

  const renderPage = () => {
    switch (activePage) {
      case 'discover':
        return (
          <MoviePicker
            apiKey={apiKey}
            onNeedApiKey={() => setShowModal(true)}
            onAddToWatchlist={addToWatchlist}
            onAddRating={addRating}
            watchlist={watchlist}
            ratings={ratings}
          />
        )
      case 'watchlist':
        return <Watchlist watchlist={watchlist} onRemove={removeFromWatchlist} />
      case 'ratings':
        return <MyRatings ratings={ratings} onRemoveRating={removeRating} />
      case 'trending':
        return <Trending apiKey={apiKey} onNeedApiKey={() => setShowModal(true)} />
      case 'collections':
        return <Collections watchlist={watchlist} />
      default:
        return null
    }
  }

  return (
    <div className={styles.layout}>
      <Sidebar
        onApiKey={() => setShowModal(true)}
        onCollapse={setSidebarCollapsed}
        activePage={activePage}
        onNavigate={setActivePage}
        watchlistCount={watchlist.length}
        ratingsCount={ratings.length}
      />
      <div
        className={styles.content}
        style={{ marginLeft: sidebarCollapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)' }}
      >
        {renderPage()}
      </div>
      {showModal && (
        <ApiKeyModal
          onSubmit={handleApiKey}
          onClose={apiKey ? () => setShowModal(false) : null}
        />
      )}
    </div>
  )
}
