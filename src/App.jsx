import React, { useEffect, useMemo, useState } from 'react'
import './App.css'
import { CREATURES } from './data/creatures.js'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import { Topbar } from './components/Topbar.jsx'
import { CreatureModal } from './components/CreatureModal.jsx'
import { Footer } from './components/Footer.jsx'
import { Home } from './views/Home.jsx'
import { Creatures } from './views/Creatures.jsx'

export default function App () {
  const [view, setView] = useState('home')
  const [selected, setSelected] = useState(null)
  const [favoriteIds, setFavoriteIds] = useLocalStorage('mce_favs', [])
  const [viewedIds, setViewedIds] = useLocalStorage('mce_viewed', [])

  const progress = useMemo(() => {
    if (CREATURES.length === 0) return 0
    return Math.round((viewedIds.length / CREATURES.length) * 100)
  }, [viewedIds.length])

  const featured = useMemo(() => CREATURES[0] || null, [])

  function openCreature (c) {
    setSelected(c)
    setViewedIds(prev => (prev.includes(c.id) ? prev : [...prev, c.id]))
    window.location.hash = `#${c.id}`
  }

  function toggleFav (id) {
    setFavoriteIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  useEffect(() => {
    // hash navigation support
    const id = window.location.hash.replace('#', '')
    if (id) {
      const found = CREATURES.find(c => c.id === id)
      if (found) {
        setView('creatures')
        openCreature(found)
      }
    }
  }, [])

  function navigate (next) {
    setView(next)
    if (next === 'home') window.location.hash = ''
  }

  function resetProgress () {
    setViewedIds([])
    setFavoriteIds([])
    setSelected(null)
    window.location.hash = ''
  }

  return (
    <div className="app-root">
      <Topbar
        view={view}
        onNavigate={navigate}
        progressPercent={progress}
        viewedCount={viewedIds.length}
        totalCount={CREATURES.length}
        onResetProgress={resetProgress}
      />

      <main className="container">
        <div className="view-swap" key={view}>
        {view === 'home' && (
          <Home
            totalCount={CREATURES.length}
            viewedCount={viewedIds.length}
            progressPercent={progress}
            onGoToCreatures={() => navigate('creatures')}
            featured={featured}
            creatures={CREATURES}
            onOpenCreature={(c) => { navigate('creatures'); openCreature(c) }}
          />
        )}

        {view === 'creatures' && (
          <Creatures
            creatures={CREATURES}
            viewedIds={viewedIds}
            favoriteIds={favoriteIds}
            onOpenCreature={(c) => { openCreature(c); setView('creatures') }}
            onToggleFavorite={toggleFav}
            onResetFilters={() => {}}
          />
        )}
        </div>
      </main>

      <CreatureModal
        creature={selected}
        isFavorite={selected ? favoriteIds.includes(selected.id) : false}
        onClose={() => setSelected(null)}
        onToggleFavorite={toggleFav}
      />

      <Footer />
    </div>
  )
}
