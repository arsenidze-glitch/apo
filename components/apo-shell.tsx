'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createContext, useContext, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { ArrowUpRight, Baby, Check, ChevronRight, Cross, Droplets, Grid2X2, Heart, HeartPulse, Leaf, MapPin, Pill, Search, ShoppingBag, Stethoscope, UserRound } from 'lucide-react'
import { categories, categoryPath, imagePath, inStock, type Product } from '@/lib/apo'
import { footerLinks } from '@/lib/apo-content'

export const categoryIcons = [Pill, Leaf, Droplets, Baby, Stethoscope, HeartPulse]
type Line = { id: string; variant: number; quantity: number }
const Store = createContext<{ lines: Line[]; change: (id: string, variant: number, amount: number) => void; add: (product: Product, variant: number, amount: number, trigger: HTMLElement) => void; clear: () => void; favorites: string[]; toggle: (id: string) => void; ready: boolean } | null>(null)
export function useStore() { const store = useContext(Store); if (!store) throw new Error('Missing storefront provider'); return store }

export function Logo() { return <Link href="/" className="logo" aria-label="APO — головна"><span className="logo-icon"><Cross size={23} strokeWidth={2.5}/></span><span>apo<span className="logo-dot">.</span></span><small>НАША<br/>АПТЕКА</small></Link> }

function Header() {
  const { lines, favorites } = useStore()
  const router = useRouter()
  const [query, setQuery] = useState('')
  const count = lines.reduce((total, line) => total + line.quantity, 0)
  return <header>
    <div className="utility"><div className="wrap utility-inner"><span><MapPin size={15}/> Нова пошта по Україні</span><div><Link href="/info/delivery">Доставка й оплата</Link><Link href="/info/contacts">Контакти</Link><span className="locale">UA</span></div></div></div>
    <div className="wrap masthead"><Logo/>
      <form className="search" role="search" action="/search" onSubmit={event => { event.preventDefault(); router.push(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : '/catalog') }}><Search size={20}/><input name="q" type="search" aria-label="Пошук товарів" placeholder="Назва, бренд або категорія" maxLength={100} value={query} onChange={event => setQuery(event.target.value)}/><button type="submit">Знайти</button></form>
      <div className="head-actions"><Link className="icon-link" href="/account" aria-label="Особистий кабінет"><UserRound size={21}/></Link><Link className="icon-link" href="/saved" aria-label={`Обране: ${favorites.length}`}><Heart size={21}/>{favorites.length > 0 && <i>{favorites.length}</i>}</Link><Link className="bag" id="cart-target" href="/checkout" aria-label={`Кошик: ${count}`}><ShoppingBag size={20}/><span>Кошик</span><i>{count}</i></Link></div>
    </div>
    <nav className="navstrip" aria-label="Категорії товарів"><div className="wrap nav-inner"><Link className="catalog-link" href="/catalog"><Grid2X2 size={17}/> Увесь каталог</Link>{categories.map(c => <Link key={c.id} href={categoryPath(c.id)}>{c.short}</Link>)}</div></nav>
  </header>
}

export function Footer() {
  return <footer><div className="wrap foot"><div><Logo/><p>Демонстраційна вітрина онлайн-аптеки.</p></div><div><b>Покупцям</b><Link href="/catalog">Каталог товарів</Link><Link href="/checkout">Кошик</Link><Link href="/account">Особистий кабінет</Link></div><div><b>Інформація</b>{footerLinks.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</div><a className="footer-link" href="https://apo.com.ua" target="_blank" rel="noreferrer">Поточний сайт <ArrowUpRight size={16}/></a></div></footer>
}

export type Crumb = { label: string; href: string }
export function Trail({current, parents = []}: {current: string; parents?: Crumb[]}) {
  return <nav className="trail" aria-label="Хлібні крихти"><Link href="/">Головна</Link>{parents.map(({href, label}) => <span className="trail-segment" key={href}><ChevronRight size={14} aria-hidden/><Link href={href}>{label}</Link></span>)}<ChevronRight size={14} aria-hidden/><span aria-current="page">{current}</span></nav>
}

function animateCart(product: Product, trigger: HTMLElement) {
  const target = document.getElementById('cart-target')?.getBoundingClientRect()
  if (!target || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return Promise.resolve()
  const source = trigger.closest('[data-buy-scope]')?.querySelector('img')?.getBoundingClientRect()
  const fallback = trigger.getBoundingClientRect()
  const start = source && source.bottom > 0 && source.top < window.innerHeight ? source : fallback
  const size = Math.min(start.width, 110)
  const x = Math.max(0, Math.min(window.innerWidth - size, start.left + (start.width - size) / 2))
  const y = Math.max(0, Math.min(window.innerHeight - size, start.top + (start.height - size) / 2))
  const dx = target.left + target.width / 2 - x - size / 2
  const dy = Math.max(12, target.top + target.height / 2) - y - size / 2
  const thumbnail = new Image()
  thumbnail.src = imagePath(product.art)
  thumbnail.alt = ''
  thumbnail.className = 'cart-flight'
  Object.assign(thumbnail.style, {left: `${x}px`, top: `${y}px`, width: `${size}px`, height: `${size}px`})
  document.body.append(thumbnail)
  return thumbnail.animate([{transform: 'translate(0, 0) scale(1)', opacity: 1}, {transform: `translate(${dx}px, ${dy}px) scale(.2)`, opacity: .25}], {duration: 490, easing: 'cubic-bezier(.23,.74,.38,1)'}).finished.catch(() => {}).finally(() => thumbnail.remove())
}

const subscribeReady = () => () => {}

export function ApoShell({children}: {children: ReactNode}) {
  const [lines, setLines] = useState<Line[]>([])
  const [favorites, setFavorites] = useState<string[]>([])
  const [recent, setRecent] = useState('')
  const confirm = useRef<HTMLDialogElement>(null)
  const busy = useRef(false)
  const ready = useSyncExternalStore(subscribeReady, () => true, () => false)
  const change = (id: string, variant: number, amount: number) => setLines(previous => {
    const existing = previous.find(line => line.id === id && line.variant === variant)
    if (!existing) return amount > 0 ? [...previous, {id, variant, quantity: Math.min(99, amount)}] : previous
    return previous.map(line => line === existing ? {...line, quantity: Math.min(99, line.quantity + amount)} : line).filter(line => line.quantity > 0)
  })
  async function add(product: Product, variant: number, amount: number, trigger: HTMLElement) {
    if (busy.current || !inStock(product, variant) || (lines.find(line => line.id === product.id && line.variant === variant)?.quantity ?? 0) >= 99) return
    busy.current = true
    change(product.id, variant, amount)
    setRecent(`${product.name} · ${product.variants[variant].label}`)
    try { await animateCart(product, trigger); if (!confirm.current?.open) confirm.current?.showModal() } finally { busy.current = false }
  }
  return <Store.Provider value={{lines, change, add, clear: () => setLines([]), favorites, toggle: id => setFavorites(items => items.includes(id) ? items.filter(item => item !== id) : [...items, id]), ready}}><div data-store-ready={ready}><a className="skip" href="#main">До основного вмісту</a><Header/>{children}<Footer/></div>
    <dialog className="apo-dialog" ref={confirm} aria-labelledby="added-title"><div className="dialog-body"><span className="benefit-icon"><Check size={24}/></span><h2 id="added-title">Товар додано до кошика</h2><p>{recent}</p><div className="dialog-actions"><Link className="action primary" href="/checkout" onClick={() => confirm.current?.close()}>Оформити замовлення</Link><button className="action outline" onClick={() => confirm.current?.close()}>Продовжити покупки</button></div></div></dialog>
  </Store.Provider>
}
