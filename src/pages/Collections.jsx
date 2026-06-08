import { useState } from 'react'
import styles from './Page.module.css'

const DEFAULT_COLLECTIONS = [
  { id: 'action-faves', name: 'Action Favorites', emoji: '💥', movies: [] },
  { id: 'date-night', name: 'Date Night', emoji: '🌹', movies: [] },
  { id: 'friday-night', name: 'Friday Night', emoji: '🍕', movies: [] },
]

export default function Collections() {
  const [collections, setCollections] = useState(DEFAULT_COLLECTIONS)
  const [selected, setSelected] = useState(null)
  const [creating, setCreating] = useState(false)
  const [newName, setNewName] = useState('')
  const [newEmoji, setNewEmoji] = useState('🎬')

  const createCollection = () => {
    if (!newName.trim()) return
    const col = {
      id: Date.now().toString(),
      name: newName.trim(),
      emoji: newEmoji,
      movies: [],
    }
    setCollections(c => [...c, col])
    setNewName('')
    setNewEmoji('🎬')
    setCreating(false)
  }

  const deleteCollection = (id) => {
    setCollections(c => c.filter(col => col.id !== id))
    if (selected?.id === id) setSelected(null)
  }

  const EMOJIS = ['🎬', '🍿', '💥', '😂', '😱', '💕', '🚀', '🎭', '🌍', '🏆', '🔪', '👻', '🦸', '🎵', '🌹']

  if (selected) {
    const col = collections.find(c => c.id === selected.id)
    return (
      <div className={styles.page}>
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <button className={styles.backBtn} onClick={() => setSelected(null)}>← Back</button>
            <h2 className={styles.pageTitle}>{col.emoji} {col.name}</h2>
            <p className={styles.pageDesc}>{col.movies.length} movies</p>
          </div>
        </header>
        <div className={styles.body}>
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>{col.emoji}</div>
            <h3 className={styles.emptyTitle}>Collection is empty</h3>
            <p className={styles.emptyText}>Save movies to this collection from the Discover page.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <h2 className={styles.pageTitle}>Collections</h2>
          <p className={styles.pageDesc}>Organize your movies into curated lists.</p>
        </div>
        <button className={styles.primaryBtn} onClick={() => setCreating(true)}>
          + New Collection
        </button>
      </header>

      <div className={styles.body}>
        {/* Create form */}
        {creating && (
          <div className={styles.createCard}>
            <h3 className={styles.createTitle}>New Collection</h3>
            <div className={styles.emojiPicker}>
              {EMOJIS.map(e => (
                <button
                  key={e}
                  className={`${styles.emojiBtn} ${newEmoji === e ? styles.emojiBtnActive : ''}`}
                  onClick={() => setNewEmoji(e)}
                >
                  {e}
                </button>
              ))}
            </div>
            <input
              className={styles.createInput}
              placeholder="Collection name..."
              value={newName}
              onChange={e => setNewName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && createCollection()}
              autoFocus
            />
            <div className={styles.createActions}>
              <button className={styles.primaryBtn} onClick={createCollection}>Create</button>
              <button className={styles.ghostBtn} onClick={() => setCreating(false)}>Cancel</button>
            </div>
          </div>
        )}

        {/* Grid */}
        <div className={styles.collectionsGrid}>
          {collections.map(col => (
            <div key={col.id} className={styles.collectionCard} onClick={() => setSelected(col)}>
              <div className={styles.collectionEmoji}>{col.emoji}</div>
              <div className={styles.collectionInfo}>
                <h4 className={styles.collectionName}>{col.name}</h4>
                <span className={styles.collectionCount}>{col.movies.length} movies</span>
              </div>
              <button
                className={styles.deleteCollectionBtn}
                onClick={e => { e.stopPropagation(); deleteCollection(col.id) }}
                title="Delete"
              >✕</button>
            </div>
          ))}
        </div>

        {collections.length === 0 && !creating && (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>📁</div>
            <h3 className={styles.emptyTitle}>No collections yet</h3>
            <p className={styles.emptyText}>Create your first collection to start organizing movies.</p>
          </div>
        )}
      </div>
    </div>
  )
}
