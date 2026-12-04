'use client'

import Link from 'next/link'
import { Heart, Phone, Send, ShoppingBag, Truck } from 'lucide-react'
import { useState } from 'react'
import { brands, brandPath, categories, categoryPath, inStock, money, type Product } from '@/lib/apo'
import { support } from '@/lib/apo-content'
import { Trail, useStore } from './apo-shell'
import { Stepper } from './apo-controls'
import { ProductGallery } from './apo-gallery'
import { averageRating, formatRating, ProductReviews, Stars, useDemoReviews } from './apo-reviews'

function ProductSupport() {
  return <div className="product-support"><b>Є запитання? Напишіть нам у:</b><div><a className="action telegram" href={support.telegram ?? '/info/contacts'}><Send size={16}/> Telegram</a><a className="action viber" href={support.viber ?? '/info/contacts'}><Phone size={16}/> Viber</a></div><p>Або зателефонуйте: {support.phone ? <a href={support.phone.href}>{support.phone.label}</a> : <Link className="support-phone" href="/info/contacts" aria-label="Демонстраційний телефон, докладніше в контактах">(XXX) XXX-XX-XX</Link>}</p></div>
}

function ProductDescription({product, option}: {product: Product; option: string}) {
  const specs = [['Бренд', product.brand], ['Форма', product.type], ['Обраний варіант', option], ['Доступні варіанти', product.variants.map(item => item.label).join(' / ')], ['Артикул', `APO-${product.id.toUpperCase()}`]]
  return <section id="description" className="panel description-panel"><h2>Опис товару</h2><aside className="specs" id="specifications"><h3>Характеристики</h3><dl>{specs.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></aside><div className="description-copy"><p>{product.description} Ця картка показує, як виглядатиме позиція бренду {product.brand} у каталозі APO.</p><h3>Формат та упаковка</h3><p>Позиція представлена у форматі «{product.type.toLocaleLowerCase('uk')}». Порівняйте доступні варіанти перед додаванням у кошик: вони відрізняються розміром, об’ємом або складом набору залежно від товару.</p><h3>На що звернути увагу</h3><ul><li>Перевірте назву обраного варіанта та актуальну для нього демонстраційну ціну.</li><li>Розгляньте ілюстрацію зблизька — вона показує формат упаковки, а не точний вигляд серійного товару.</li><li>Різні варіанти можна додати окремими позиціями та порівняти в кошику.</li></ul><h3>Інформація перед покупкою</h3><p>Це демонстраційний товар. Ілюстрація, ціни й наявність наведені для перевірки інтерфейсу. Склад, спосіб застосування та умови зберігання потрібно перевіряти за офіційною інструкцією виробника.</p></div></section>
}

export function ProductDetail({product}: {product: Product}) {
  const [variant, setVariant] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [reviews, setReviews] = useDemoReviews(product.art)
  const { lines, add, favorites, toggle } = useStore()
  const category = categories.find(c => c.id === product.category)
  const brand = brands.find(item => item.name === product.brand)
  const option = product.variants[variant]
  const available = inStock(product, variant)
  const inCart = lines.find(line => line.id === product.id && line.variant === variant)?.quantity ?? 0
  return <main id="main" className="wrap inner-page">
    <Trail current={product.name} parents={[{label: 'Каталог', href: '/catalog'}, ...(category ? [{label: category.name, href: categoryPath(category.id)}] : [])]}/>
    <div className="detail-grid" data-buy-scope><ProductGallery product={product}/><section className="detail-copy">
      <div className="eyebrow">{brand ? <Link href={brandPath(brand.id)}>{brand.name}</Link> : product.brand} / {product.type}</div><h1>{product.name}</h1>
      <a className="rating" href="#reviews"><Stars rating={averageRating(reviews)}/><strong aria-hidden>{formatRating(averageRating(reviews))}</strong><span>{reviews.length} відгуків</span></a>
      <p>{product.description}</p>
      <fieldset className="variants"><legend>Оберіть варіант</legend>{product.variants.map((item, index) => <label key={item.label} className="variant"><input type="radio" name="variant" checked={index === variant} onChange={() => { setVariant(index); setQuantity(1) }}/><span>{item.label}</span></label>)}</fieldset>
      <div aria-live="polite"><div className="detail-price"><strong>{money(option.price)}</strong>{variant === 0 && product.old && <del>{money(product.old)}</del>}</div><span className="stock" data-available={available}>{available ? 'Є в наявності' : 'Немає в наявності'}</span></div>
      <div className="detail-actions"><Stepper quantity={quantity} change={amount => setQuantity(current => current + amount)} label="Кількість товару"/><button className="action primary" disabled={!available || inCart >= 99} onClick={event => add(product, variant, quantity, event.currentTarget)}><ShoppingBag size={19}/> Додати в кошик</button><button className="favorite detail-favorite" aria-label="Додати до обраного" aria-pressed={favorites.includes(product.id)} onClick={() => toggle(product.id)}><Heart size={22}/></button></div>
      <ProductSupport/>
      {inCart > 0 && <Link className="section-link" href="/checkout">У кошику: {inCart} шт.</Link>}
      <div className="detail-notes"><Link href="/info/delivery"><Truck size={19}/> Нова пошта по Україні</Link><span>Демонстраційна картка</span></div>
    </section></div>
    <nav className="detail-jumps chips" aria-label="Розділи товару"><a href="#description">Опис</a><a href="#specifications">Характеристики</a><a href="#reviews">Відгуки ({reviews.length})</a></nav>
    <ProductDescription product={product} option={option.label}/>
    <ProductReviews reviews={reviews} add={review => setReviews(current => [review, ...current])}/>
  </main>
}
