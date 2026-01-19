import React from 'react'

export function Topbar ({
  view,
  onNavigate,
  progressPercent,
  viewedCount,
  totalCount,
  onResetProgress,
}) {
  return (
    <header className="app-topbar">
      <div className="brand" role="button" tabIndex={0} onClick={() => onNavigate('home')} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onNavigate('home') }}>
        <div className="logo-mark" aria-hidden>
          <img src="/assets/logo.svg" className="logo" alt="" />
        </div>
        <div className="brand-text">
          <div className="brand-title">Mythical Creatures Explorer</div>
          <div className="brand-subtitle">Discover. Learn. Track your journey.</div>
        </div>
      </div>

      <nav className="nav" aria-label="Primary">
        <button
          type="button"
          className={`nav-btn ${view === 'home' ? 'active' : ''}`}
          onClick={() => onNavigate('home')}
        >
          Home
        </button>
        <button
          type="button"
          className={`nav-btn ${view === 'creatures' ? 'active' : ''}`}
          onClick={() => onNavigate('creatures')}
        >
          Creatures
        </button>
      </nav>

      <div className="progress-wrap" aria-label="Exploration progress">
        <div className="progress-meta">
          <div className="progress-title">Exploration</div>
          <div className="progress-text">{viewedCount}/{totalCount} viewed</div>
        </div>
        <div className="progress-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progressPercent}>
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
        <div className="progress-percent" aria-hidden>{progressPercent}%</div>
        <button type="button" className="btn-ghost" onClick={onResetProgress}>
          Reset
        </button>
      </div>
    </header>
  )
}

