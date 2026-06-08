import { useState } from 'react'
import styles from './Page.module.css'

export default function MyRatings({ ratings, onRemoveRating }) {
  const [sort, setSort] = useState('recent')

  const sorted = [...ratings].sort((a, b) => {
    if (sort === 'highest') return b.userRating - a.userRating
    if (sort === 'lowest') return a.userRating - b.userRating
    return b.ratedAt - a.ratedAt
  })

  const avg = ratings.length
    ? (ratings.reduce((s, m) => s + m.userRating, 0) / ratings.length).toFixed(1)
    : null

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <h2 className={styles.pageTitle}>My Ratings</h2>
          <p className={styles.pageDesc}>Movies you've scored.</p>
        </div>
        {avg && (
          <div className={styles.statCard}>
            <span className={styles.statValue}>★ {avg}</span>
            <span className={styles.statLabel}>avg rating</span>
          </div>
        )}
      </header>

      <div className={styles.body}>
        {ratings.length > 0 && (
          <div className={styles.sortRow}>
            <span className={styles.sortLabel}>Sort by</span>
            {['recent', 'highest', 'lowest'].map(s => (
              <button
                key={s}
                className={`${styles.sortBtn} ${sort === s ? styles.sortBtnActive : ''}`}
                onClick={() => setSort(s)}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        )}

        {sorted.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>⭐</div>
            <h3 className={styles.emptyTitle}>No ratings yet</h3>
            <p className={styles.emptyText}>Rate movies from Discover and they'll show up here.</p>
          </div>
        ) : (
          <div className={styles.movieList}>
            {sorted.map((m, i) => (
              <div key={m.id} className={styles.ratingRow}>
                <span className={styles.ratingRank}>#{i + 1}</span>
                {m.poster_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w92${m.poster_path}`}
                    alt={m.title}
                    className={styles.ratingPoster}
                  />
                ) : (
                  <div className={styles.ratingPosterPlaceholder}>🎬</div>
                )}
                <div className={styles.ratingInfo}>
                  <h4 className={styles.ratingTitle}>{m.title}</h4>
                  <span className={styles.ratingYear}>{m.release_date?.slice(0, 4)}</span>
                </div>
                <StarRating value={m.userRating} readonly />
                <button className={styles.removeBtn} onClick={() => onRemoveRating(m.id)}>✕</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export function StarRating({ value, onChange, readonly }) {
  const [hovered, setHovered] = useState(null)
  const display = hovered ?? value

  return (
    <div className={styles.starRating}>
      {[1, 2, 3, 4, 5].map(star => (
        <button
          key={star}
          className={`${styles.star} ${display >= star ? styles.starFilled : ''}`}
          onClick={() => !readonly && onChange?.(star)}
          onMouseEnter={() => !readonly && setHovered(star)}
          onMouseLeave={() => !readonly && setHovered(null)}
          disabled={readonly}
          style={{ cursor: readonly ? 'default' : 'pointer' }}
        >
          ★
        </button>
      ))}
      {!readonly && <span className={styles.starValue}>{value > 0 ? `${value}/5` : ''}</span>}
    </div>
  )
}
