import { GENRES, DECADES } from '../hooks/useTMDB'
import styles from './FilterBar.module.css'

export default function FilterBar({ filters, setFilters }) {
  return (
    <div className={styles.bar}>
      {/* Genre */}
      <div className={styles.group}>
        <label className={styles.label}>Genre</label>
        <div className={styles.chips}>
          {GENRES.map(g => (
            <button
              key={g.id}
              className={`${styles.chip} ${filters.genreId === g.id ? styles.active : ''}`}
              onClick={() => setFilters(f => ({ ...f, genreId: g.id }))}
            >
              {g.name}
            </button>
          ))}
        </div>
      </div>

      {/* Decade */}
      <div className={styles.group}>
        <label className={styles.label}>Era</label>
        <div className={styles.chips}>
          {DECADES.map(d => (
            <button
              key={d.label}
              className={`${styles.chip} ${filters.decade.label === d.label ? styles.active : ''}`}
              onClick={() => setFilters(f => ({ ...f, decade: d }))}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Min Rating */}
      <div className={styles.group}>
        <label className={styles.label}>
          Min Rating <span className={styles.ratingVal}>{filters.minRating > 0 ? `${filters.minRating}+` : 'Any'}</span>
        </label>
        <div className={styles.ratingRow}>
          {[0, 5, 6, 7, 7.5, 8, 8.5].map(r => (
            <button
              key={r}
              className={`${styles.chip} ${filters.minRating === r ? styles.active : ''}`}
              onClick={() => setFilters(f => ({ ...f, minRating: r }))}
            >
              {r === 0 ? 'Any' : `${r}★`}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
