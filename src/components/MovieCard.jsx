import { useEffect, useState } from 'react'
import styles from './MovieCard.module.css'

const IMG_BASE = 'https://image.tmdb.org/t/p/'

export default function MovieCard({ movie, onReroll, onAddToWatchlist, onAddRating, isInWatchlist, existingRating }) {
  const [visible, setVisible] = useState(false)
  const [saved, setSaved] = useState(isInWatchlist || false)
  const [userRating, setUserRating] = useState(existingRating || 0)
  const [hoverStar, setHoverStar] = useState(null)
  const [ratingDone, setRatingDone] = useState(existingRating > 0)

  useEffect(() => {
    setVisible(false)
    setSaved(isInWatchlist || false)
    setUserRating(existingRating || 0)
    setRatingDone(existingRating > 0)
    const t = setTimeout(() => setVisible(true), 50)
    return () => clearTimeout(t)
  }, [movie.id])

  const director = movie.credits?.crew?.find(c => c.job === 'Director')
  const cast = movie.credits?.cast?.slice(0, 4) || []
  const trailer = movie.videos?.results?.find(v => v.type === 'Trailer' && v.site === 'YouTube')
  const rating = movie.vote_average?.toFixed(1)
  const year = movie.release_date?.slice(0, 4)
  const runtime = movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : null

  const handleSave = () => {
    if (!saved) {
      onAddToWatchlist?.(movie)
      setSaved(true)
    }
  }

  const handleRating = (star) => {
    setUserRating(star)
    setRatingDone(true)
    onAddRating?.(movie, star)
  }

  return (
    <div className={`${styles.card} ${visible ? styles.visible : ''}`}>
      {movie.backdrop_path && (
        <div className={styles.backdrop}>
          <img src={`${IMG_BASE}w1280${movie.backdrop_path}`} alt="" className={styles.backdropImg} />
          <div className={styles.backdropOverlay} />
        </div>
      )}

      <div className={styles.inner}>
        {/* Poster */}
        <div className={styles.posterCol}>
          {movie.poster_path ? (
            <img src={`${IMG_BASE}w342${movie.poster_path}`} alt={movie.title} className={styles.poster} />
          ) : (
            <div className={styles.posterPlaceholder}>🎬</div>
          )}
          <div className={styles.ratingBadge}>
            <span className={styles.ratingStar}>★</span>
            <span className={styles.ratingNum}>{rating}</span>
            <span className={styles.ratingTotal}>/10</span>
          </div>
        </div>

        {/* Info */}
        <div className={styles.info}>
          <div className={styles.meta}>
            {year && <span className={styles.metaTag}>{year}</span>}
            {runtime && <span className={styles.metaTag}>{runtime}</span>}
            {movie.genres?.slice(0, 3).map(g => (
              <span key={g.id} className={styles.genreTag}>{g.name}</span>
            ))}
          </div>

          <h2 className={styles.movieTitle}>{movie.title}</h2>
          {movie.tagline && <p className={styles.tagline}>"{movie.tagline}"</p>}

          {director && (
            <p className={styles.director}>
              <span className={styles.dirLabel}>Directed by</span> {director.name}
            </p>
          )}

          <p className={styles.overview}>{movie.overview}</p>

          {cast.length > 0 && (
            <div className={styles.cast}>
              <span className={styles.castLabel}>Starring</span>
              <div className={styles.castList}>
                {cast.map(c => <span key={c.id} className={styles.castName}>{c.name}</span>)}
              </div>
            </div>
          )}

          {/* Star rating row */}
          <div className={styles.rateRow}>
            <span className={styles.rateLabel}>{ratingDone ? 'Your rating:' : 'Rate this:'}</span>
            <div className={styles.stars}>
              {[1,2,3,4,5].map(star => (
                <button
                  key={star}
                  className={`${styles.star} ${(hoverStar ?? userRating) >= star ? styles.starFilled : ''}`}
                  onMouseEnter={() => setHoverStar(star)}
                  onMouseLeave={() => setHoverStar(null)}
                  onClick={() => handleRating(star)}
                >★</button>
              ))}
            </div>
            {ratingDone && <span className={styles.ratedTag}>Saved to My Ratings ✓</span>}
          </div>

          <div className={styles.actions}>
            {trailer && (
              <a href={`https://youtube.com/watch?v=${trailer.key}`} target="_blank" rel="noopener noreferrer" className={styles.trailerBtn}>
                <span>▶</span> Watch Trailer
              </a>
            )}
            <button
              className={`${styles.saveBtn} ${saved ? styles.saveBtnActive : ''}`}
              onClick={handleSave}
              disabled={saved}
            >
              {saved ? '🔖 Saved' : '+ Watchlist'}
            </button>
            <a href={`https://www.themoviedb.org/movie/${movie.id}`} target="_blank" rel="noopener noreferrer" className={styles.tmdbBtn}>
              TMDB
            </a>
            <button className={styles.rerollBtn} onClick={onReroll}>
              🎲 Not Feeling It
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
