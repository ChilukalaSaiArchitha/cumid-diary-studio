
import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  BookOpen,
  Camera,
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  Heart,
  Sparkles,
  Palette,
  RotateCcw,
  X,
} from 'lucide-react'
import './DiaryEditor.css'

interface DiaryEditorProps {
  onBack: () => void
}

interface DiaryPage {
  id: number
  title: string
  content: string
  date: string
  background: string
  photo: string
  sticker: string
}

const backgrounds = [
  '#fffdf8',
  '#fbf0f3',
  '#f0edf8',
  '#eff4ed',
  '#f5f0e8',
  '#edf3f8',
]

const stickers = ['♡', '✿', '✦', '୨୧', '☾', '🦋', '☁️', '🎀']

const createPage = (id: number): DiaryPage => ({
  id,
  title: '',
  content: '',
  date: new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }),
  background: '#fffdf8',
  photo: '',
  sticker: '',
})

function DiaryEditor({ onBack }: DiaryEditorProps) {
  const [pages, setPages] = useState<DiaryPage[]>(() => {
    try {
      const saved = localStorage.getItem('cumid-diary-pages')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed
        }
      }
    } catch {
      // Start with a fresh diary if saved data is invalid.
    }
    return [createPage(1)]
  })

  const [currentIndex, setCurrentIndex] = useState(0)
  const [showStickers, setShowStickers] = useState(false)
  const [showColors, setShowColors] = useState(false)
  const [saved, setSaved] = useState(false)
  const [direction, setDirection] = useState(1)

  const photoInput = useRef<HTMLInputElement>(null)

  const currentPage = pages[currentIndex]

  useEffect(() => {
    try {
      localStorage.setItem('cumid-diary-pages', JSON.stringify(pages))
      setSaved(true)

      const timeout = window.setTimeout(() => {
        setSaved(false)
      }, 1500)

      return () => window.clearTimeout(timeout)
    } catch {
      setSaved(false)
    }
  }, [pages])

  const updatePage = (updates: Partial<DiaryPage>) => {
    setPages(previous =>
      previous.map((page, index) =>
        index === currentIndex
          ? { ...page, ...updates }
          : page
      )
    )
  }

  const addPage = () => {
    const newPage = createPage(
      Math.max(...pages.map(page => page.id), 0) + 1
    )

    setPages(previous => [...previous, newPage])
    setDirection(1)
    setCurrentIndex(pages.length)
  }

  const deletePage = () => {
    if (pages.length === 1) {
      updatePage({
        title: '',
        content: '',
        photo: '',
        sticker: '',
      })
      return
    }

    const updated = pages.filter(
      (_, index) => index !== currentIndex
    )

    setPages(updated)
    setCurrentIndex(Math.min(currentIndex, updated.length - 1))
  }

  const goToPage = (index: number) => {
    if (index < 0 || index >= pages.length) return

    setDirection(index > currentIndex ? 1 : -1)
    setCurrentIndex(index)
    setShowColors(false)
    setShowStickers(false)
  }

  const handlePhotoUpload = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0]
    event.target.value = ''

    if (!file || !file.type.startsWith('image/')) return

    if (file.size > 4 * 1024 * 1024) {
      alert('Please choose an image smaller than 4 MB.')
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updatePage({ photo: reader.result })
      }
    }

    reader.readAsDataURL(file)
  }

  const insertSticker = (sticker: string) => {
    updatePage({
      sticker: currentPage.sticker
        ? `${currentPage.sticker} ${sticker}`
        : sticker,
    })
    setShowStickers(false)
  }

  const clearDiary = () => {
    if (!window.confirm('Start a fresh diary? This will erase all your pages.')) {
      return
    }

    setPages([createPage(1)])
    setCurrentIndex(0)
  }

  return (
    <main className="diary-editor-page">

      {/* NAVIGATION */}
      <header className="editor-navbar">
        <button className="editor-back" onClick={onBack}>
          <ArrowLeft size={18} />
          Back to customization
        </button>

        <a href="#" className="editor-logo">
          cumid<span>.</span>
        </a>

        <div className="editor-save-status">
          <span className={saved ? 'save-dot active' : 'save-dot'} />
          {saved ? 'Saved automatically' : 'Your diary'}
        </div>
      </header>

      {/* INTRO */}
      <section className="editor-heading">
        <span className="editor-eyebrow">
          <Sparkles size={14} />
          YOUR LITTLE CORNER OF THE WORLD
        </span>

        <h1>
          Dear <span>Diary.</span>
        </h1>

        <p>
          Every page holds a little piece of your story.
        </p>
      </section>

      {/* TOOLBAR */}
      <section className="editor-toolbar">
        <div className="toolbar-left">
          <span className="toolbar-label">YOUR PAGE</span>
          <span className="page-counter">
            {currentIndex + 1} / {pages.length}
          </span>
        </div>

        <div className="toolbar-actions">
          <button
            onClick={() => setShowColors(!showColors)}
            className={showColors ? 'tool-button active' : 'tool-button'}
            title="Page background"
          >
            <Palette size={17} />
            <span>Paper</span>
          </button>

          <button
            onClick={() => photoInput.current?.click()}
            className="tool-button"
            title="Add photo"
          >
            <Camera size={17} />
            <span>Photo</span>
          </button>

          <button
            onClick={() => setShowStickers(!showStickers)}
            className={showStickers ? 'tool-button active' : 'tool-button'}
            title="Add sticker"
          >
            <Heart size={17} />
            <span>Stickers</span>
          </button>

          <input
            ref={photoInput}
            type="file"
            accept="image/*"
            hidden
            onChange={handlePhotoUpload}
          />
        </div>
      </section>

      {/* BACKGROUND PICKER */}
      <AnimatePresence>
        {showColors && (
          <motion.div
            className="editor-picker"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <span>Choose your paper colour</span>

            <div className="paper-colors">
              {backgrounds.map(color => (
                <button
                  key={color}
                  className={currentPage.background === color ? 'paper-color selected' : 'paper-color'}
                  style={{ backgroundColor: color }}
                  onClick={() => updatePage({ background: color })}
                  aria-label={`Choose ${color} paper`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* STICKER PICKER */}
      <AnimatePresence>
        {showStickers && (
          <motion.div
            className="editor-picker sticker-picker"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <div className="picker-heading">
              <span>Choose your decoration</span>
              <button onClick={() => setShowStickers(false)}>
                <X size={16} />
              </button>
            </div>

            <div className="editor-sticker-list">
              {stickers.map(sticker => (
                <button
                  key={sticker}
                  onClick={() => insertSticker(sticker)}
                >
                  {sticker}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* OPEN DIARY */}
      <section className="open-diary-area">
        <div className="open-diary-shadow" />

        <div className="open-diary">

          {/* LEFT PAGE */}
          <div className="diary-paper left-paper">
            <div className="paper-inner">
              <span className="paper-small-label">
                CUMID JOURNAL
              </span>

              <div className="left-page-center">
                <BookOpen size={30} strokeWidth={1} />

                <h2>A little<br />space for you.</h2>

                <span className="left-page-line" />

                <p>
                  Collect moments.<br />
                  Keep memories.<br />
                  Be yourself.
                </p>

                <span className="left-page-flower">✿</span>
              </div>

              <div className="paper-page-number">
                {currentIndex * 2 + 1}
              </div>
            </div>
          </div>

          {/* RIGHT PAGE */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentPage.id}
              className="diary-paper right-paper"
              style={{ backgroundColor: currentPage.background }}
              custom={direction}
              initial={{
                rotateY: direction > 0 ? 12 : -12,
                opacity: 0,
                x: direction > 0 ? 35 : -35,
              }}
              animate={{
                rotateY: 0,
                opacity: 1,
                x: 0,
              }}
              exit={{
                rotateY: direction > 0 ? -12 : 12,
                opacity: 0,
                x: direction > 0 ? -25 : 25,
              }}
              transition={{ duration: 0.35 }}
            >
              <div className="paper-inner">

                <div className="right-page-header">
                  <span>MY PERSONAL JOURNAL</span>
                  <span>{currentPage.date}</span>
                </div>

                <input
                  className="diary-entry-title"
                  value={currentPage.title}
                  onChange={event =>
                    updatePage({ title: event.target.value })
                  }
                  placeholder="Give this day a title..."
                  maxLength={60}
                />

                <textarea
                  className="diary-entry-content"
                  value={currentPage.content}
                  onChange={event =>
                    updatePage({ content: event.target.value })
                  }
                  placeholder={"Dear diary,\n\nToday I want to remember..."}
                />

                {currentPage.photo && (
                  <div className="diary-entry-photo">
                    <img src={currentPage.photo} alt="Diary memory" />
                    <button
                      onClick={() => updatePage({ photo: '' })}
                      aria-label="Remove photo"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}

                {currentPage.sticker && (
                  <div className="diary-entry-stickers">
                    {currentPage.sticker}
                  </div>
                )}

                <div className="right-page-footer">
                  <span>with love, always ♡</span>
                  <span>{currentIndex * 2 + 2}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="diary-middle-binding" />
        </div>
      </section>

      {/* PAGE NAVIGATION */}
      <section className="editor-page-navigation">
        <button
          className="page-nav-button"
          onClick={() => goToPage(currentIndex - 1)}
          disabled={currentIndex === 0}
        >
          <ChevronLeft size={18} />
          Previous
        </button>

        <div className="page-dots">
          {pages.map((page, index) => (
            <button
              key={page.id}
              className={currentIndex === index ? 'page-dot active' : 'page-dot'}
              onClick={() => goToPage(index)}
              aria-label={`Go to page ${index + 1}`}
            />
          ))}
        </div>

        <button
          className="page-nav-button"
          onClick={() => goToPage(currentIndex + 1)}
          disabled={currentIndex === pages.length - 1}
        >
          Next
          <ChevronRight size={18} />
        </button>
      </section>

      {/* EDITOR ACTIONS */}
      <section className="editor-bottom-actions">
        <button className="add-page-button" onClick={addPage}>
          <Plus size={18} />
          Add a new page
        </button>

        <button
          className="delete-page-button"
          onClick={deletePage}
        >
          <Trash2 size={16} />
          Clear page
        </button>
      </section>

      {/* FOOTER */}
      <footer className="editor-footer">
        <span className="editor-logo">
          cumid<span>.</span>
        </span>

        <span>
          Your thoughts deserve a beautiful place.
        </span>

        <button onClick={clearDiary} title="Start a fresh diary">
          <RotateCcw size={14} />
          New diary
        </button>
      </footer>

    </main>
  )
}

export default DiaryEditor
