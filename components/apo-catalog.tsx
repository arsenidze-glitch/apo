'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronRight, Search, SlidersHorizontal } from 'lucide-react'
import { brands, categories, categoryPath, inStock, money, products, type Product } from '@/lib/apo'
import { ProductCard } from './apo-product'
import { Trail, useStore } from './apo-shell'
import { Pagination } from './apo-controls'

const defaults = { brand: '', type: '', min: '', max: '', stock: false, sale: false, sort: 'recommended' }

function CatalogDirectory({ category, isCatalog }: { category?: string; isCatalog: boolean }) {
  return <nav className="home-directory catalog-directory" aria-labelledby="catalog-directory-heading">
    <h2 id="catalog-directory-heading">Розділи каталогу</h2>
    <ul>
      <li><Link href="/catalog" aria-current={isCatalog ? 'page' : undefined}>Усі товари <ChevronRight size={16} aria-hidden/></Link></li>
      {categories.map(item => <li key={item.id}><Link href={categoryPath(item.id)} aria-current={category === item.id ? 'page' : undefined}>{item.name}<ChevronRight size={16} aria-hidden/></Link></li>)}
    </ul>
  </nav>
}

export function Catalog({title, description, items = products, category, brandPage, scoped = false, query, saved = false}: {title: string; description?: string; items?: Product[]; category?: string; brandPage?: string; scoped?: boolean; query?: string; saved?: boolean}) {
  const { favorites } = useStore()
  const [filters, setFilters] = useState(defaults)
  const [page, setPage] = useState(1)
  const [open, setOpen] = useState(false)
  const change = <Key extends keyof typeof defaults>(key: Key, value: typeof defaults[Key]) => { setFilters(prev => ({...prev, [key]: value})); setPage(1) }
  const base = items.filter(p => (!saved || favorites.includes(p.id)) && (!query || `${p.name} ${p.brand} ${p.type} ${categories.find(c => c.id === p.category)?.name}`.toLocaleLowerCase('uk').includes(query.trim().toLocaleLowerCase('uk'))))
  const matching = base.map(product => {
    const available = product.variants.findIndex((_, index) => inStock(product, index))
    return { product, available, price: product.variants[Math.max(0, available)].price }
  }).filter(({ product, available, price }) => (!filters.brand || product.brand === filters.brand) && (!filters.type || product.type === filters.type) && price >= Number(filters.min) && (!filters.max || price <= Number(filters.max)) && (!filters.stock || available >= 0) && (!filters.sale || product.old))
  if (filters.sort === 'name') matching.sort((a, b) => a.product.name.localeCompare(b.product.name, 'uk'))
  if (filters.sort === 'asc') matching.sort((a, b) => a.price - b.price)
  if (filters.sort === 'desc') matching.sort((a, b) => b.price - a.price)
  const visible = matching.map(({ product }) => product)
  const size = scoped ? 4 : 8
  const pages = Math.max(1, Math.ceil(visible.length / size))
  const current = Math.min(page, pages)
  const reset = () => { setFilters(defaults); setPage(1) }
  return <main id="main" className="wrap inner-page catalog-page">
    <Trail current={title} parents={scoped ? [{ label: 'Каталог', href: '/catalog' }] : []}/>
    <div className="page-heading catalog-heading"><h1>{title}</h1>{description && <p>{description}</p>}</div>
    <div className="catalog-layout">
      <div className="catalog-sidebar">
        <CatalogDirectory category={category} isCatalog={!scoped && query === undefined && !saved}/>
        <button type="button" className="action outline mobile-filter" aria-controls="filters" aria-expanded={open} onClick={() => setOpen(!open)}><SlidersHorizontal size={18} aria-hidden/> {open ? 'Сховати фільтри' : 'Фільтри'}</button>
        <aside id="filters" className={`filters ${open ? 'filters-open' : ''}`} aria-label="Фільтри товарів">
      <div className="filter-head"><b><SlidersHorizontal size={18}/> Фільтри</b><button onClick={reset}>Скинути</button></div>
      <div className="filter-group"><b>Ціна, ₴</b><div className="price-range"><label>Від<input value={filters.min} type="number" inputMode="numeric" min="0" placeholder="0" onChange={e => change('min', e.target.value)}/></label><label>До<input value={filters.max} type="number" inputMode="numeric" min="0" placeholder="Будь-яка" onChange={e => change('max', e.target.value)}/></label></div>{filters.max && <small>До {money(Number(filters.max))}</small>}</div>
      {!brandPage && <div className="filter-group"><label htmlFor="brand">Бренд</label><select id="brand" value={filters.brand} onChange={e => change('brand', e.target.value)}><option value="">Усі бренди</option>{brands.filter(brand => base.some(p => p.brand === brand.name)).map(brand => <option key={brand.id}>{brand.name}</option>)}</select></div>}
      <div className="filter-group"><label htmlFor="type">Тип товару</label><select id="type" value={filters.type} onChange={e => change('type', e.target.value)}><option value="">Усі типи</option>{[...new Set(base.map(p=>p.type))].map(type => <option key={type}>{type}</option>)}</select></div>
      <div className="filter-group"><label className="check-line"><input type="checkbox" checked={filters.stock} onChange={e => change('stock', e.target.checked)}/> У наявності</label><label className="check-line"><input type="checkbox" checked={filters.sale} onChange={e => change('sale', e.target.checked)}/> Тільки зі знижкою</label></div>
        </aside>
      </div>
      <section aria-label="Результати" className="results">
      <div className="results-bar" id="catalog-results"><span aria-live="polite">Знайдено: {visible.length}</span><label>Сортування <select value={filters.sort} onChange={e => change('sort', e.target.value)}><option value="recommended">За рекомендацією</option><option value="asc">Від дешевих</option><option value="desc">Від дорогих</option><option value="name">За назвою</option></select></label></div>
      {visible.length ? <><div className="product-grid catalog-grid">{visible.slice((current - 1) * size, current * size).map(product => <ProductCard key={product.id} product={product}/>)}</div><Pagination label="Сторінки каталогу" page={current} pages={pages} change={value => { setPage(value); document.getElementById('catalog-results')?.scrollIntoView({block: 'start'}) }}/></> : <div className="empty"><Search size={28}/><h2>{saved ? 'Поки немає обраних товарів' : 'Нічого не знайдено'}</h2><p>{saved ? 'Натисніть на сердечко біля потрібного товару.' : 'Змініть фільтри або спробуйте інший пошук.'}</p>{saved || query ? <Link className="action outline" href="/catalog">До каталогу <ArrowRight size={17}/></Link> : <button className="action outline" onClick={reset}>Скинути фільтри</button>}</div>}
    </section></div>
  </main>
}
