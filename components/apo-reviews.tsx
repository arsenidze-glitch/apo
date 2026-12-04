'use client'

import { useState, type FormEvent } from 'react'
import { Star } from 'lucide-react'
import { Pagination } from './apo-controls'

type Review = { id: number; author: string; date: string; rating: number; text: string }
const samples = [
  ['Олена', '2026-10-18', 5, 'Зручно порівняти фасування. На картці одразу видно, яку упаковку обрано та скільки вона коштує.'],
  ['Марія', '2026-10-05', 5, 'Замовляла для домашньої аптечки. Окремі описи варіантів допомогли не переплутати їх.'],
  ['Іван', '2026-09-22', 4, 'Деталі упаковки добре видно на збільшеному фото. Хотілося б ще побачити зворотний бік.'],
  ['Наталія', '2026-09-08', 5, 'Перевірила дві комплектації перед тим, як обрати. Зручно, що ціна змінюється відразу.'],
  ['Юлія', '2026-08-29', 4, 'Сподобався компактний формат. Окремий блок характеристик легко знайти з телефона.'],
  ['Андрій', '2026-08-15', 5, 'Додав два варіанти — вони залишилися окремими позиціями в кошику.'],
] as const
const examples: Review[] = samples.map(([author, date, rating, text], id) => ({id, author, date, rating, text}))
const dateFormat = new Intl.DateTimeFormat('uk-UA', {dateStyle: 'long', timeZone: 'UTC'})
export const averageRating = (reviews: Review[]) => reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
export const formatRating = (rating: number) => new Intl.NumberFormat('uk-UA', {minimumFractionDigits: 1, maximumFractionDigits: 1}).format(rating)
export function useDemoReviews(offset: number) { return useState(() => [...examples.slice(offset % 3), ...examples.slice(0, offset % 3)]) }

export function Stars({rating}: {rating: number}) {
  return <span className="stars" aria-label={`${formatRating(rating)} з 5`} role="img">{[1,2,3,4,5].map(star => <Star key={star} size={16} className={star <= Math.round(rating) ? 'star-filled' : ''} aria-hidden/>)}</span>
}

export function ProductReviews({reviews, add}: {reviews: Review[]; add: (review: Review) => void}) {
  const [page, setPage] = useState(1)
  const [rating, setRating] = useState(0)
  const [message, setMessage] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const author = String(data.get('author') ?? '').trim(), text = String(data.get('text') ?? '').trim()
    if (author.length < 2 || text.length < 8 || rating < 1) { setMessage('Вкажіть ім’я, оцінку й відгук (щонайменше 8 символів).'); return }
    add({ id: Date.now(), author, date: new Date().toISOString().slice(0,10), rating, text })
    event.currentTarget.reset()
    setRating(0); setPage(1); setMessage('Демо-відгук додано. Його нікуди не надіслано.')
  }
  return <section id="reviews" className="panel reviews-panel" aria-labelledby="reviews-title">
    <div className="review-heading"><div><h2 id="reviews-title">Відгуки покупців</h2><p className="muted">Демонстраційні відгуки</p></div><div className="review-score"><strong>{formatRating(averageRating(reviews))}</strong><div><Stars rating={averageRating(reviews)}/><span>{reviews.length} відгуків</span></div></div></div>
    <div className="review-layout"><div><div className="review-list">{reviews.slice((page - 1) * 3, page * 3).map(review => <article key={review.id} className="review-card"><div><h3>{review.author}</h3><time dateTime={review.date}>{dateFormat.format(new Date(review.date))}</time></div><Stars rating={review.rating}/><p>{review.text}</p></article>)}</div><Pagination label="Сторінки відгуків" page={page} pages={Math.ceil(reviews.length / 3)} change={setPage}/></div>
    <form className="review-form" onSubmit={submit}><h3>Залишити відгук</h3><label>Ваше ім’я<input name="author" required minLength={2} maxLength={50} autoComplete="given-name"/></label><fieldset className="rate-pick"><legend>Ваша оцінка</legend>{[1,2,3,4,5].map(value => <label key={value}><input type="radio" name="rating" value={value} aria-label={`${value} з 5`} required checked={rating === value} onChange={() => setRating(value)}/><Star className={value <= rating ? 'star-filled' : ''} size={25} aria-hidden/></label>)}</fieldset><label>Ваш відгук<textarea name="text" minLength={8} maxLength={1200} rows={4} required/></label><button className="action primary" type="submit">Додати демо-відгук</button><p className="muted" role="status">{message}</p></form></div>
  </section>
}
