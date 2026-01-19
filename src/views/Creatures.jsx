import React, { useMemo, useState } from 'react'
import { CreatureCard } from '../components/CreatureCard.jsx'

export function Creatures ({
  creatures,
  viewedIds,
  favoriteIds,
  onOpenCreature,
  onToggleFavorite,
  onResetFilters,
}) {
  const [query, setQuery] = useState('')
  const [mode, setMode] = useState('all') // all | favorites | unviewed
  const [sort, setSort] = useState('name') // name | viewed

  const viewedCount = viewedIds.length
  const favoritesCount = favoriteIds.length

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const base = creatures
      .filter(c => {
        if (mode === 'favorites') return favoriteIds.includes(c.id)
        if (mode === 'unviewed') return !viewedIds.includes(c.id)
        return true
      })
      .filter(c => !q || c.name.toLowerCase().includes(q) || c.type.toLowerCase().includes(q) || (c.origin || '').toLowerCase().includes(q))

    const sorted = [...base].sort((a, b) => {
      if (sort === 'viewed') {
        const av = viewedIds.includes(a.id) ? 1 : 0
        const bv = viewedIds.includes(b.id) ? 1 : 0
        if (av !== bv) return bv - av
      }
      return a.name.localeCompare(b.name)
    })

    return sorted
  }, [creatures, favoriteIds, mode, query, sort, viewedIds])

  return (
    <section className="creatures">
      <header className="creatures-head">
        <div className="creatures-title">
          <div className="kicker">Bestiary</div>
          <h2>Creatures Gallery</h2>
          <p className="muted">Search, filter, and open cards to learn the lore. Your viewed progress is saved.</p>
        </div>

        <div className="creatures-stats" aria-label="Creature stats">
          <div className="statpill">
            <div className="statpill-k">Total</div>
            <div className="statpill-v">{creatures.length}</div>
          </div>
          <div className="statpill">
            <div className="statpill-k">Viewed</div>
            <div className="statpill-v">{viewedCount}</div>
          </div>
          <div className="statpill">
            <div className="statpill-k">Favorites</div>
            <div className="statpill-v">{favoritesCount}</div>
          </div>
        </div>
      </header>

      <div className="controls controls-pro">
        <div className="searchwrap">
          <label className="label" htmlFor="q">Search</label>
          <div className="searchbox">
            <span className="searchicon" aria-hidden>⌕</span>
            <input
              id="q"
              placeholder="Name, type, or origin…"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            {query && (
              <button type="button" className="iconbtn" onClick={() => setQuery('')} aria-label="Clear search">
                ✕
              </button>
            )}
          </div>
        </div>

        <div className="chips" role="tablist" aria-label="Filters">
          <button type="button" className={`chip ${mode === 'all' ? 'active' : ''}`} aria-pressed={mode === 'all'} onClick={() => setMode('all')}>All</button>
          <button type="button" className={`chip ${mode === 'unviewed' ? 'active' : ''}`} aria-pressed={mode === 'unviewed'} onClick={() => setMode('unviewed')}>Unviewed</button>
          <button type="button" className={`chip ${mode === 'favorites' ? 'active' : ''}`} aria-pressed={mode === 'favorites'} onClick={() => setMode('favorites')}>Favorites</button>
        </div>

        <div className="controls-right">
          <div className="field compact">
            <label className="label" htmlFor="sort">Sort</label>
            <select id="sort" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="name">Name</option>
              <option value="viewed">Viewed first</option>
            </select>
          </div>

          <button
            type="button"
            className="btn-ghost"
            onClick={() => { setQuery(''); setMode('all'); setSort('name'); onResetFilters?.() }}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="resultsbar" aria-label="Results">
        <div className="muted">
          Showing <b>{filtered.length}</b> of <b>{creatures.length}</b>
          {mode !== 'all' ? <span> • Filter: <b>{mode}</b></span> : null}
        </div>
      </div>

      <div className="grid" aria-live="polite">
        {filtered.map(c => (
          <CreatureCard
            key={c.id}
            creature={c}
            isViewed={viewedIds.includes(c.id)}
            isFavorite={favoriteIds.includes(c.id)}
            onOpen={onOpenCreature}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty">
          <div className="empty-illu" aria-hidden>
            <img src="/assets/logo.svg" alt="" />
          </div>
          <div className="empty-title">Nothing found</div>
          <div className="empty-subtitle muted">Try a different search term, or switch filters.</div>
          <button type="button" className="btn-primary" onClick={() => { setQuery(''); setMode('all'); onResetFilters?.() }}>
            Reset
          </button>
        </div>
      )}
    </section>
  )
}

