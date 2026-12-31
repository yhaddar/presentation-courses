import { useEffect, useMemo, useState } from 'react'
import { dataAnalysisModules, type Lesson } from './content/modules'
import { PresentationMode } from './components/presentation/presentation-mode'
import './index.css'

const readProgress = () => {
  try { return JSON.parse(localStorage.getItem('datalab-progress') ?? '[]') as string[] }
  catch { return [] }
}

export default function App() {
  const [done, setDone] = useState<string[]>(readProgress)
  const [mid, setMid] = useState(dataAnalysisModules[0].id)
  const [lid, setLid] = useState(dataAnalysisModules[0].lessons[0].id)
  const [present, setPresent] = useState(false)
  const [presentModule, setPresentModule] = useState(false)

  useEffect(() => {
    try { localStorage.setItem('datalab-progress', JSON.stringify(done)) } catch { /* storage may be unavailable */ }
  }, [done])

  const mod = dataAnalysisModules.find((item) => item.id === mid) ?? dataAnalysisModules[0]
  const lesson = mod.lessons.find((item) => item.id === lid) ?? mod.lessons[0]
  const all = useMemo(() => dataAnalysisModules.flatMap((item) => item.lessons), [])
  const pct = Math.round(done.filter((id) => all.some((item) => item.id === id)).length / all.length * 100)
  const moduleSlides = useMemo(() => mod.lessons.flatMap((item, index) => [
    {
      kicker: `MODULE · LEÇON ${index + 1}/${mod.lessons.length}`,
      title: item.title,
      body: item.objective,
      bullets: ['Objectif et contexte professionnel', 'Démonstration et méthode', 'Atelier, vérification et livrable'],
      example: item.slides[0]?.example ?? '',
      task: 'Présentez le résultat attendu et les critères de qualité avant de commencer.',
      answer: 'Le livrable doit être exact, lisible, reproductible et adapté au besoin.',
      notes: 'Introduire la leçon, annoncer le résultat attendu et faire le lien avec la séance précédente.',
      image: item.image,
    },
    ...item.slides,
  ]), [mod])

  const choose = (id: string) => {
    const next = dataAnalysisModules.find((item) => item.id === id)
    if (!next) return
    setMid(id)
    setLid(next.lessons[0].id)
    setPresent(false)
  }
  const pick = (item: Lesson) => {
    setLid(item.id)
    setPresent(false)
    setPresentModule(false)
  }
  const launchLesson = () => { setPresentModule(false); setPresent(true) }
  const launchModule = () => { setPresentModule(true); setPresent(true) }

  return <div className="shell">
    <aside className="sidebar">
      <a className="brand"><b>D</b><span>DataLab Academy<small>DATA · ANALYTICS · BI</small></span></a>
      <label>PARCOURS EXPERT</label>
      <nav aria-label="Modules de formation">
        {dataAnalysisModules.map((item) => <button key={item.id} className={'module ' + (mid === item.id ? 'active' : '')} onClick={() => choose(item.id)} aria-current={mid === item.id ? 'page' : undefined}>
          <i>{item.icon}</i><span>{item.title}<small>{item.lessons.length} séances</small></span>
        </button>)}
      </nav>
      <div className="side-progress"><span>Progression <b>{pct}%</b></span><div><i style={{ width: pct + '%' }} /></div><small>{done.length} sur {all.length} séances terminées</small></div>
    </aside>
    <main>
      <header><div><small>DATALAB / PARCOURS ANALYSTE</small><h1>De la donnée à la décision.</h1></div><button className="primary" onClick={launchLesson}>▶ Lancer la leçon</button></header>
      <section className="hero"><small>DATA ANALYSIS · BEGINNER TO ADVANCED</small><h2>Transformez les données<br/><em>en décisions mesurables.</em></h2><p>Un parcours progressif, des méthodes professionnelles et des projets pratiques sur toute la chaîne analytique.</p><div className="stats"><span><b>05</b> technologies</span><span><b>{all.length}</b> séances</span><span><b>3 mois</b> · 1 séance par semaine</span></div></section>
      <div className="layout">
        <section>
          <div className="section-title"><div><small>LE PROGRAMME</small><h2>{mod.title}</h2><p>{mod.subtitle}</p></div><div className="section-actions"><span>{mod.lessons.length} LEÇONS</span><button className="module-present" onClick={launchModule}>▶ Présenter le module</button></div></div>
          {mod.lessons.map((item, index) => <button key={item.id} onClick={() => pick(item)} className={'lesson ' + (item.id === lesson.id ? 'chosen' : '')}>
            <b>{done.includes(item.id) ? '✓' : String(index + 1).padStart(2, '0')}</b><span>{item.title}<small>{item.duration} · {item.slides.length} séquences</small></span><i>↗</i>
          </button>)}
        </section>
        <article className="preview"><small>LEÇON SÉLECTIONNÉE · {lesson.duration}</small><div className="cover"><img src={lesson.image || mod.image} alt="" /><span>DATALAB<br/>ACADEMY</span></div><h2>{lesson.title}</h2><p>{lesson.objective}</p><div className="meta">{lesson.slides.length} séquences · Cas pratique · Corrigé · Notes formateur</div><button className="primary wide" onClick={launchLesson}>Commencer la leçon <span>→</span></button><button className="mark" onClick={() => setDone((value) => value.includes(lid) ? value.filter((id) => id !== lid) : [...value, lid])}>{done.includes(lid) ? '✓ Leçon terminée · Annuler' : '○ Marquer comme terminée'}</button></article>
      </div>
      <footer>DATALAB ACADEMY <span>EXPLORER · ANALYSER · DÉCIDER</span></footer>
    </main>
    {present && <PresentationMode title={presentModule ? mod.title : lesson.title} slides={presentModule ? moduleSlides : lesson.slides} onClose={() => setPresent(false)} />}
  </div>
}
