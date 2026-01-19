import React from 'react'
import { useTilt } from '../hooks/useTilt.js'

export function CreatureCard ({ creature, isViewed, isFavorite, onOpen, onToggleFavorite }) {
  const tiltRef = useTilt({ max: 7 })
  return (
    <article ref={tiltRef} className="creature-card" onClick={() => onOpen(creature)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onOpen(creature) }}>
      <button
        type="button"
        className={`fav-btn ${isFavorite ? 'faved' : ''}`}
        aria-label={isFavorite ? 'Remove favorite' : 'Add favorite'}
        onClick={(e) => { e.stopPropagation(); onToggleFavorite(creature.id) }}
      >
        {isFavorite ? '★' : '☆'}
      </button>

      <div className={`badge ${isViewed ? 'viewed' : 'new'}`}>{isViewed ? 'Viewed' : 'New'}</div>

      <div className="creature-illustration">
        <img src={creature.img} alt={creature.name} loading="lazy" />
      </div>

      <div className="creature-name">{creature.name}</div>
      <div className="creature-meta">{creature.type}</div>
    </article>
  )
}

