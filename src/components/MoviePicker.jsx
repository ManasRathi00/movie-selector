import { useState } from 'react'
import { fetchRandomMovie, DECADES } from '../hooks/useTMDB'
import MovieCard from './MovieCard'
import FilterBar from './FilterBar'
import styles from './MoviePicker.module.css'

export default function MoviePicker({ apiKey, onNeedApiKey, onAddToWatchlist, onAddRating, watchlist, ratings }) {
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [history, setHistory] = useState([])
  const [filters, setFilters] = useState({
    genreId: '',
    decade: DECADES[0],
    minRating: 0,
  })
  const [spun, setSpun] = useState(false)

  const pickMovie = async () => {
    if (!apiKey) { onNeedApiKey(); return }
    setLoading(true)
    setError('')
    setSpun(true)
    try {
      const m = await fetchRandomMovie(apiKey, filters)
      setMovie(m)
      setHistory(h => [m, ...h].slice(0, 10))
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const PickButton = ({ large }) => (
    <button
      className={`${styles.pickBtn} ${large ? styles.pickBtnLarge : ''} ${loading ? styles.loading : ''}`}
      onClick={pickMovie}
      disabled={loading}
    >
      {loading ? (
        <>
          <span className={styles.spinnerDot} />
          Finding...
        </>
      ) : (
        <>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="3"/>
            <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" stroke="none"/>
            <circle cx="15.5" cy="8.5" r="1.5" fill="currentColor" stroke="none"/>
            <circle cx="8.5" cy="15.5" r="1.5" fill="currentColor" stroke="none"/>
            <circle cx="15.5" cy="15.5" r="1.5" fill="currentColor" stroke="none"/>
            <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>
          </svg>
          {spun ? 'Roll Again' : 'Pick a Movie'}
        </>
      )}
    </button>
  )

  return (
    <div className={styles.page}>
      {/* Top Header */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <h2 className={styles.pageTitle}>Discover</h2>
          <p className={styles.pageDesc}>Roll the dice — find your next favorite film.</p>
        </div>
        {spun && <PickButton />}
      </header>

      <div className={styles.body}>
        {/* Filter Bar */}
        <FilterBar filters={filters} setFilters={setFilters} />

        {/* Error */}
        {error && (
          <div className={styles.error}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {error}
          </div>
        )}

        {/* Empty state — button centered */}
        {!movie && !loading && !error && (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>🎲</div>
            <h3 className={styles.emptyTitle}>Ready to roll?</h3>
            <p className={styles.emptyText}>Set your filters above and pick a random movie from TMDB.</p>
            <PickButton large />
          </div>
        )}

        {/* Loading skeleton */}
        {loading && (
          <div className={styles.skeleton}>
            <div className={styles.skeletonPoster} />
            <div className={styles.skeletonInfo}>
              <div className={styles.skeletonLine} style={{width:'40%', height:'12px'}} />
              <div className={styles.skeletonLine} style={{width:'70%', height:'32px'}} />
              <div className={styles.skeletonLine} style={{width:'30%', height:'12px'}} />
              <div className={styles.skeletonLine} style={{width:'100%', height:'80px'}} />
            </div>
          </div>
        )}

        {movie && !loading && (
          <MovieCard
            movie={movie}
            onReroll={pickMovie}
            onAddToWatchlist={onAddToWatchlist}
            onAddRating={onAddRating}
            isInWatchlist={watchlist?.some(m => m.id === movie.id)}
            existingRating={ratings?.find(m => m.id === movie.id)?.userRating}
          />
        )}

        {/* History */}
        {history.length > 1 && (
          <section className={styles.history}>
            <h3 className={styles.historyTitle}>Recently Picked</h3>
            <div className={styles.historyGrid}>
              {history.slice(1).map((m, i) => (
                <button
                  key={m.id + i}
                  className={styles.historyItem}
                  onClick={() => setMovie(m)}
                >
                  {m.poster_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w92${m.poster_path}`}
                      alt={m.title}
                      className={styles.historyPoster}
                    />
                  ) : (
                    <div className={styles.historyPlaceholder}>🎬</div>
                  )}
                  <span className={styles.historyName}>{m.title}</span>
                  <span className={styles.historyYear}>{m.release_date?.slice(0,4)}</span>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
