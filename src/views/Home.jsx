import React from 'react'

export function Home ({
  totalCount,
  viewedCount,
  progressPercent,
  onGoToCreatures,
  featured,
  onOpenCreature,
  creatures = [],
}) {
  const picks = creatures.slice(0, 6)
  return (
    <section className="home">
      <div className="hero">
        <div className="hero-copy">
          <div className="hero-kicker">Myth & legend, beautifully organized</div>
          <h1>Explore Mythical Creatures</h1>
          <p className="muted">
            Discover legendary beings, learn their origins, and track your exploration progress as you go.
          </p>

          <div className="hero-stats" aria-label="Progress summary">
            <div className="stat">
              <div className="stat-k">Progress</div>
              <div className="stat-v">{progressPercent}%</div>
            </div>
            <div className="stat">
              <div className="stat-k">Viewed</div>
              <div className="stat-v">{viewedCount}/{totalCount}</div>
            </div>
            <div className="stat">
              <div className="stat-k">Goal</div>
              <div className="stat-v">Complete the collection</div>
            </div>
          </div>

          <div className="hero-actions">
            <button type="button" className="btn-primary" onClick={onGoToCreatures}>Browse creatures</button>
            {featured && (
              <button type="button" className="btn-ghost" onClick={() => onOpenCreature(featured)}>
                Spotlight: {featured.name}
              </button>
            )}
          </div>
        </div>

        <div className="hero-art" aria-hidden>
          <div className="hero-orb hero-orb-a" />
          <div className="hero-orb hero-orb-b" />
          <div className="collage">
            <img className="collage-item a" src="/assets/dragon.svg" alt="" />
            <img className="collage-item b" src="/assets/phoenix.svg" alt="" />
            <img className="collage-item c" src="/assets/griffin.svg" alt="" />
            <img className="collage-item d" src="/assets/kitsune.svg" alt="" />
            <img className="collage-item e" src="/assets/minotaur.svg" alt="" />
            <img className="collage-item f" src="/assets/banshee.svg" alt="" />
          </div>
        </div>
      </div>

      {picks.length > 0 && (
        <div className="home-strip">
          <div className="strip-head">
            <div className="strip-title">Featured creatures</div>
            <div className="strip-subtitle muted">Tap one to open details instantly.</div>
          </div>
          <div className="strip-row">
            {picks.map(c => (
              <button key={c.id} type="button" className="strip-chip" onClick={() => onOpenCreature(c)}>
                <img src={c.img} alt="" aria-hidden />
                <div className="strip-chip-text">
                  <div className="strip-chip-name">{c.name}</div>
                  <div className="strip-chip-meta muted">{c.type}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="home-panels">
        <div className="panel">
          <div className="panel-title">How it works</div>
          <ul className="panel-list">
            <li><b>Open</b> a creature to mark it as viewed.</li>
            <li><b>Favorite</b> creatures you love for quick access.</li>
            <li><b>Track</b> progress automatically (saved on this device).</li>
          </ul>
        </div>

        <div className="panel">
          <div className="panel-title">Pro tips</div>
          <ul className="panel-list">
            <li>Use search to filter by <b>name</b> or <b>type</b>.</li>
            <li>Click outside the modal or press <b>Esc</b> to close.</li>
            <li>Reset anytime to start a fresh exploration.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

