import { useState } from 'react'
import styles from './ApiKeyModal.module.css'

export default function ApiKeyModal({ onSubmit, onClose }) {
  const [key, setKey] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!key.trim()) { setError('Please enter your API key.'); return }
    setLoading(true)
    setError('')
    const ok = await onSubmit(key.trim())
    if (!ok) setError('Invalid API key. Please check and try again.')
    setLoading(false)
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.top}>
          <span className={styles.icon}>🔑</span>
          <h2 className={styles.title}>TMDB API Key</h2>
          <p className={styles.desc}>
            ReelRoulette uses the TMDB API to fetch movies. Enter your free API key below.
          </p>
          <a
            href="https://www.themoviedb.org/settings/api"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            → Get a free API key from TMDB
          </a>
        </div>

        <div className={styles.inputWrap}>
          <input
            type="text"
            className={styles.input}
            placeholder="Paste your API key here..."
            value={key}
            onChange={e => setKey(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            autoFocus
          />
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.footer}>
          <button className={styles.submitBtn} onClick={handleSubmit} disabled={loading}>
            {loading ? 'Validating...' : 'Save & Continue'}
          </button>
          {onClose && (
            <button className={styles.cancelBtn} onClick={onClose}>Cancel</button>
          )}
        </div>

        <p className={styles.note}>
          Your key is stored locally in your browser and never sent anywhere except TMDB.
        </p>
      </div>
    </div>
  )
}
