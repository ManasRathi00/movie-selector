import { useState } from 'react'
import styles from './Page.module.css'

export default function Watchlist({ watchlist, onRemove }) {
  const [filter, setFilter] = useState('all')

  const filtered = watchlist.filter(m => {
    if (filter === 'watched') return m.watched
    if (filter === 'unwatched') return !m.watched
    return true
  })

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <h2 className={styles.pageTitle}>Watchlist</h2>
          <p className={styles.pageDesc}>Movies you want to watch later.</p>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.countBadge}>{watchlist.length} movies</span>
        </div>
      </header>

      <div className={styles.body}>
        {/* Filter tabs */}
        <div className={styles.tabs}>
          {['all', 'unwatched', 'watched'].map(f => (
            <button
              key={f}
              className={`${styles.tab} ${filter === f ? styles.tabActive : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
              <span className={styles.tabCount}>
                {f === 'all' ? watchlist.length
                  : f === 'watched' ? watchlist.filter(m => m.watched).length
                  : watchlist.filter(m => !m.watched).length}
              </span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>🔖</div>
            <h3 className={styles.emptyTitle}>
              {watchlist.length === 0 ? 'Your watchlist is empty' : 'No movies here'}
            </h3>
            <p className={styles.emptyText}>
              {watchlist.length === 0
                ? 'Go to Discover, pick a movie, and save it here!'
                : 'Try a different filter.'}
            </p>
          </div>
        ) : (
          <div className={styles.movieGrid}>
            {filtered.map(m => (
              <WatchlistCard key={m.id} movie={m} onRemove={onRemove} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function WatchlistCard({ movie, onRemove }) {
  const [watched, setWatched] = useState(movie.watched || false)

  return (
    <div className={`${styles.movieCard} ${watched ? styles.movieCardWatched : ''}`}>
      {movie.poster_path ? (
        <img
          src={`https://image.tmdb.org/t/p/w185${movie.poster_path}`}
          alt={movie.title}
          className={styles.movieCardPoster}
        />
      ) : (
        <div className={styles.movieCardPosterPlaceholder}>🎬</div>
      )}
      <div className={styles.movieCardInfo}>
        <h4 className={styles.movieCardTitle}>{movie.title}</h4>
        <div className={styles.movieCardMeta}>
          {movie.release_date?.slice(0, 4) && (
            <span className={styles.metaTag}>{movie.release_date.slice(0, 4)}</span>
          )}
          {movie.vote_average > 0 && (
            <span className={styles.metaTag}>★ {movie.vote_average.toFixed(1)}</span>
          )}
        </div>
        <p className={styles.movieCardOverview}>{movie.overview}</p>
        <div className={styles.movieCardActions}>
          <button
            className={`${styles.watchedBtn} ${watched ? styles.watchedBtnActive : ''}`}
            onClick={() => setWatched(w => !w)}
          >
            {watched ? '✓ Watched' : 'Mark as Watched'}
          </button>
          <button className={styles.removeBtn} onClick={() => onRemove(movie.id)}>
            Remove
          </button>
        </div>
      </div>
    </div>
  )
}
