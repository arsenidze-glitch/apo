'use client'

import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import type { Product } from '@/lib/apo'
import { ProductArt } from './apo-product'

const views = ['Загальний вигляд', 'Упаковка зблизька', 'Деталь виробу']
export function ProductGallery({product}: {product: Product}) {
  const [view, setView] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const step = (delta: number) => setView(current => (current + delta + views.length) % views.length)
  return <div className="gallery">
    <div className="detail-art"><button className="gallery-trigger" aria-label="Збільшити фото" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><ProductArt product={product} view={view} priority/><span className="gallery-expand"><Expand size={20}/></span></button>{product.badge && <span className="badge">{product.badge}</span>}</div>
    <div className="thumbnails" role="group" aria-label="Мініатюри товару">{views.map((label, index) => <button key={label} aria-label={label} aria-pressed={view === index} onClick={() => setView(index)}><ProductArt product={product} view={index} decorative/></button>)}</div>
    <dialog className="apo-dialog gallery-dialog" ref={dialog} aria-label={`Галерея: ${product.name}`} onKeyDown={event => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); step(event.key === 'ArrowLeft' ? -1 : 1) } }}>
      <div className="gallery-dialog-head"><strong>{product.name}</strong><button className="plain-icon" aria-label="Закрити галерею" onClick={() => dialog.current?.close()}><X size={21}/></button></div>
      <ProductArt product={product} view={view}/><div className="gallery-nav"><button className="action outline" aria-label="Попереднє фото" onClick={() => step(-1)}><ChevronLeft size={20}/></button><span aria-live="polite">{view + 1} / {views.length} · {views[view]}</span><button className="action outline" aria-label="Наступне фото" onClick={() => step(1)}><ChevronRight size={20}/></button></div>
    </dialog>
  </div>
}
