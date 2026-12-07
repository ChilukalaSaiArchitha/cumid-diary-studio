import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Plus, Trash2 } from 'lucide-react'
import type { SavedDiaryDesign } from './CustomizationStudio'
import './MyCollection.css'

interface MyCollectionProps {
  onBack: () => void
  onCreateNew: () => void
  onEdit: (design: SavedDiaryDesign) => void
}

const STORAGE_KEY = 'cumid-saved-diaries'

function MyCollection({ onBack, onCreateNew, onEdit }: MyCollectionProps) {
  const [diaries, setDiaries] = useState<SavedDiaryDesign[]>([])
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  const loadDiaries = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      setDiaries(Array.isArray(saved) ? saved : [])
    } catch {
      setDiaries([])
    }
  }

  useEffect(() => {
    loadDiaries()
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) loadDiaries()
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const deleteDiary = (id: string) => {
    const updated = diaries.filter(diary => diary.id !== id)
    setDiaries(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    setConfirmDelete(null)
  }

  return (
    <main className="my-collection-page">
      <header className="my-collection-nav">
        <button className="my-collection-back" onClick={onBack}>
          <ArrowLeft size={17} /> Back to CUMID
        </button>
        <a className="my-collection-logo" href="#home">cumid<span>.</span></a>
        <span className="my-collection-nav-label">YOUR PERSONAL LIBRARY</span>
      </header>

      <section className="my-collection-content">
        <div className="my-collection-heading">
          <span className="my-collection-eyebrow">✦ YOUR LITTLE WORLD</span>
          <h1>My <em>collection.</em></h1>
          <p>Every cover, every thought, every little piece of you.</p>
        </div>

        <div className="my-collection-toolbar">
          <span>{diaries.length} {diaries.length === 1 ? 'DIARY' : 'DIARIES'} SAVED</span>
          <button className="my-collection-create" onClick={onCreateNew}>
            <Plus size={17} /> Create a diary
          </button>
        </div>

        {diaries.length === 0 ? (
          <div className="my-collection-empty">
            <div className="my-collection-empty-icon"><BookOpen size={29} /></div>
            <h2>Your story starts here.</h2>
            <p>You haven't saved any diaries yet. Design your first cover and it will live here.</p>
            <button className="my-collection-create" onClick={onCreateNew}>
              Create your first diary <ArrowRight size={17} />
            </button>
          </div>
        ) : (
          <div className="my-collection-grid">
            {diaries.map(diary => (
              <article className="my-diary-card" key={diary.id}>
                <div className="my-diary-art" style={{ background: `${diary.color?.color || '#b9a4d4'}22` }}>
                  <div className="my-diary-book" style={{ backgroundColor: diary.color?.color || '#b9a4d4' }}>
                    <span className="my-diary-the">{diary.showThe ? 'THE' : ''}</span>
                    <h2 style={{ color: diary.textColor || '#fff', fontFamily: diary.font || 'Georgia, serif', fontSize: `${Math.min(diary.titleFontSize || 30, 34)}px`, textAlign: diary.textAlignment || 'center' }}>
                      {diary.coverMode === 'blank' || diary.showTitle === false ? '' : diary.diaryName}
                    </h2>
                    {diary.showSubtitle !== false && diary.coverMode !== 'blank' && <p>{diary.subtitle}</p>}
                    {diary.showSymbol !== false && diary.coverMode !== 'blank' && <span className="my-diary-symbol">✳</span>}
                    {diary.showFooter !== false && diary.coverMode !== 'blank' && <small>CUMID STUDIO · 2026</small>}
                  </div>
                </div>
                <div className="my-diary-info">
                  <span className="my-diary-meta">{diary.color?.name || 'Custom'} EDITION · {diary.theme}</span>
                  <h3>{diary.diaryName || 'My little journal'}</h3>
                  <p>Saved {new Date(diary.savedAt).toLocaleDateString()}</p>
                  <div className="my-diary-actions">
                    <button className="my-diary-edit" onClick={() => onEdit(diary)}>
                      Continue editing <ArrowRight size={16} />
                    </button>
                    <button className="my-diary-delete" aria-label="Delete diary" onClick={() => setConfirmDelete(diary.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                  {confirmDelete === diary.id && (
                    <div className="my-diary-confirm">
                      <span>Delete this saved diary?</span>
                      <button onClick={() => deleteDiary(diary.id)}>Delete</button>
                      <button onClick={() => setConfirmDelete(null)}>Cancel</button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="my-collection-footer">
        <span className="my-collection-logo">cumid<span>.</span></span>
        <span>Made for the love of little things.</span>
      </footer>
    </main>
  )
}

export default MyCollection
