'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Check, Heart, Plus } from 'lucide-react'
import { imagePath, inStock, money, productPath, type Product } from '@/lib/apo'
import { useStore } from './apo-shell'

export function ProductArt({product, view = 0, decorative = false, priority = false}: {product: Product; view?: number; decorative?: boolean; priority?: boolean}) {
  return <div className={`product-art view-${view}`}><Image src={imagePath(product.art)} alt={decorative ? '' : `${product.name}${view ? ' — деталь упаковки' : ''} (ілюстрація)`} width={440} height={440} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined}/></div>
}
export function ProductCard({product}: {product: Product}) {
  const { add, favorites, toggle, lines } = useStore()
  const variant = product.variants.findIndex((_, index) => inStock(product, index))
  const shown = Math.max(0, variant)
  const added = lines.some(line => line.id === product.id && line.variant === variant)
  return <article className="product-card" data-buy-scope>
    <div className="product-media"><Link href={productPath(product.id)} tabIndex={-1} aria-hidden="true"><ProductArt product={product}/></Link>{product.badge && <span className="badge">{product.badge}</span>}<button type="button" className="favorite" aria-label={`Обране: ${product.name}`} aria-pressed={favorites.includes(product.id)} onClick={() => toggle(product.id)}><Heart size={19}/></button></div>
    <div className="product-copy"><span className="muted">{product.brand} · {product.type}</span><Link href={productPath(product.id)} className="product-title">{product.name}</Link><div className="product-bottom"><span><strong>{money(product.variants[shown].price)}</strong>{shown === 0 && product.old && <del>{money(product.old)}</del>}</span><button type="button" className="add" disabled={variant < 0} aria-label={`Додати в кошик: ${product.name}`} onClick={event => add(product, variant, 1, event.currentTarget)}>{added ? <Check size={19}/> : <Plus size={21}/>}</button></div></div>
  </article>
}
