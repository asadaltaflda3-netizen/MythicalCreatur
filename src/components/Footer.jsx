import React from 'react'

export function Footer ({ year = new Date().getFullYear() }) {
  return (
    <footer className="footer" aria-label="Site footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src="/assets/logo.svg" className="footer-logo" alt="" aria-hidden />
          <div>
            <div className="footer-title">Mythical Creatures Explorer</div>
            <div className="footer-sub muted">A tiny interactive bestiary • Built with React</div>
          </div>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <div className="footer-col-title">Explore</div>
            <div className="footer-col-links">
              <span className="muted">Home</span>
              <span className="muted">Creatures</span>
              <span className="muted">Favorites</span>
            </div>
          </div>
          <div className="footer-col">
            <div className="footer-col-title">Experience</div>
            <div className="footer-col-links">
              <span className="muted">Progress tracking</span>
              <span className="muted">Keyboard friendly</span>
              <span className="muted">Reduced motion support</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="muted">© {year} Mythical Creatures Explorer</div>
        <div className="footer-badges" aria-hidden>
          <span className="footer-badge">Hover to animate</span>
          <span className="footer-badge">Click to learn</span>
          <span className="footer-badge">Track your journey</span>
        </div>
      </div>
    </footer>
  )
}

