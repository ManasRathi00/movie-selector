import { useState, useEffect } from 'react'
import styles from './Page.module.css'

export default function Trending({ apiKey, onNeedApiKey }) {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [window, setWindow] = useState('day')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!apiKey) return
    fetchTrending()
  }, [apiKey, window])

  const fetchTrending = async () => {
    if (!apiKey) { onNeedApiKey(); return }
    setLoading(true)
    setError('')
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/trending/movie/${window}?api_key=${apiKey}`
      )
      if (!res.ok) throw new Error('Failed to fetch trending movies')
      const data = await res.json()
      setMovies(data.results || [])
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <h2 className={styles.pageTitle}>Trending</h2>
          <p className={styles.pageDesc}>What the world is watching right now.</p>
        </div>
        <div className={styles.tabs} style={{ marginBottom: 0 }}>
          {['day', 'week'].map(w => (
            <button
              key={w}
              className={`${styles.tab} ${window === w ? styles.tabActive : ''}`}
              onClick={() => setWindow(w)}
            >
              {w === 'day' ? 'Today' : 'This Week'}
            </button>
          ))}
        </div>
      </header>

      <div className={styles.body}>
        {!apiKey && (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>🔑</div>
            <h3 className={styles.emptyTitle}>API Key Required</h3>
            <p className={styles.emptyText}>Add your TMDB API key to see trending movies.</p>
            <button className={styles.primaryBtn} onClick={onNeedApiKey}>Add API Key</button>
          </div>
        )}

        {error && <div className={styles.errorBox}>⚠️ {error}</div>}

        {loading ? (
          <div className={styles.trendingGrid}>
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className={styles.trendingSkeletonCard} />
            ))}
          </div>
        ) : (
          <div className={styles.trendingGrid}>
            {movies.map((m, i) => (
              <div key={m.id} className={styles.trendingCard}>
                <div className={styles.trendingRank}>#{i + 1}</div>
                {m.poster_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w342${m.poster_path}`}
                    alt={m.title}
                    className={styles.trendingPoster}
                  />
                ) : (
                  <div className={styles.trendingPosterPlaceholder}>🎬</div>
                )}
                <div className={styles.trendingInfo}>
                  <h4 className={styles.trendingTitle}>{m.title}</h4>
                  <div className={styles.trendingMeta}>
                    <span>{m.release_date?.slice(0, 4)}</span>
                    <span>★ {m.vote_average?.toFixed(1)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
