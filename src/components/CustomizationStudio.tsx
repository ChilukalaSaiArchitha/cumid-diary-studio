import { useEffect, useRef, useState } from 'react'
import type {
  PointerEvent,
  ChangeEvent,
  CSSProperties,
} from 'react'

import { motion } from 'framer-motion'

import {
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Heart,
  Sparkles,
  Check,
  Save,
  Camera,
  Upload,
  Trash2,
  BookOpen,
} from 'lucide-react'

interface CustomizationStudioProps {
  onBack: () => void
  onOpenEditor: () => void
  initialColorIndex?: number
  initialDesign?: SavedDiaryDesign | null
  onSaved?: () => void
}

export type SavedDiaryDesign = {
  id: string
  diaryName: string
  subtitle: string
  colorIndex: number
  color: { name: string; color: string }
  font: string
  theme: string
  foil: { name: string; color: string }
  intensity: number
  photo: string
  scrapbookItems: ScrapbookItem[]
  layout: string
  coverMode: 'blank' | 'text' | 'creative'
  showThe: boolean
  showTitle: boolean
  showSubtitle: boolean
  showSymbol: boolean
  showFooter: boolean
  textColor: string
  titleFontSize: number
  textAlignment: 'left' | 'center' | 'right'
  textPositionY: number
  savedAt: string
}

export type ScrapbookItem = {
  id: string
  kind: 'photo' | 'sticker'
  content: string
  x: number
  y: number
  rotation: number
}

const covers = [
  { name: 'Lavender', color: '#b9a4d4' },
  { name: 'Blush', color: '#d99da5' },
  { name: 'Sage', color: '#9aaa91' },
  { name: 'Midnight', color: '#42445f' },
  { name: 'Cream', color: '#d8c6a5' },
  { name: 'Ocean', color: '#7798ad' },
]

const fonts = [
  { name: 'Elegant', value: "'Playfair Display', serif" },
  { name: 'Modern', value: "'DM Sans', sans-serif" },
  { name: 'Classic', value: 'Georgia, serif' },
  { name: 'Handwritten', value: "'Brush Script MT', cursive" },
]

const themes = [
  { name: 'Minimal', symbol: '○' },
  { name: 'Celestial', symbol: '☾ ✦' },
  { name: 'Coquette', symbol: '୨୧' },
  { name: 'Floral', symbol: '❀' },
  { name: 'Botanical', symbol: '❧' },
  { name: 'Scrapbook', symbol: '✉' },
]

const foils = [
  { name: 'Gold', color: '#f6df9c' },
  { name: 'Silver', color: '#e5e4e8' },
  { name: 'Rose gold', color: '#edb5a7' },
]

const coverLayouts = [
  {
    id: 'classic',
    name: 'Classic',
    description: 'Elegant and balanced',
    symbol: '▤',
  },
  {
    id: 'scrapbook',
    name: 'Scrapbook',
    description: 'Photos and cute stickers',
    symbol: '▧',
  },
  {
    id: 'full',
    name: 'Full Cover',
    description: 'Use the entire cover',
    symbol: '▣',
  },
  {
    id: 'aesthetic',
    name: 'Aesthetic',
    description: 'Dreamy themed designs',
    symbol: '✧',
  },
]

const stickers = [
  { symbol: '୨୧', name: 'Bow' },
  { symbol: '♡', name: 'Heart' },
  { symbol: '✿', name: 'Flower' },
  { symbol: '✦', name: 'Star' },
  { symbol: '☾', name: 'Moon' },
  { symbol: '🦋', name: 'Butterfly' },
  { symbol: '🎀', name: 'Ribbon' },
  { symbol: '☁️', name: 'Cloud' },
]

// Compress uploaded images before storing them.
const compressImage = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onerror = () => reject(new Error('Unable to read image'))

    reader.onload = () => {
      const image = new Image()

      image.onerror = () => reject(new Error('Invalid image'))

      image.onload = () => {
        const maxSize = 850
        const scale = Math.min(
          1,
          maxSize / Math.max(image.width, image.height)
        )

        const canvas = document.createElement('canvas')

        canvas.width = Math.max(1, Math.round(image.width * scale))
        canvas.height = Math.max(1, Math.round(image.height * scale))

        const context = canvas.getContext('2d')

        if (!context) {
          reject(new Error('Image processing unavailable'))
          return
        }

        context.drawImage(
          image,
          0,
          0,
          canvas.width,
          canvas.height
        )

        resolve(canvas.toDataURL('image/jpeg', 0.72))
      }

      image.src = reader.result as string
    }

    reader.readAsDataURL(file)
  })
}

function CustomizationStudio({
  onBack,
  onOpenEditor,
  initialColorIndex = 0,
  initialDesign = null,
  onSaved,
}: CustomizationStudioProps) {

  // DESIGN STATES
  const [selectedColor, setSelectedColor] = useState(initialDesign?.colorIndex ?? initialColorIndex)
  const [diaryName, setDiaryName] = useState(initialDesign?.diaryName ?? 'My little journal')
  const [subtitle, setSubtitle] = useState(initialDesign?.subtitle ?? 'A JOURNAL FOR YOU')
  const [selectedFont, setSelectedFont] = useState(initialDesign?.font ?? fonts[0].value)
  const [selectedTheme, setSelectedTheme] = useState(initialDesign?.theme ?? 'Celestial')
  const [selectedFoil, setSelectedFoil] = useState(initialDesign?.foil ?? foils[0])
  const [intensity, setIntensity] = useState(initialDesign?.intensity ?? 55)

  // FOUR COVER LAYOUTS
  const [selectedLayout, setSelectedLayout] = useState(initialDesign?.layout ?? 'classic')

  // COVER TEXT CUSTOMIZATION
  const [coverMode, setCoverMode] = useState<'blank' | 'text' | 'creative'>(initialDesign?.coverMode ?? 'creative')
  const [showThe, setShowThe] = useState(initialDesign?.showThe ?? true)
  const [showTitle, setShowTitle] = useState(initialDesign?.showTitle ?? true)
  const [showSubtitle, setShowSubtitle] = useState(initialDesign?.showSubtitle ?? true)
  const [showSymbol, setShowSymbol] = useState(initialDesign?.showSymbol ?? true)
  const [showFooter, setShowFooter] = useState(initialDesign?.showFooter ?? true)
  const [textColor, setTextColor] = useState(initialDesign?.textColor ?? '#ffffff')
  const [titleFontSize, setTitleFontSize] = useState(initialDesign?.titleFontSize ?? 30)
  const [textAlignment, setTextAlignment] = useState<'left' | 'center' | 'right'>(initialDesign?.textAlignment ?? 'center')
  const [textPositionY, setTextPositionY] = useState(initialDesign?.textPositionY ?? 0)

  // PERSONAL PHOTO
  const [photo, setPhoto] = useState(initialDesign?.photo ?? '')
  const [uploadError, setUploadError] = useState('')

  // 3D DIARY
  const [rotation, setRotation] = useState(0)
  const [isLiked, setIsLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [designId, setDesignId] = useState<string | null>(initialDesign?.id ?? null)
  const [isDragging, setIsDragging] = useState(false)

  // SCRAPBOOK
  const [scrapbookItems, setScrapbookItems] = useState<ScrapbookItem[]>(initialDesign?.scrapbookItems ?? [])
  const [draggingItem, setDraggingItem] = useState<string | null>(null)

  // REFERENCES
  const dragging = useRef(false)
  const lastPointerX = useRef(0)

  const fileInput = useRef<HTMLInputElement>(null)
  const collageInput = useRef<HTMLInputElement>(null)

  const dragData = useRef<{
    id: string
    startX: number
    startY: number
    initialX: number
    initialY: number
  } | null>(null)

  const cover = covers[selectedColor]

  useEffect(() => {
    if (!initialDesign) setSelectedColor(initialColorIndex)
  }, [initialColorIndex, initialDesign])

  const normalizedRotation = ((rotation % 360) + 360) % 360

  const isBackView =
    normalizedRotation >= 90 && normalizedRotation < 270

  // PERSONAL COVER PHOTO UPLOAD
  const handlePhotoUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      setUploadError('Please select an image file.')
      event.target.value = ''
      return
    }

    if (file.size > 1.5 * 1024 * 1024) {
      setUploadError('Please choose an image smaller than 1.5 MB.')
      event.target.value = ''
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhoto(reader.result)
        setUploadError('')
      }
    }

    reader.onerror = () => {
      setUploadError('Unable to read this image.')
    }

    reader.readAsDataURL(file)
    event.target.value = ''
  }

  const removePhoto = () => {
    setPhoto('')
    setUploadError('')
  }

  // MULTIPLE SCRAPBOOK PHOTO UPLOAD
  const handleCollageUpload = async (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(event.target.files || [])

    event.target.value = ''

    const remaining = 8 - scrapbookItems.filter(
      item => item.kind === 'photo'
    ).length

    if (remaining <= 0) {
      setUploadError('You can add up to 8 collage photos.')
      return
    }

    const validFiles = files
      .filter(file => file.type.startsWith('image/'))
      .slice(0, remaining)

    if (validFiles.length === 0) {
      setUploadError('Please select valid image files.')
      return
    }

    if (validFiles.some(file => file.size > 5 * 1024 * 1024)) {
      setUploadError('Each collage photo must be under 5 MB.')
      return
    }

    try {
      const compressed = await Promise.all(
        validFiles.map(file => compressImage(file))
      )

      setScrapbookItems(previous => {
        const newItems: ScrapbookItem[] = compressed.map(
          (content, index) => {
            const position = previous.length + index

            return {
              id: `${Date.now()}-${position}-${Math.random()}`,
              kind: 'photo',
              content,
              x: 8 + (position % 3) * 29,
              y: 8 + (position % 4) * 19,
              rotation: Math.random() * 12 - 6,
            }
          }
        )

        return [...previous, ...newItems]
      })

      setUploadError('')
    } catch {
      setUploadError('Unable to process the photos. Try again.')
    }
  }

  // ADD STICKER
  const addSticker = (symbol: string) => {
    setScrapbookItems(previous => [
      ...previous,
      {
        id: `${Date.now()}-${Math.random()}`,
        kind: 'sticker',
        content: symbol,
        x: 30 + Math.random() * 30,
        y: 20 + Math.random() * 40,
        rotation: Math.random() * 20 - 10,
      },
    ])
  }

  // START SCRAPBOOK DRAG
  const startItemDrag = (
    event: PointerEvent<HTMLDivElement>,
    item: ScrapbookItem
  ) => {
    if (event.button !== 0) return

    event.preventDefault()
    event.stopPropagation()

    dragData.current = {
      id: item.id,
      startX: event.clientX,
      startY: event.clientY,
      initialX: item.x,
      initialY: item.y,
    }

    setDraggingItem(item.id)

    event.currentTarget.setPointerCapture(event.pointerId)
  }

  // MOVE SCRAPBOOK ELEMENT
  const moveItem = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragData.current

    if (!drag) return

    const rect = event.currentTarget.getBoundingClientRect()

    if (!rect.width || !rect.height) return

    const deltaX =
      ((event.clientX - drag.startX) / rect.width) * 100

    const deltaY =
      ((event.clientY - drag.startY) / rect.height) * 100

    setScrapbookItems(previous =>
      previous.map(item => {
        if (item.id !== drag.id) return item

        const maxX = item.kind === 'photo' ? 70 : 90

        return {
          ...item,
          x: Math.max(0, Math.min(maxX, drag.initialX + deltaX)),
          y: Math.max(0, Math.min(90, drag.initialY + deltaY)),
        }
      })
    )
  }

  // STOP SCRAPBOOK DRAG
  const stopItemDrag = () => {
    dragData.current = null
    setDraggingItem(null)
  }

  // ROTATE ELEMENT
  const rotateItem = (id: string) => {
    setScrapbookItems(previous =>
      previous.map(item =>
        item.id === id
          ? { ...item, rotation: item.rotation + 15 }
          : item
      )
    )
  }

  // REMOVE ELEMENT
  const removeItem = (id: string) => {
    setScrapbookItems(previous =>
      previous.filter(item => item.id !== id)
    )
  }

  // CLEAR SCRAPBOOK
  const clearScrapbook = () => {
    setScrapbookItems([])
    setUploadError('')
  }

  // 3D DIARY ROTATION
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return

    dragging.current = true
    lastPointerX.current = event.clientX

    setIsDragging(true)

    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return

    const movement = event.clientX - lastPointerX.current

    lastPointerX.current = event.clientX

    setRotation(previous => previous + movement * 0.9)
  }

  const handlePointerUp = () => {
    dragging.current = false
    setIsDragging(false)
  }

  const flipDiary = () => {
    setRotation(previous => previous + 180)
  }

  // SAVE MULTIPLE DIARY DESIGNS
  const saveDesign = () => {
    const design: SavedDiaryDesign = {
      id: designId ?? `diary-${Date.now()}`, 
      diaryName: diaryName.trim() || 'My little journal',
      subtitle,
      colorIndex: selectedColor,
      color: cover,
      font: selectedFont,
      theme: selectedTheme,
      foil: selectedFoil,
      intensity,
      photo,
      scrapbookItems,
      layout: selectedLayout,
      coverMode,
      showThe,
      showTitle,
      showSubtitle,
      showSymbol,
      showFooter,
      textColor,
      titleFontSize,
      textAlignment,
      textPositionY,
      savedAt: new Date().toISOString(),
    }

    try {
      const existing = JSON.parse(
        localStorage.getItem('cumid-saved-diaries') || '[]'
      ) as SavedDiaryDesign[]
      const index = existing.findIndex(item => item.id === design.id)
      setDesignId(design.id)

      if (index >= 0) existing[index] = design
      else existing.unshift(design)

      localStorage.setItem('cumid-saved-diaries', JSON.stringify(existing))
      // Keep a latest-design copy for compatibility with the earlier version.
      localStorage.setItem('cumid-diary-design', JSON.stringify(design))
      setSaved(true)
      onSaved?.()
      window.setTimeout(() => setSaved(false), 2500)
    } catch {
      setUploadError(
        'Browser storage is full. Remove some photos or older designs and try again.'
      )
    }
  }

  return (
    <main className="studio-page pinterest-studio">

      {/* NAVIGATION */}
      <header className="studio-navbar">
        <button className="studio-back" onClick={onBack}>
          <ArrowLeft size={18} />
          Back to store
        </button>

        <a href="#" className="logo">
          cumid<span>.</span>
        </a>

        <div className="studio-status">
          <Sparkles size={15} />
          YOUR DREAM JOURNAL
        </div>
      </header>

      {/* HEADING */}
      <div className="studio-heading">
        <span className="eyebrow">
          <Sparkles size={14} />
          A LITTLE PIECE OF YOU
        </span>

        <h1>
          Design your <span>dream diary.</span>
        </h1>

        <p>
          A little creativity, a little magic, and a whole lot of you.
        </p>
      </div>

      <section className="studio-layout">
                {/* LIVE PREVIEW */}
        <div className="studio-preview-panel pinterest-preview">

          <div className="studio-preview-top">
            <span>YOUR CREATION</span>
            <span>LIVE 3D PREVIEW</span>
          </div>

          <div
            className={`studio-diary-stage ${isDragging ? 'dragging' : ''}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            role="group"
            aria-label="Drag horizontally to rotate the diary"
          >

            <motion.div
              className="studio-diary pinterest-diary"
              animate={{ rotateY: rotation }}
              transition={
                isDragging
                  ? { duration: 0 }
                  : { duration: 0.55, ease: 'easeOut' }
              }
              style={{ backgroundColor: cover.color }}
            >

              {/* FRONT COVER */}
              <div
                className={`studio-diary-face studio-front pinterest-cover theme-${selectedTheme.toLowerCase()} cover-layout-${selectedLayout}`}
                style={{
                  backgroundColor: cover.color,
                  backgroundImage: photo
                    ? `linear-gradient(rgba(0,0,0,0.12), rgba(0,0,0,0.12)), url("${photo}")`
                    : undefined,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  '--pattern-opacity': intensity / 100,
                  '--foil-color': selectedFoil.color,
                } as CSSProperties}
              >

                <div className="studio-spine" />

                {!photo && (
                  <div className="pinterest-pattern">

                    {selectedTheme === 'Celestial' && (
                      <>
                        <span className="motif motif-one">☾</span>
                        <span className="motif motif-two">✦</span>
                        <span className="motif motif-three">✧</span>
                        <span className="motif motif-four">✦</span>
                      </>
                    )}

                    {selectedTheme === 'Coquette' && (
                      <>
                        <span className="motif motif-one">୨୧</span>
                        <span className="motif motif-two">♡</span>
                        <span className="motif motif-three">୨୧</span>
                      </>
                    )}

                    {selectedTheme === 'Floral' && (
                      <>
                        <span className="motif motif-one">❀</span>
                        <span className="motif motif-two">✿</span>
                        <span className="motif motif-three">❁</span>
                        <span className="motif motif-four">✿</span>
                      </>
                    )}

                    {selectedTheme === 'Botanical' && (
                      <>
                        <span className="motif motif-one">❧</span>
                        <span className="motif motif-two">❦</span>
                        <span className="motif motif-three">❧</span>
                      </>
                    )}

                    {selectedTheme === 'Scrapbook' && (
                      <>
                        <span className="scrap-decoration">✉</span>
                        <span className="scrap-sticker">♡</span>
                        <span className="scrap-tape" />
                      </>
                    )}

                    {selectedTheme === 'Minimal' && (
                      <span className="minimal-decoration">○</span>
                    )}

                  </div>
                )}

                {/* DRAGGABLE SCRAPBOOK ELEMENTS */}
                {coverMode === 'creative' && (
                  <div
                    className="scrapbook-layer"
                    onPointerMove={moveItem}
                    onPointerUp={stopItemDrag}
                    onPointerCancel={stopItemDrag}
                    onLostPointerCapture={stopItemDrag}
                  >
                    {scrapbookItems.map(item => (
                      <div
                        key={item.id}
                        className={`scrapbook-item ${
                          item.kind === 'photo'
                            ? 'scrapbook-photo'
                            : 'scrapbook-sticker'
                        } ${
                          draggingItem === item.id
                            ? 'is-dragging'
                            : ''
                        }`}
                        style={{
                          left: `${item.x}%`,
                          top: `${item.y}%`,
                          transform: `rotate(${item.rotation}deg)`,
                          zIndex: draggingItem === item.id ? 20 : 5,
                        }}
                        onPointerDown={event => startItemDrag(event, item)}
                      >

                        {item.kind === 'photo' ? (
                          <>
                            <img
                              src={item.content}
                              alt="Scrapbook memory"
                              draggable={false}
                            />

                            <span className="polaroid-caption">
                              little memories ♡
                            </span>
                          </>
                        ) : (
                          <span className="sticker-symbol">
                            {item.content}
                          </span>
                        )}

                        <div className="scrapbook-item-tools">
                          <button
                            type="button"
                            onPointerDown={event => event.stopPropagation()}
                            onClick={() => rotateItem(item.id)}
                            aria-label="Rotate element"
                          >
                            ↻
                          </button>

                          <button
                            type="button"
                            onPointerDown={event => event.stopPropagation()}
                            onClick={() => removeItem(item.id)}
                            aria-label="Remove element"
                          >
                            ×
                          </button>
                        </div>

                      </div>
                    ))}
                  </div>
                )}

                {/* CUSTOMIZABLE COVER TEXT */}
                {coverMode !== 'blank' && (
                  <div
                    className={`pinterest-cover-content cover-text-${coverMode}`}
                    style={{
                      textAlign: textAlignment,
                      transform: `translateY(${textPositionY}px)`,
                    }}
                  >
                    {showThe && (
                      <span className="cover-the" style={{ color: textColor }}>
                        THE
                      </span>
                    )}

                    {showTitle && (
                      <h2
                        style={{
                          fontFamily: selectedFont,
                          color: textColor,
                          fontSize: `${titleFontSize}px`,
                          textAlign: textAlignment,
                        }}
                      >
                        {diaryName || 'Your journal'}
                      </h2>
                    )}

                    {showTitle && showSubtitle && (
                      <span
                        className="cover-line"
                        style={{ backgroundColor: textColor }}
                      />
                    )}

                    {showSubtitle && (
                      <span
                        className="cover-subtitle"
                        style={{
                          color: textColor,
                          textAlign: textAlignment,
                        }}
                      >
                        {subtitle || 'YOUR PERSONAL JOURNAL'}
                      </span>
                    )}

                    {showSymbol && (
                      <span className="cover-symbol" style={{ color: textColor }}>
                        ✳
                      </span>
                    )}
                  </div>
                )}

                {coverMode !== 'blank' && showFooter && (
                  <span className="studio-cover-footer">
                    CUMID STUDIO · EST. 2026
                  </span>
                )}

              </div>

              {/* BACK COVER */}
              <div className="studio-diary-face studio-back">
                <div className="studio-back-content">
                  <span>YOUR STORY STARTS HERE</span>
                  <h3>Made with love.</h3>
                  <p>
                    A little space for all the things that make you, you.
                  </p>
                  <span className="back-symbol">✳</span>
                </div>
              </div>

            </motion.div>
          </div>

          <p className="studio-drag-hint">
            <RotateCw size={14} />
            Drag to explore your diary
          </p>

          <div className="studio-preview-footer">
            <div>
              <span className="small-label">YOUR DESIGN</span>
              <h3>
                {cover.name} · {selectedTheme} · {
                  coverLayouts.find(
                    layout => layout.id === selectedLayout
                  )?.name
                }
              </h3>
              <span className="studio-angle">
                Rotation: {Math.round(normalizedRotation)}°
              </span>
            </div>

            <div className="studio-preview-buttons">
              <button
                className="studio-icon-button"
                onClick={() => setIsLiked(!isLiked)}
                aria-label="Toggle favourite"
              >
                <Heart
                  size={19}
                  fill={isLiked ? 'currentColor' : 'none'}
                  color={isLiked ? '#bd7187' : 'currentColor'}
                />
              </button>

              <button className="studio-rotate" onClick={flipDiary}>
                <RotateCw size={16} />
                {isBackView ? 'Front view' : 'Back view'}
              </button>
            </div>
          </div>

          <div className="studio-preview-hint">
            <Sparkles size={14} />
            Made with a little bit of magic.
          </div>
        </div>

        {/* CUSTOMIZATION PANEL */}
        <div className="studio-controls pinterest-controls">

          <div className="studio-controls-heading">
            <span className="small-label">YOUR CREATIVE CORNER</span>
            <h2>Make it yours.</h2>
            <p>Choose your colours, patterns and little details.</p>
          </div>

          {/* 01 TITLE */}
          <div className="studio-control-group">
            <label htmlFor="diary-name">01. Your diary title</label>

            <input
              id="diary-name"
              type="text"
              maxLength={35}
              value={diaryName}
              onChange={event => setDiaryName(event.target.value)}
              placeholder="e.g. My little world"
            />

            <span className="studio-helper">
              {diaryName.length}/35 characters
            </span>
          </div>

          {/* 02 SUBTITLE */}
          <div className="studio-control-group">
            <label htmlFor="diary-subtitle">02. A little subtitle</label>

            <input
              id="diary-subtitle"
              type="text"
              maxLength={35}
              value={subtitle}
              onChange={event => setSubtitle(event.target.value)}
              placeholder="Your favourite little quote"
            />
          </div>

          {/* 03 COVER TEXT CUSTOMIZATION */}
          <div className="studio-control-group cover-text-controls">
            <label>03. Choose your cover text style</label>

            <div className="cover-mode-grid">
              {([
                { id: 'blank', title: 'Blank cover', note: 'No cover text' },
                { id: 'text', title: 'Text cover', note: 'Clean typography' },
                { id: 'creative', title: 'Creative', note: 'Text + decorations' },
              ] as const).map(mode => (
                <button
                  type="button"
                  key={mode.id}
                  className={`cover-mode-option ${coverMode === mode.id ? 'selected' : ''}`}
                  onClick={() => setCoverMode(mode.id)}
                >
                  <strong>{mode.title}</strong>
                  <small>{mode.note}</small>
                  {coverMode === mode.id && <Check size={13} />}
                </button>
              ))}
            </div>

            <p className="scrapbook-toolbar-label">
              Show or hide cover elements
            </p>

            <div className="cover-text-toggles">
              <label className="cover-toggle">
                <span>THE label</span>
                <input
                  type="checkbox"
                  checked={showThe}
                  onChange={event => setShowThe(event.target.checked)}
                />
              </label>

              <label className="cover-toggle">
                <span>Diary title</span>
                <input
                  type="checkbox"
                  checked={showTitle}
                  onChange={event => setShowTitle(event.target.checked)}
                />
              </label>

              <label className="cover-toggle">
                <span>Subtitle</span>
                <input
                  type="checkbox"
                  checked={showSubtitle}
                  onChange={event => setShowSubtitle(event.target.checked)}
                />
              </label>

              <label className="cover-toggle">
                <span>Decorative symbol</span>
                <input
                  type="checkbox"
                  checked={showSymbol}
                  onChange={event => setShowSymbol(event.target.checked)}
                />
              </label>

              <label className="cover-toggle">
                <span>CUMID footer</span>
                <input
                  type="checkbox"
                  checked={showFooter}
                  onChange={event => setShowFooter(event.target.checked)}
                />
              </label>
            </div>

            <div className="cover-text-setting">
              <label htmlFor="cover-text-color">Cover text colour</label>

              <div className="cover-color-picker">
                <input
                  id="cover-text-color"
                  type="color"
                  value={textColor}
                  onChange={event => setTextColor(event.target.value)}
                />
                <span>{textColor.toUpperCase()}</span>
              </div>
            </div>

            <div className="cover-text-setting">
              <label htmlFor="cover-title-size">
                Title size · {titleFontSize}px
              </label>

              <input
                id="cover-title-size"
                type="range"
                min="14"
                max="48"
                value={titleFontSize}
                onChange={event => setTitleFontSize(Number(event.target.value))}
              />
            </div>

            <div className="cover-text-setting">
              <label>Text alignment</label>

              <div className="cover-alignment-options">
                {(['left', 'center', 'right'] as const).map(alignment => (
                  <button
                    type="button"
                    key={alignment}
                    className={textAlignment === alignment ? 'selected' : ''}
                    onClick={() => setTextAlignment(alignment)}
                  >
                    {alignment.charAt(0).toUpperCase() + alignment.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="cover-text-setting">
              <label htmlFor="cover-text-position">
                Vertical position · {textPositionY}px
              </label>

              <input
                id="cover-text-position"
                type="range"
                min="-100"
                max="100"
                value={textPositionY}
                onChange={event => setTextPositionY(Number(event.target.value))}
              />
            </div>
          </div>
                    {/* 04 COVER COLOR */}
          <div className="studio-control-group">
            <label>04. Choose your colour palette</label>

            <div className="studio-color-grid">
              {covers.map((item, index) => (
                <button
                  type="button"
                  key={item.name}
                  className={`studio-color-option ${
                    selectedColor === index ? 'selected' : ''
                  }`}
                  onClick={() => setSelectedColor(index)}
                >
                  <span
                    className="studio-color-circle"
                    style={{ backgroundColor: item.color }}
                  />

                  <span>{item.name}</span>

                  {selectedColor === index && <Check size={13} />}
                </button>
              ))}
            </div>
          </div>

          {/* 05 THEMES */}
          <div className="studio-control-group">
            <label>05. Pick your Pinterest aesthetic</label>

            <div className="pinterest-theme-grid">
              {themes.map(theme => (
                <button
                  type="button"
                  key={theme.name}
                  className={`pinterest-theme-option ${
                    selectedTheme === theme.name ? 'selected' : ''
                  }`}
                  onClick={() => setSelectedTheme(theme.name)}
                >
                  <span>{theme.symbol}</span>
                  <small>{theme.name}</small>

                  {selectedTheme === theme.name && (
                    <Check size={13} />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* 06 FOUR DIARY LAYOUTS */}
          <div className="studio-control-group">
            <label>06. Choose your diary layout ♡</label>

            <div className="cover-layout-grid">
              {coverLayouts.map(layout => (
                <button
                  type="button"
                  key={layout.id}
                  className={`cover-layout-option ${
                    selectedLayout === layout.id ? 'selected' : ''
                  }`}
                  onClick={() => {
                    setSelectedLayout(layout.id)
                    setRotation(0)
                  }}
                >
                  <div
                    className={`layout-mini-preview mini-${layout.id}`}
                  >
                    <span className="mini-cover-title">THE</span>

                    <span className="mini-cover-main">
                      {layout.id === 'scrapbook'
                        ? '♡ ✿'
                        : layout.id === 'aesthetic'
                          ? '☾ ✦'
                          : 'My diary'}
                    </span>

                    <span className="mini-cover-footer">✳</span>
                  </div>

                  <div className="layout-option-details">
                    <strong>{layout.name}</strong>
                    <small>{layout.description}</small>
                  </div>

                  {selectedLayout === layout.id && (
                    <Check
                      size={15}
                      className="layout-selected-check"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* 07 PERSONAL COVER PHOTO */}
          <div className="studio-control-group">
            <label>07. Make it personal with your photo</label>

            <div className="pinterest-upload-area">
              {photo ? (
                <div className="pinterest-photo-preview">
                  <img src={photo} alt="Your uploaded diary cover" />

                  <div>
                    <strong>Your photo is ready!</strong>
                    <span>It is now your diary cover.</span>
                  </div>

                  <button
                    type="button"
                    className="pinterest-remove-photo"
                    onClick={removePhoto}
                    aria-label="Remove uploaded photo"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="pinterest-upload-button"
                  onClick={() => fileInput.current?.click()}
                >
                  <Camera size={23} />
                  <strong>Upload your own cover</strong>
                  <span>JPG, PNG or WEBP · Max 1.5 MB</span>

                  <span className="upload-action">
                    <Upload size={14} />
                    Choose photo
                  </span>
                </button>
              )}

              <input
                ref={fileInput}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                hidden
                onChange={handlePhotoUpload}
              />
            </div>

            {uploadError && (
              <p className="pinterest-error" role="alert">
                {uploadError}
              </p>
            )}
          </div>

          {/* 08 SCRAPBOOK EDITOR */}
          <div className="studio-control-group">
            <label>08. Decorate your diary ♡</label>

            <button
              type="button"
              className="scrapbook-add-photo"
              onClick={() => collageInput.current?.click()}
            >
              <Camera size={18} />
              Add photos to collage
              <span>+ Upload</span>
            </button>

            <input
              ref={collageInput}
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={handleCollageUpload}
            />

            <p className="scrapbook-toolbar-label">
              Choose your little decorations
            </p>

            <div className="scrapbook-sticker-grid">
              {stickers.map(sticker => (
                <button
                  type="button"
                  key={sticker.name}
                  className="scrapbook-sticker-button"
                  onClick={() => addSticker(sticker.symbol)}
                  title={`Add ${sticker.name}`}
                >
                  <span>{sticker.symbol}</span>
                  <small>{sticker.name}</small>
                </button>
              ))}
            </div>

            <div className="scrapbook-management">
              <span>
                {scrapbookItems.length} decorative elements
              </span>

              <button
                type="button"
                onClick={clearScrapbook}
                disabled={scrapbookItems.length === 0}
              >
                <Trash2 size={13} />
                Clear all
              </button>
            </div>

            <p className="studio-save-note">
              Drag photos and stickers around your diary cover.
              Use ↻ to rotate and × to remove.
            </p>
          </div>

          {/* 09 TYPOGRAPHY */}
          <div className="studio-control-group">
            <label>09. Choose your typography</label>

            <div className="studio-font-grid">
              {fonts.map(font => (
                <button
                  type="button"
                  key={font.name}
                  className={`studio-font-option ${
                    selectedFont === font.value ? 'selected' : ''
                  }`}
                  onClick={() => setSelectedFont(font.value)}
                >
                  <span style={{ fontFamily: font.value }}>Ag</span>

                  {font.name}

                  {selectedFont === font.value && (
                    <Check size={13} />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* 10 METALLIC DETAILS */}
          <div className="studio-control-group">
            <label>10. Choose your little metallic details</label>

            <div className="pinterest-foil-grid">
              {foils.map(foil => (
                <button
                  type="button"
                  key={foil.name}
                  className={`pinterest-foil-option ${
                    selectedFoil.name === foil.name ? 'selected' : ''
                  }`}
                  onClick={() => setSelectedFoil(foil)}
                >
                  <span style={{ backgroundColor: foil.color }} />

                  {foil.name}

                  {selectedFoil.name === foil.name && (
                    <Check size={13} />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* 11 PATTERN INTENSITY */}
          <div className="studio-control-group">
            <label htmlFor="pattern-intensity">
              11. Pattern intensity
            </label>

            <div className="pinterest-range-label">
              <span>Subtle</span>
              <span>Dreamy</span>
              <span>Bold</span>
            </div>

            <input
              id="pattern-intensity"
              className="pinterest-range"
              type="range"
              min="0"
              max="100"
              value={intensity}
              onChange={event => setIntensity(Number(event.target.value))}
            />
          </div>

          {/* SAVE DESIGN */}
          <button
            type="button"
            className="studio-save-button"
            onClick={saveDesign}
          >
            {saved ? <Check size={18} /> : <Save size={18} />}

            {saved ? 'Your design is saved!' : 'Save my dream diary'}

            {!saved && <ArrowRight size={17} />}
          </button>

          {/* OPEN DIARY EDITOR */}
          <button
            type="button"
            className="studio-save-button"
            onClick={onOpenEditor}
          >
            <BookOpen size={18} />
            Start writing in my diary
            <ArrowRight size={17} />
          </button>

          <p className="studio-save-note">
            Your design and scrapbook elements are saved in this browser.
          </p>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="studio-footer">
        <span className="logo">
          cumid<span>.</span>
        </span>

        <span>Little things. Big feelings. Made with love.</span>
      </footer>

    </main>
  )
}

export default CustomizationStudio