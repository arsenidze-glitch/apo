'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createContext, useContext, useState, type ReactNode } from 'react'
import { ArrowUpRight, Baby, ChevronRight, Cross, Droplets, Grid2X2, Heart, HeartPulse, Leaf, MapPin, Pill, Search, ShoppingBag, Stethoscope } from 'lucide-react'
import { categories } from '@/lib/apo'

export const categoryIcons = [Pill, Leaf, Droplets, Baby, Stethoscope, HeartPulse]

type Line = { id: string; variant: number; quantity: number }
const Store = createContext<{ lines: Line[]; change: (id: string, variant: number, amount: number) => void; clear: () => void; favorites: string[]; toggle: (id: string) => void } | null>(null)
export function useStore() { const store = useContext(Store); if (!store) throw new Error('Missing storefront provider'); return store }

export function Logo() { return <Link href="/" className="logo" aria-label="APO — головна"><span className="logo-icon"><Cross size={23} strokeWidth={2.5} /></span><span>apo<span className="logo-dot">.</span></span><small>НАША<br/>АПТЕКА</small></Link> }

function Header() {
  const { lines, favorites } = useStore()
  const router = useRouter()
  const [query, setQuery] = useState('')
  const count = lines.reduce((total, line) => total + line.quantity, 0)
  return <header>
    <div className="utility"><div className="wrap utility-inner"><span><MapPin size={15}/> Доставка по Україні</span><div><a href="#delivery">Доставка й оплата</a><a href="#contacts">Контакти</a><span className="locale">UA</span></div></div></div>
    <div className="wrap masthead"><Logo/><form className="search" role="search" onSubmit={event => { event.preventDefault(); router.push(`/catalog${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`) }}><Search size={20}/><input aria-label="Пошук товарів" placeholder="Назва, бренд або категорія" value={query} onChange={event => setQuery(event.target.value)}/><button type="submit">Знайти</button></form><div className="head-actions"><Link className="icon-link" href="/catalog?saved=1" aria-label={`Обране: ${favorites.length}`}><Heart size={22}/>{favorites.length > 0 && <i>{favorites.length}</i>}</Link><Link className="bag" href="/checkout" aria-label={`Кошик: ${count}`}><ShoppingBag size={20}/><span>Кошик</span><i>{count}</i></Link></div></div>
    <nav className="navstrip" aria-label="Категорії товарів"><div className="wrap nav-inner"><Link className="catalog-link" href="/catalog"><Grid2X2 size={17}/> Увесь каталог</Link>{categories.map(c => <Link key={c.id} href={`/catalog?category=${c.id}`}>{c.short}</Link>)}</div></nav>
  </header>
}

export function Footer(){ return <footer id="contacts"><div className="wrap foot"><div><Logo/><p>Демонстраційна вітрина онлайн-аптеки.</p></div><div><b>Покупцям</b><Link href="/catalog">Каталог товарів</Link><Link href="/checkout">Кошик</Link></div><div id="delivery"><b>Доставка й оплата</b><span>Відділення та адресна доставка</span><span>У прототипі замовлення не надсилаються.</span></div><a className="footer-link" href="https://apo.com.ua" target="_blank" rel="noreferrer">Поточний сайт <ArrowUpRight size={16}/></a></div></footer> }

export function Trail({current, parent}: {current: string; parent?: string}) { return <nav className="trail" aria-label="Ви тут"><Link href="/">Головна</Link><ChevronRight size={14}/>{parent && <><Link href="/catalog">{parent}</Link><ChevronRight size={14}/></>}<span aria-current="page">{current}</span></nav> }

export function ApoShell({children}: {children: ReactNode}) {
  const [lines, setLines] = useState<Line[]>([])
  const [favorites, setFavorites] = useState<string[]>([])
  const change = (id: string, variant: number, amount: number) => setLines(previous => {
    const existing = previous.find(line => line.id === id && line.variant === variant)
    if (!existing) return amount > 0 ? [...previous, {id, variant, quantity: amount}] : previous
    return previous.map(line => line === existing ? {...line, quantity: Math.min(99, line.quantity + amount)} : line).filter(line => line.quantity > 0)
  })
  return <Store.Provider value={{lines, change, clear: () => setLines([]), favorites, toggle: id => setFavorites(items => items.includes(id) ? items.filter(item => item !== id) : [...items, id])}}><a className="skip" href="#main">До основного вмісту</a><Header/>{children}<Footer/></Store.Provider>
}
