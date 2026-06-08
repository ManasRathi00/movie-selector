import { useState } from 'react'
import styles from './Sidebar.module.css'

const NAV_ITEMS = [
  {
    id: 'discover',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        <path d="M11 8v6M8 11h6"/>
      </svg>
    ),
    label: 'Discover',
  },
  {
    id: 'watchlist',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
      </svg>
    ),
    label: 'Watchlist',
    countKey: 'watchlistCount',
  },
  {
    id: 'ratings',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
    label: 'My Ratings',
    countKey: 'ratingsCount',
  },
  {
    id: 'trending',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
        <polyline points="17 6 23 6 23 12"/>
      </svg>
    ),
    label: 'Trending',
  },
  {
    id: 'collections',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      </svg>
    ),
    label: 'Collections',
  },
]

export default function Sidebar({ onApiKey, onCollapse, activePage, onNavigate, watchlistCount, ratingsCount }) {
  const [collapsed, setCollapsed] = useState(false)

  const counts = { watchlistCount, ratingsCount }

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
      {/* Logo */}
      <div className={styles.logoArea}>
        <div className={styles.logoMark}>🎬</div>
        {!collapsed && (
          <div className={styles.logoText}>
            <span className={styles.logoName}>ReelRoulette</span>
            <span className={styles.logoTag}>Movie Picker</span>
          </div>
        )}
      </div>

      {/* Toggle */}
      <button
        className={styles.toggleBtn}
        onClick={() => { const next = !collapsed; setCollapsed(next); onCollapse?.(next) }}
        title={collapsed ? 'Expand' : 'Collapse'}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          style={{ transform: collapsed ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }}>
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>

      {/* Nav */}
      <nav className={styles.nav}>
        <span className={styles.navSection}>{!collapsed && 'MENU'}</span>
        {NAV_ITEMS.map(item => {
          const count = item.countKey ? counts[item.countKey] : null
          return (
            <button
              key={item.id}
              className={`${styles.navItem} ${activePage === item.id ? styles.navActive : ''}`}
              onClick={() => onNavigate(item.id)}
              title={collapsed ? item.label : ''}
            >
              <span className={styles.navIcon}>{item.icon}</span>
              {!collapsed && <span className={styles.navLabel}>{item.label}</span>}
              {!collapsed && count > 0 && (
                <span className={styles.countPill}>{count}</span>
              )}
            </button>
          )
        })}
      </nav>

      <div style={{ flex: 1 }} />

      {/* API Key */}
      <div className={styles.bottomSection}>
        <button className={styles.apiKeyBtn} onClick={onApiKey} title={collapsed ? 'API Key' : ''}>
          <span className={styles.navIcon}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>
            </svg>
          </span>
          {!collapsed && <span className={styles.navLabel}>API Key</span>}
        </button>
      </div>
    </aside>
  )
}
