import Link from 'next/link'
import { ArrowRight, ArrowUpRight, ClipboardList, ShieldCheck, Truck } from 'lucide-react'
import { CategoryCards, ProductCard } from '@/components/apo-product'
import { products } from '@/lib/apo'

const benefits = [
  {icon: Truck, title: 'Доставка по Україні', text: 'У відділення або до дверей'},
  {icon: ShieldCheck, title: 'Аптечний асортимент', text: 'Для дому, догляду та здоров’я'},
  {icon: ClipboardList, title: 'Просте замовлення', text: 'Кошик і оформлення на одній сторінці'},
]

export default function Page() {
  return <main id="main" className="wrap home">
    <section className="hero" aria-labelledby="hero-heading"><div className="hero-content"><div className="hero-tag"><span/> ОНЛАЙН-АПТЕКА</div><h1 id="hero-heading">Турбота.<br/>Завжди <em>поруч.</em></h1><p>Ліки, вітаміни й засоби догляду — від домашньої аптечки до щоденних звичок.</p><Link className="action mint" href="/catalog">До каталогу <ArrowUpRight size={19}/></Link></div></section>
    <section className="benefits" aria-label="Можливості магазину">{benefits.map(({icon: Icon, title, text}) => <div key={title}><span className="benefit-icon"><Icon size={22}/></span><span><b>{title}</b><small>{text}</small></span></div>)}</section>
    <section className="home-section" aria-labelledby="categories"><div className="section-head"><div><span className="eyebrow">ЗНАЙДІТЬ ПОТРІБНЕ</span><h2 id="categories">Категорії</h2></div><Link className="section-link" href="/catalog">Усі категорії <ArrowRight size={18}/></Link></div><CategoryCards/></section>
    <section className="home-section" aria-labelledby="popular"><div className="section-head"><div><span className="eyebrow">ДЛЯ ЩОДЕННОЇ ТУРБОТИ</span><h2 id="popular">Популярні товари</h2></div><Link className="section-link" href="/catalog">Дивитися каталог <ArrowRight size={18}/></Link></div><div className="product-grid">{products.slice(0,4).map(product => <ProductCard key={product.id} product={product}/>)}</div></section>
  </main>
}
