'use client'

import { ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react'

export function Stepper({quantity, change, label}: {quantity: number; change: (amount: number) => void; label: string}) {
  return <div className="stepper" role="group" aria-label={label}><button type="button" disabled={quantity <= 1} aria-label="Зменшити кількість" onClick={() => change(-1)}><Minus size={16}/></button><output aria-live="polite">{quantity}</output><button type="button" disabled={quantity >= 99} aria-label="Збільшити кількість" onClick={() => change(1)}><Plus size={16}/></button></div>
}

export function Pagination({label, page, pages, change}: {label: string; page: number; pages: number; change: (page: number) => void}) {
  if (pages <= 1) return null
  return <nav className="pagination" aria-label={label}><button type="button" aria-label="Попередня сторінка" disabled={page === 1} onClick={() => change(page - 1)}><ChevronLeft size={18}/></button>{Array.from({length: pages}, (_, i) => <button type="button" key={i} aria-label={`Сторінка ${i + 1}`} aria-current={i + 1 === page ? 'page' : undefined} onClick={() => change(i + 1)}>{i + 1}</button>)}<button type="button" aria-label="Наступна сторінка" disabled={page === pages} onClick={() => change(page + 1)}><ChevronRight size={18}/></button></nav>
}
