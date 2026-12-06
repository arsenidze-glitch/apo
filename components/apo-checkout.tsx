'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ArrowRight, LockKeyhole, ShoppingBag, Trash2 } from 'lucide-react'
import { money, products, productPath } from '@/lib/apo'
import { Trail, useStore } from './apo-shell'
import { ProductArt } from './apo-product'
import { Stepper } from './apo-controls'

const methods = {branch: { title: 'У відділення Нової пошти', fee: 70 }, courier: { title: 'Кур’єр Нової пошти', fee: 110 }}

function CheckoutHeading({ number, title }: { number: number; title: string }) {
  return <h2 className="checkout-step"><span aria-hidden="true">{number}</span>{title}</h2>
}

export function Checkout() {
  const { lines, change, clear } = useStore()
  const router = useRouter()
  const [delivery, setDelivery] = useState<keyof typeof methods>('branch')
  const items = lines.flatMap(line => { const product = products.find(p => p.id === line.id); const option = product?.variants[line.variant]; return product && option ? [{...line, product, option}] : [] })
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.option.price, 0)
  const fee = methods[delivery].fee
  return <main id="main" className="wrap inner-page checkout-page">
    <Trail current="Кошик і оформлення"/>
    <header className="page-heading checkout-heading"><h1>Кошик і оформлення</h1><p>Перевірте товари та заповніть дані для доставки.</p></header>
    {!items.length ? <section className="empty checkout-empty" aria-live="polite"><ShoppingBag size={34}/><h2>Ваш кошик порожній</h2><p>Додайте потрібні товари з каталогу, щоб їх оформити.</p><Link className="action primary" href="/catalog">Перейти до каталогу <ArrowRight size={18}/></Link></section> : <form className="checkout-grid" onSubmit={event => { event.preventDefault(); clear(); router.push('/checkout-success') }}>
      <div className="checkout-main"><section className="panel"><CheckoutHeading number={1} title="Ваші товари"/>{items.map(item => <article className="order-line" key={`${item.id}-${item.variant}`}>
        <div className="order-art"><ProductArt product={item.product} decorative/></div><div className="order-name"><Link href={productPath(item.id)}>{item.product.name}</Link><span>{item.option.label} · {money(item.option.price)} / шт.</span></div>
        <Stepper quantity={item.quantity} label={`Кількість: ${item.product.name}, ${item.option.label}`} change={amount => change(item.id, item.variant, amount)}/><strong>{money(item.option.price * item.quantity)}</strong><button type="button" className="plain-icon" aria-label={`Видалити: ${item.product.name}, ${item.option.label}`} onClick={() => change(item.id, item.variant, -item.quantity)}><Trash2 size={18}/></button>
      </article>)}</section>
      <section className="panel"><CheckoutHeading number={2} title="Контактні дані"/><div className="form-fields"><label>Ім’я<input required maxLength={60} autoComplete="given-name"/></label><label>Прізвище<input required maxLength={60} autoComplete="family-name"/></label><label>Номер телефону<input required type="tel" minLength={7} maxLength={24} autoComplete="tel" placeholder="+380"/></label><label>Електронна пошта<input required type="email" maxLength={100} autoComplete="email" placeholder="name@example.com"/></label></div></section>
      <section className="panel"><CheckoutHeading number={3} title="Доставка Новою поштою"/><fieldset className="variants"><legend>Спосіб доставки</legend>{(Object.keys(methods) as (keyof typeof methods)[]).map(method => <label className="variant" key={method}><input type="radio" name="delivery" value={method} checked={delivery === method} onChange={() => setDelivery(method)}/><span>{methods[method].title}</span></label>)}</fieldset><div className="form-fields"><label>Місто<input required autoComplete="address-level2" maxLength={80}/></label>{delivery === 'branch' ? <label>Номер або адреса відділення<input key="branch" required maxLength={120} placeholder="Наприклад, відділення № 12"/></label> : <label>Вулиця, будинок, квартира<input key="courier" required autoComplete="street-address" maxLength={120}/></label>}</div></section>
      <section className="panel"><CheckoutHeading number={4} title="Оплата й коментар"/><fieldset className="variants"><legend>Спосіб оплати</legend><label className="variant"><input type="radio" name="payment" value="cash" defaultChecked/><span>Післяплата</span></label><label className="variant"><input type="radio" name="payment" value="card"/><span>Картка онлайн (демо)</span></label></fieldset><div className="form-fields"><label className="form-wide">Коментар до замовлення<textarea rows={3} maxLength={500} placeholder="Необов’язково"/></label></div></section></div>
      <aside className="panel summary checkout-summary" aria-labelledby="checkout-summary-title"><h2 id="checkout-summary-title">Підсумок замовлення</h2><div className="totals" aria-live="polite"><div><span>Товари</span><b>{money(subtotal)}</b></div><div><span>Доставка</span><b>{money(fee)}</b></div><div className="grand"><span>До сплати</span><strong>{money(subtotal + fee)}</strong></div></div><button type="submit" className="action primary">Оформити замовлення <ArrowRight size={17}/></button><p className="summary-note"><LockKeyhole size={16}/> Демонстрація: дані не надсилаються, оплата не проводиться.</p></aside>
    </form>}
  </main>
}
