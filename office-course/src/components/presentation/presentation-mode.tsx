import { useCallback, useEffect, useRef, useState } from 'react'

type Slide = {
  kicker?: string
  title: string
  body?: string
  bullets?: string[]
  example?: string
  task?: string
  answer?: string
  notes?: string
  image?: string
  resources?: { label: string; href: string }[]
}

export function PresentationMode({ title, slides, onClose }: { title: string; slides: Slide[]; onClose: () => void }) {
  const [index, setIndex] = useState(0)
  const [notesOpen, setNotesOpen] = useState(false)
  const [overviewOpen, setOverviewOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const slide = slides[index]
  const progress = slides.length ? ((index + 1) / slides.length) * 100 : 0

  const goTo = useCallback((next: number) => {
    setIndex(Math.max(0, Math.min(slides.length - 1, next)))
  }, [slides.length])

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) await rootRef.current?.requestFullscreen?.()
      else await document.exitFullscreen?.()
    } catch {
      // Fullscreen can be unavailable in embedded or restricted browser contexts.
    }
  }, [])

  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', syncFullscreen)
    return () => document.removeEventListener('fullscreenchange', syncFullscreen)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName)) return
      if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') {
        event.preventDefault()
        goTo(index + 1)
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault()
        goTo(index - 1)
      } else if (event.key === 'Home') {
        event.preventDefault()
        goTo(0)
      } else if (event.key === 'End') {
        event.preventDefault()
        goTo(slides.length - 1)
      } else if (event.key.toLowerCase() === 'f') {
        event.preventDefault()
        void toggleFullscreen()
      } else if (event.key.toLowerCase() === 'n') {
        setNotesOpen(value => !value)
      } else if (event.key.toLowerCase() === 'o') {
        setOverviewOpen(value => !value)
      } else if (event.key === 'Escape') {
        if (overviewOpen) setOverviewOpen(false)
        else if (notesOpen) setNotesOpen(false)
        else if (!document.fullscreenElement) onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goTo, index, notesOpen, overviewOpen, onClose, slides.length, toggleFullscreen])

  if (!slide) return null

  return (
    <div ref={rootRef} className="presentation presentation-pro" role="dialog" aria-modal="true" aria-label={title}>
      <header className="presentation-topbar">
        <div className="presentation-brand"><span className="presentation-brand-mark">✦</span><span><b>FORMATION</b><small>{title}</small></span></div>
        <div className="presentation-top-meta"><span className="live-dot" /> MODE PRÉSENTATION <span className="top-divider">·</span> {index + 1} / {slides.length}</div>
        <nav aria-label="Outils de présentation">
          <button className={notesOpen ? 'tool-active' : ''} onClick={() => setNotesOpen(value => !value)} title="Notes du formateur (N)">☷ <span>Notes</span></button>
          <button className={overviewOpen ? 'tool-active' : ''} onClick={() => setOverviewOpen(value => !value)} title="Vue d'ensemble (O)">▦ <span>Vue d'ensemble</span></button>
          <button onClick={() => void toggleFullscreen()} title="Plein écran (F)">{isFullscreen ? '↙' : '⛶'} <span>{isFullscreen ? 'Quitter' : 'Plein écran'}</span></button>
          <button className="presentation-close" onClick={onClose} title="Fermer (Échap)">×</button>
        </nav>
      </header>

      <main className="presentation-workspace">
        <div className="presentation-canvas">
          <div className="slide-frame" key={index}>
            <div className="slide-accent" />
            <div className="slide-content">
              <div className="slide-eyebrow"><span>{String(index + 1).padStart(2, '0')}</span>{slide.kicker || 'COURS · FORMATION PROFESSIONNELLE'}</div>
              <h1>{slide.title}</h1>
              {slide.body && <p className="slide-lead">{slide.body}</p>}
              {slide.image && <img className="slide-illustration" src={slide.image} alt="" />}
              {slide.resources?.length ? <div className="slide-resources"><b>FICHIERS POUR LA DÉMONSTRATION</b>{slide.resources.map(resource => <a key={resource.href} href={resource.href} download>{resource.label} ↗</a>)}</div> : null}
              {slide.bullets?.length ? <ul className="slide-points">{slide.bullets.map((item, i) => <li key={i}><span>{String(i + 1).padStart(2, '0')}</span>{item}</li>)}</ul> : null}
              {slide.example && <section className="slide-callout example"><b><span>↗</span> EXEMPLE CONCRET</b><p>{slide.example}</p></section>}
              {slide.task && <section className="slide-callout task"><b><span>✳</span> MISE EN PRATIQUE</b><p>{slide.task}</p>{slide.answer && <details><summary>Afficher le corrigé</summary><p>{slide.answer}</p></details>}</section>}
            </div>
            <div className="slide-footer"><span>FORMATION PROFESSIONNELLE</span><span>{String(index + 1).padStart(2, '0')} <i>/ {String(slides.length).padStart(2, '0')}</i></span></div>
          </div>
        </div>

        {notesOpen && <aside className="presenter-panel"><div className="panel-heading"><div><small>ESPACE FORMATEUR</small><h3>Notes de présentation</h3></div><button onClick={() => setNotesOpen(false)} aria-label="Fermer les notes">×</button></div><p>{slide.notes || 'Aucune note n’a été ajoutée pour cette séquence.'}</p><div className="panel-hint">Ces notes sont visibles uniquement dans l’interface de présentation.</div></aside>}

        {overviewOpen && <div className="overview-backdrop" onClick={() => setOverviewOpen(false)}><section className="slide-overview" onClick={event => event.stopPropagation()}><div className="panel-heading"><div><small>PLAN DE LA PRÉSENTATION</small><h3>Parcourir les séquences</h3></div><button onClick={() => setOverviewOpen(false)} aria-label="Fermer la vue d'ensemble">×</button></div><div className="overview-grid">{slides.map((item, i) => <button key={i} className={i === index ? 'overview-item current' : 'overview-item'} onClick={() => { goTo(i); setOverviewOpen(false) }}><span>{String(i + 1).padStart(2, '0')}</span><b>{item.title}</b><small>{item.kicker || 'Séquence'}</small></button>)}</div></section></div>}
      </main>

      <footer className="presentation-controls">
        <div className="control-counter"><b>{String(index + 1).padStart(2, '0')}</b><span>/ {String(slides.length).padStart(2, '0')}</span></div>
        <div className="control-progress"><div style={{ width: progress + '%' }} /></div>
        <div className="control-actions"><button onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Séquence précédente">←</button><button className="next-slide" onClick={() => goTo(index + 1)} disabled={index === slides.length - 1} aria-label="Séquence suivante">→</button></div>
        <span className="keyboard-hint">← → NAVIGUER <i>·</i> F PLEIN ÉCRAN <i>·</i> N NOTES</span>
      </footer>
    </div>
  )
}
