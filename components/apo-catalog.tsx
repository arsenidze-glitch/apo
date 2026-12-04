'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Search, SlidersHorizontal } from 'lucide-react'
import { categories, money, products } from '@/lib/apo'
import { ProductCard } from './apo-product'
import { Trail, useStore } from './apo-shell'

export function Catalog({initialCategory, query, saved}: {initialCategory: string; query: string; saved: boolean}) {
  const { favorites } = useStore()
  const [brand, setBrand] = useState('')
  const [type, setType] = useState('')
  const [max, setMax] = useState(1700)
  const [sort, setSort] = useState('recommended')
  const [open, setOpen] = useState(false)
  const group = categories.find(c => c.id === initialCategory)
  const title = saved ? 'Обрані товари' : query ? `Результати пошуку: «${query}»` : group?.name ?? 'Каталог товарів'
  const base = products.filter(p => (!saved || favorites.includes(p.id)) && (!group || p.category === group.id) && (!query || `${p.name} ${p.brand} ${p.type} ${categories.find(c => c.id === p.category)?.name}`.toLocaleLowerCase('uk').includes(query.trim().toLocaleLowerCase('uk'))))
  const visible = base.filter(p => (!brand || p.brand === brand) && (!type || p.type === type) && p.variants[0].price <= max)
  if (sort !== 'recommended') visible.sort((a,b) => (a.variants[0].price - b.variants[0].price) * (sort === 'asc' ? 1 : -1))
  const reset = () => {setBrand(''); setType(''); setMax(1700); setSort('recommended')}
  return <main id="main" className="wrap inner-page"><Trail current={title}/><div className="page-heading"><span className="eyebrow">ОНЛАЙН-АПТЕКА APO.</span><h1>{title}</h1></div><nav className="chips" aria-label="Фільтр за категорією"><Link href="/catalog" aria-current={!group && !query && !saved ? 'page' : undefined}>Усі товари</Link>{categories.map(c => <Link key={c.id} href={`/catalog?category=${c.id}`} aria-current={group?.id === c.id ? 'page' : undefined}>{c.short}</Link>)}</nav><button className="action outline mobile-filter" aria-controls="filters" aria-expanded={open} onClick={() => setOpen(!open)}><SlidersHorizontal size={18}/> Фільтри</button><div className="catalog-layout"><aside id="filters" className={`filters ${open ? 'filters-open' : ''}`} aria-label="Фільтри"><div className="filter-head"><b><SlidersHorizontal size={18}/> Фільтри</b><button onClick={reset}>Скинути</button></div><div className="filter-group"><label htmlFor="price">Ціна до <strong>{money(max)}</strong></label><input type="range" id="price" min="75" max="1700" step="25" value={max} onChange={e => setMax(Number(e.target.value))}/><div className="range-labels"><span>75 ₴</span><span>1 700 ₴</span></div></div><div className="filter-group"><label htmlFor="brand">Бренд</label><select id="brand" value={brand} onChange={e => setBrand(e.target.value)}><option value="">Усі бренди</option>{[...new Set(base.map(p=>p.brand))].map(item => <option key={item}>{item}</option>)}</select></div><div className="filter-group"><label htmlFor="type">Тип товару</label><select id="type" value={type} onChange={e => setType(e.target.value)}><option value="">Усі типи</option>{[...new Set(base.map(p=>p.type))].map(item => <option key={item}>{item}</option>)}</select></div></aside><section aria-label="Результати" className="results"><div className="results-bar"><span aria-live="polite">Знайдено: {visible.length}</span><label>Сортування <select value={sort} onChange={e => setSort(e.target.value)}><option value="recommended">Рекомендовані</option><option value="asc">Спочатку дешевші</option><option value="desc">Спочатку дорожчі</option></select></label></div>{visible.length ? <div className="product-grid catalog-grid">{visible.map(p => <ProductCard key={p.id} product={p}/>)}</div> : <div className="empty"><Search size={30}/><h2>Нічого не знайдено</h2><p>Змініть умови пошуку або поверніться до всіх товарів.</p><Link className="action primary" href="/catalog">Увесь каталог <ArrowRight size={18}/></Link></div>}</section></div></main>
}
