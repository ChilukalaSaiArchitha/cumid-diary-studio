import MyCollection from './components/MyCollection'
import type { SavedDiaryDesign } from './components/CustomizationStudio'
import { useState } from 'react'
import {
  ArrowRight,
  Heart,
  ShoppingBag,
  Sparkles,
  RotateCw,
  Palette,
  BookOpen,
  Star,
} from 'lucide-react'
import { motion } from 'framer-motion'
import CustomizationStudio from './components/CustomizationStudio'
import DiaryEditor from './components/DiaryEditor'
import InteractiveExperiences from './components/InteractiveExperiences'
import './index.css'

const covers = [
  {
    name: 'Lavender',
    color: '#b9a4d4',
    title: 'little things.',
    subtitle: 'A JOURNAL FOR YOUR THOUGHTS',
    description: 'For your dreams, thoughts and little everyday moments.',
    tag: 'BESTSELLER',
  },
  {
    name: 'Blush',
    color: '#d99da5',
    title: 'dear diary.',
    subtitle: 'A PLACE FOR YOUR MEMORIES',
    description: 'A soft space to collect your favourite memories.',
    tag: 'ROMANTIC EDITION',
  },
  {
    name: 'Sage',
    color: '#9aaa91',
    title: 'slow days.',
    subtitle: 'GROW AT YOUR OWN PACE',
    description: 'For peaceful mornings and mindful reflections.',
    tag: 'MINIMAL EDITION',
  },
  {
    name: 'Midnight',
    color: '#42445f',
    title: 'after hours.',
    subtitle: 'YOUR THOUGHTS, YOUR UNIVERSE',
    description: 'For late-night thoughts and endless imagination.',
    tag: 'LIMITED EDITION',
  },
]

function App() {
  const [selected, setSelected] = useState(0)
  const [liked, setLiked] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [studioOpen, setStudioOpen] = useState(false)
  const [editorOpen, setEditorOpen] = useState(false)
  const [collectionOpen, setCollectionOpen] = useState(false)
  const [editingDesign, setEditingDesign] = useState<SavedDiaryDesign | null>(null)


  const cover = covers[selected]

  if (editorOpen) {
    return <DiaryEditor onBack={() => setEditorOpen(false)} />
  }
if (collectionOpen) {
  return (
    <MyCollection
      onBack={() => setCollectionOpen(false)}
      onCreateNew={() => {
        setEditingDesign(null)
        setCollectionOpen(false)
        setStudioOpen(true)
      }}
      onEdit={(design) => {
        setEditingDesign(design)
        setCollectionOpen(false)
        setStudioOpen(true)
      }}
    />
  )
}
  if (studioOpen) {
  return (
    <CustomizationStudio
      onBack={() => {
        setStudioOpen(false)
        setEditingDesign(null)
      }}
      onOpenEditor={() => setEditorOpen(true)}
      initialColorIndex={selected}
      initialDesign={editingDesign}
      onSaved={() => {
        setStudioOpen(false)
        setEditingDesign(null)
        setCollectionOpen(true)
      }}
    />
  )
}


  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo">
          cumid<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#collection">Collection</a>
          <a href="#mood-matcher">Mood Match</a>
          <a href="#scratchpad">Doodle</a>
          <a href="#shop">Shop</a>
          <a href="#about">Our Story</a>
        </div>

        <button
          className="bag-button"
          aria-label="Open my saved collection" title="My collection"
          onClick={() => setCollectionOpen(true)}

        >
          <ShoppingBag size={20} />
        </button>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">
            <Sparkles size={15} />
            YOUR STORY, YOUR STYLE
          </span>

          <h1>
            Make space for
            <br />
            <span>your thoughts.</span>
          </h1>

          <p className="hero-description">
            A little place for your big dreams, random thoughts,
            beautiful memories and everything in between.
          </p>

          <div className="hero-actions">
            <a href="#collection" className="primary-button">
              Explore diaries <ArrowRight size={17} />
            </a>

            <a href="#about" className="secondary-button">
              Discover more
            </a>
          </div>

          <div className="hero-note">
            <span className="note-line" />
            Designed for your everyday moments.
          </div>
        </div>

        {/* FEATURED DIARY */}
        <div className="preview-area">
          <div className="preview-label">
            <span>01 / THE EVERYDAY JOURNAL</span>
            <span>YOUR PERSONAL SPACE</span>
          </div>

          <div className="diary-stage">
            <motion.div
              className="diary"
              animate={{
                rotateY: rotation,
                backgroundColor: cover.color,
              }}
              transition={{ duration: 0.65 }}
            >
              <div className="diary-spine" />

              <div className="diary-decoration">
                <span className="diary-small">THE</span>
                <span className="diary-title">
                  {cover.title}
                </span>
                <span className="diary-divider" />
                <span className="diary-caption">
                  {cover.subtitle}
                </span>
                <span className="diary-star">✳</span>
              </div>

              <div className="diary-bottom">
                CUMID STUDIO · EST. 2026
              </div>
            </motion.div>

            <div className="diary-shadow" />
          </div>

          <div className="customizer">
            <div className="customizer-heading">
              <div>
                <span className="small-label">MAKE IT YOURS</span>
                <h3>{cover.name} Edition</h3>
              </div>

              <button
                className={`heart-button ${liked ? 'liked' : ''}`}
                onClick={() => setLiked(!liked)}
                aria-label="Toggle favourite"
              >
                <Heart
                  size={19}
                  fill={liked ? 'currentColor' : 'none'}
                />
              </button>
            </div>

            <div className="color-options">
              <span className="small-label">
                <Palette size={14} />
                CHOOSE YOUR COVER
              </span>

              <div className="swatches">
                {covers.map((item, index) => (
                  <button
                    key={item.name}
                    className={`swatch ${
                      selected === index ? 'active' : ''
                    }`}
                    style={{ backgroundColor: item.color }}
                    onClick={() => setSelected(index)}
                    aria-label={`Select ${item.name}`}
                    title={item.name}
                  />
                ))}
              </div>
            </div>

            <div className="preview-actions">
              <button
                className="rotate-button"
                onClick={() =>
                  setRotation(rotation === 0 ? 180 : 0)
                }
              >
                <RotateCw size={16} />
                Flip diary
              </button>

              <button
                className="customize-button"
                onClick={() => setStudioOpen(true)}
              >
                Customize <ArrowRight size={16} />
              </button>
            </div>

            <button
              className="open-editor-home"
              onClick={() => setEditorOpen(true)}
            >
              <BookOpen size={17} />
              Open my diary
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* ACTUAL COLLECTION SECTION */}
      <section className="diary-collection" id="collection">
        <div className="collection-heading">
          <span className="collection-eyebrow">
            <Sparkles size={14} /> THE CUMID COLLECTION
          </span>

          <h2>
            Find your <span>kind of diary.</span>
          </h2>

          <p>
            Different covers, different moods, one beautiful place
            for your stories.
          </p>
        </div>

        <div className="collection-grid">
          {covers.map((item, index) => (
            <motion.article
              className="collection-card"
              key={item.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
            >
              <div className="collection-image">
                <span className="collection-tag">
                  {item.tag}
                </span>

                <motion.div
                  className="collection-book"
                  style={{ backgroundColor: item.color }}
                  whileHover={{
                    rotateY: -15,
                    rotateZ: -3,
                    y: -9,
                  }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="collection-book-spine" />

                  <div className="collection-book-content">
                    <span>THE</span>
                    <h3>{item.title}</h3>
                    <i />
                    <p>{item.subtitle}</p>
                    <span className="collection-book-star">✳</span>
                  </div>

                  <div className="collection-book-footer">
                    CUMID STUDIO · 2026
                  </div>
                </motion.div>
              </div>

              <div className="collection-card-info">
                <div>
                  <span className="collection-number">
                    0{index + 1} / JOURNAL
                  </span>

                  <h3>{item.name} Edition</h3>
                  <p>{item.description}</p>
                </div>

                <button
                  className="collection-select"
                  onClick={() => {
                    setSelected(index)
                    setStudioOpen(true)
                  }}
                  aria-label={`Customize ${item.name} diary`}
                >
                  <ArrowRight size={19} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="collection-bottom">
          <Star size={15} />
          Every diary begins with your story.
        </div>
      </section>

      <InteractiveExperiences />

      {/* ABOUT */}
      <section className="bottom-section" id="about">
        <div>
          <span className="small-label">
            A LITTLE MORE PERSONAL
          </span>

          <h2>
            Not just a diary. <span>A feeling.</span>
          </h2>
        </div>

        <p>
          For the plans you make, the dreams you chase,
          and the moments you never want to forget.
        </p>
      </section>

      {/* FOOTER */}
      <footer>
        <span className="logo">
          cumid<span>.</span>
        </span>

        <span>
          Made for the love of little things. © 2026
        </span>
      </footer>
    </main>
  )
}

export default App
