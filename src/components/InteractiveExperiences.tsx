import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Sparkles, ShoppingBag, Plus, Minus, Trash2, RotateCcw, Download, Eraser, Pencil, Check, X } from 'lucide-react'
import './InteractiveExperiences.css'

type Product = { id: string; name: string; price: number; color: string; title: string; mood: string }
type CartLine = Product & { quantity: number }

const products: Product[] = [
  { id: 'lavender', name: 'Lavender Edition', price: 599, color: '#b9a4d4', title: 'little things.', mood: 'calm' },
  { id: 'blush', name: 'Blush Edition', price: 649, color: '#d99da5', title: 'dear diary.', mood: 'romantic' },
  { id: 'sage', name: 'Sage Edition', price: 599, color: '#9aaa91', title: 'slow days.', mood: 'grounded' },
  { id: 'midnight', name: 'Midnight Edition', price: 699, color: '#42445f', title: 'after hours.', mood: 'creative' },
]
const moods = [
  { id: 'calm', label: 'Peaceful & calm', detail: 'A gentle place to slow down and breathe.' },
  { id: 'romantic', label: 'Soft & romantic', detail: 'For love notes, memories and little joys.' },
  { id: 'grounded', label: 'Fresh & grounded', detail: 'For mindful plans and everyday growth.' },
  { id: 'creative', label: 'Dreamy & creative', detail: 'For midnight ideas and big imagination.' },
]

function readCart(): CartLine[] {
  try { return JSON.parse(localStorage.getItem('cumid-cart') || '[]') as CartLine[] } catch { return [] }
}

export default function InteractiveExperiences() {
  const [mood, setMood] = useState('')
  const [cart, setCart] = useState<CartLine[]>(readCart)
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [favorites, setFavorites] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('cumid-favorites') || '[]') as string[] } catch { return [] }
  })
  const [color, setColor] = useState('#9278ad')
  const [brush, setBrush] = useState(4)
  const [eraser, setEraser] = useState(false)
  const [thought, setThought] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)
  const previous = useRef<{ x: number; y: number } | null>(null)
  const history = useRef<ImageData[]>([])

  const recommendation = products.find(p => p.mood === mood)
  const count = cart.reduce((sum, item) => sum + item.quantity, 0)
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  useEffect(() => { localStorage.setItem('cumid-cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { localStorage.setItem('cumid-favorites', JSON.stringify(favorites)) }, [favorites])
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.fillStyle = '#fffdfb'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    history.current = [ctx.getImageData(0, 0, canvas.width, canvas.height)]
  }, [])

  function notify(message: string) {
    setToast(message)
    window.setTimeout(() => setToast(''), 2600)
  }
  function addToCart(product: Product) {
    setCart(current => {
      const existing = current.find(item => item.id === product.id)
      return existing ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { ...product, quantity: 1 }]
    })
    notify(`${product.name} added to your bag`)
  }
  function changeQuantity(id: string, delta: number) {
    setCart(current => current.map(item => item.id === id ? { ...item, quantity: item.quantity + delta } : item).filter(item => item.quantity > 0))
  }
  function toggleFavorite(id: string) {
    const active = favorites.includes(id)
    setFavorites(current => active ? current.filter(value => value !== id) : [...current, id])
    notify(active ? 'Removed from favourites' : 'Saved to your favourites')
  }
  function point(event: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current!
    const rect = canvas.getBoundingClientRect()
    return { x: (event.clientX - rect.left) * canvas.width / rect.width, y: (event.clientY - rect.top) * canvas.height / rect.height }
  }
  function startDrawing(event: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    canvas.setPointerCapture(event.pointerId)
    drawing.current = true
    previous.current = point(event)
    ctx.beginPath()
    ctx.moveTo(previous.current.x, previous.current.y)
  }
  function draw(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current || !previous.current) return
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const next = point(event)
    ctx.strokeStyle = eraser ? '#fffdfb' : color
    ctx.lineWidth = eraser ? brush * 5 : brush
    ctx.lineTo(next.x, next.y)
    ctx.stroke()
    previous.current = next
  }
  function stopDrawing() {
    if (!drawing.current) return
    drawing.current = false
    previous.current = null
    const ctx = canvasRef.current?.getContext('2d')
    if (ctx && canvasRef.current) history.current.push(ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height))
  }
  function clearCanvas() {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    ctx.fillStyle = '#fffdfb'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    history.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height))
  }
  function undoCanvas() {
    if (history.current.length < 2) return
    history.current.pop()
    const previousImage = history.current[history.current.length - 1]
    const ctx = canvasRef.current?.getContext('2d')
    if (ctx && previousImage) ctx.putImageData(previousImage, 0, 0)
  }
  function downloadCanvas() {
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement('a')
    link.download = 'cumid-scratchpad.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
    notify('Your doodle is ready to save')
  }

  return (
    <>
      <section className="experience-section" id="mood-matcher" aria-labelledby="mood-title">
        <div className="experience-heading">
          <span className="experience-kicker"><Sparkles size={15} /> A LITTLE QUIZ, A LOT OF YOU</span>
          <h2 id="mood-title">What is your <em>mood</em> today?</h2>
          <p>Choose the feeling that fits your day. We’ll find a diary to match it.</p>
        </div>
        <div className="mood-layout">
          <div className="mood-options" role="group" aria-label="Choose your mood">
            {moods.map(item => <button key={item.id} className={`mood-option ${mood === item.id ? 'selected' : ''}`} onClick={() => setMood(item.id)} aria-pressed={mood === item.id}>
              <span className="mood-radio" aria-hidden="true">{mood === item.id ? <Check size={13} /> : null}</span>
              <span><strong>{item.label}</strong><small>{item.detail}</small></span>
            </button>)}
          </div>
          <AnimatePresence mode="wait">
            {recommendation ? <motion.div key={recommendation.id} className="mood-result" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
              <span className="result-label">YOUR CUMID MATCH</span>
              <div className="mood-book" style={{ background: recommendation.color }}><span>THE</span><strong>{recommendation.title}</strong><i /> <small>CUMID STUDIO</small></div>
              <h3>{recommendation.name}</h3>
              <p>{moods.find(item => item.id === mood)?.detail}</p>
              <button className="experience-primary" onClick={() => addToCart(recommendation)}>Add your match · ₹{recommendation.price}</button>
            </motion.div> : <div className="mood-placeholder"><Sparkles size={28} /><strong>Your diary match is waiting</strong><span>Select a mood to reveal your cover.</span></div>}
          </AnimatePresence>
        </div>
      </section>

      <section className="experience-section scratch-section" id="scratchpad" aria-labelledby="scratch-title">
        <div className="experience-heading">
          <span className="experience-kicker"><Pencil size={15} /> YOUR LITTLE CREATIVE CORNER</span>
          <h2 id="scratch-title">A space to <em>doodle.</em></h2>
          <p>Sketch a tiny idea, leave a note, or simply let your hand wander.</p>
        </div>
        <div className="scratch-card">
          <div className="scratch-toolbar" aria-label="Drawing tools">
            <div className="tool-group"><label htmlFor="pen-color">Ink</label><input id="pen-color" type="color" value={color} onChange={e => { setColor(e.target.value); setEraser(false) }} aria-label="Pen colour" /></div>
            <div className="tool-group"><label htmlFor="brush-size">Size</label><input id="brush-size" type="range" min="1" max="14" value={brush} onChange={e => setBrush(Number(e.target.value))} /><output>{brush}px</output></div>
            <button className={`tool-button ${eraser ? 'tool-active' : ''}`} onClick={() => setEraser(!eraser)} aria-pressed={eraser}><Eraser size={16} /> Eraser</button>
            <button className="tool-button" onClick={undoCanvas}><RotateCcw size={16} /> Undo</button>
            <button className="tool-button" onClick={clearCanvas}><Trash2 size={16} /> Clear</button>
            <button className="tool-button tool-save" onClick={downloadCanvas}><Download size={16} /> Save PNG</button>
          </div>
          <canvas ref={canvasRef} width={1000} height={440} className="doodle-canvas" onPointerDown={startDrawing} onPointerMove={draw} onPointerUp={stopDrawing} onPointerCancel={stopDrawing} onPointerLeave={stopDrawing} aria-label="Drawing canvas. Use a mouse, stylus, or touch to draw." />
          <label className="thought-label" htmlFor="quick-thought">Or leave a quick thought</label>
          <textarea id="quick-thought" value={thought} onChange={e => setThought(e.target.value)} maxLength={240} placeholder="Today, I want to remember..." rows={2} />
          <div className="thought-footer"><span>{thought.length}/240 characters · stays in this session</span><button className="tool-button" onClick={() => { setThought(''); notify('Thought cleared') }}>Clear thought</button></div>
        </div>
      </section>

      <section className="experience-section shop-section" id="shop" aria-labelledby="shop-title">
        <div className="experience-heading">
          <span className="experience-kicker"><ShoppingBag size={15} /> PICK YOUR PAPER COMPANION</span>
          <h2 id="shop-title">A diary for every <em>little story.</em></h2>
          <p>Save your favourites and build a demo bag from the CUMID collection.</p>
        </div>
        <div className="shop-toolbar"><span>THE JOURNAL EDITION</span><button className="experience-primary bag-open" onClick={() => setCartOpen(true)}><ShoppingBag size={16} /> View bag ({count})</button></div>
        <div className="shop-grid">
          {products.map(product => <article className="shop-card" key={product.id}>
            <div className="shop-product-art" style={{ background: product.color }}><div className="shop-product-book"><span>THE</span><strong>{product.title}</strong><i /><small>CUMID STUDIO</small></div><button className={`product-heart ${favorites.includes(product.id) ? 'is-favourite' : ''}`} onClick={() => toggleFavorite(product.id)} aria-label={`${favorites.includes(product.id) ? 'Remove' : 'Add'} ${product.name} ${favorites.includes(product.id) ? 'from' : 'to'} favourites`} aria-pressed={favorites.includes(product.id)}><Heart size={18} fill={favorites.includes(product.id) ? 'currentColor' : 'none'} /></button></div>
            <div className="shop-card-info"><div><h3>{product.name}</h3><p>Thoughtfully made for your everyday stories.</p><strong>₹{product.price}</strong></div><button className="add-bag" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to bag`}><Plus size={18} /></button></div>
          </article>)}
        </div>
      </section>

      <AnimatePresence>
        {cartOpen && <div className="cart-overlay" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setCartOpen(false) }}>
          <motion.aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28 }}>
            <div className="cart-header"><div><span className="result-label">YOUR LITTLE BAG</span><h2 id="cart-title">Shopping bag ({count})</h2></div><button className="icon-close" onClick={() => setCartOpen(false)} aria-label="Close shopping bag"><X /></button></div>
            {cart.length ? <><div className="cart-lines">{cart.map(item => <div className="cart-line" key={item.id}><div className="cart-thumb" style={{ background: item.color }}><span>{item.title}</span></div><div className="cart-line-details"><strong>{item.name}</strong><span>₹{item.price}</span><div className="quantity-control"><button onClick={() => changeQuantity(item.id, -1)} aria-label={`Decrease ${item.name} quantity`}><Minus size={13} /></button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, 1)} aria-label={`Increase ${item.name} quantity`}><Plus size={13} /></button><button className="remove-line" onClick={() => setCart(current => current.filter(line => line.id !== item.id))} aria-label={`Remove ${item.name}`}><Trash2 size={14} /></button></div></div></div>)}</div><div className="cart-summary"><div><span>Subtotal</span><strong>₹{total}</strong></div><small>Demo cart only — checkout and payment are not connected.</small><button className="experience-primary" onClick={() => { setCartOpen(false); notify('Demo complete — no payment was taken') }}>Continue · Demo only</button></div></> : <div className="cart-empty"><ShoppingBag size={34} /><strong>Your bag is taking a little nap.</strong><span>Add a diary to see it here.</span><button className="experience-primary" onClick={() => setCartOpen(false)}>Explore diaries</button></div>}
          </motion.aside>
        </div>}
      </AnimatePresence>
      <div className="toast-region" aria-live="polite" aria-atomic="true">{toast && <div className="experience-toast"><Check size={16} /> {toast}</div>}</div>
    </>
  )
}
