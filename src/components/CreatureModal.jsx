import React, { useEffect, useMemo } from 'react'

export function CreatureModal ({ creature, isFavorite, onClose, onToggleFavorite }) {
  const titleId = useMemo(() => `creature-title-${creature?.id || 'x'}`, [creature?.id])

  useEffect(() => {
    function onKeyDown (e) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  if (!creature) return null

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-card" role="document">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="modal-body">
          <div className="art">
            <img src={creature.img} alt={creature.name} />
          </div>
          <div className="info">
            <h2 id={titleId}>{creature.name}</h2>
            <p className="muted">{creature.type}</p>

            <div className="facts">
              <div className="fact">
                <div className="fact-k">Origin</div>
                <div className="fact-v">{creature.origin}</div>
              </div>
              <div className="fact">
                <div className="fact-k">Habitat</div>
                <div className="fact-v">{creature.habitat}</div>
              </div>
            </div>

            <p className="modal-desc">{creature.desc}</p>

            <div className="tags" aria-label="Traits">
              {(creature.traits || []).map(t => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className={`btn-primary ${isFavorite ? 'is-on' : ''}`}
                onClick={() => onToggleFavorite(creature.id)}
              >
                {isFavorite ? 'Favorited' : 'Add to favorites'}
              </button>
              <button type="button" className="btn-ghost" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

