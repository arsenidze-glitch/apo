import Link from 'next/link'
import { ArrowRight, ArrowUpRight, ClipboardList, ShieldCheck, Truck } from 'lucide-react'
import { CategoryCards, ProductCard } from '@/components/apo-product'
import { brands, brandPath, collections, collectionProducts, productPath } from '@/lib/apo'
import { about } from '@/lib/apo-content'
import { JsonLd, itemList, pageMeta, pageNode } from '@/lib/apo-seo'

const description = 'Демонстраційна онлайн-аптека APO.: ліки, вітаміни та засоби догляду. Онлайн-замовлення й доставка Новою поштою по Україні.'
export const metadata = pageMeta('APO. — Наша аптека', description, '/', { home: true })

const benefits = [
  {icon: Truck, title: 'Доставка по Україні', text: 'У відділення або до дверей'},
  {icon: ShieldCheck, title: 'Аптечний асортимент', text: 'Для дому, догляду та здоров’я'},
  {icon: ClipboardList, title: 'Просте замовлення', text: 'Кошик і оформлення на одній сторінці'},
]

export default function Page() {
  return <main id="main" className="wrap home">
    <section className="hero" aria-labelledby="hero-heading"><div className="hero-content"><div className="hero-tag"><span/> ОНЛАЙН-АПТЕКА</div><h1 id="hero-heading">Турбота.<br/>Завжди <em>поруч.</em></h1><p>Замовляйте онлайн — відправляємо товари Новою поштою по всій Україні.</p><Link className="action mint" href="/catalog">До каталогу <ArrowUpRight size={19}/></Link></div></section>
    <section className="benefits" aria-label="Можливості магазину">{benefits.map(({icon: Icon, title, text}) => <div key={title}><span className="benefit-icon"><Icon size={22}/></span><span><b>{title}</b><small>{text}</small></span></div>)}</section>
    <section className="home-section" aria-labelledby="categories"><div className="section-head"><div><span className="eyebrow">ЗНАЙДІТЬ ПОТРІБНЕ</span><h2 id="categories">Категорії</h2></div><Link className="section-link" href="/catalog">Усі категорії <ArrowRight size={18}/></Link></div><CategoryCards/></section>
    {collections.map(group => <section key={group.id} className="home-section" aria-labelledby={group.id}><div className="section-head"><div><span className="eyebrow">ДОБІРКИ APO.</span><h2 id={group.id}>{group.name}</h2></div><Link className="section-link" href={`/collection/${group.id}`}>Дивитися всі <ArrowRight size={18}/></Link></div><div className="product-grid">{collectionProducts(group.id).slice(0,4).map(product => <ProductCard key={product.id} product={product}/>)}</div></section>)}
    <section className="home-section" aria-labelledby="brand-heading"><div className="section-head"><div><span className="eyebrow">ЗНАЙОМІ НАЗВИ</span><h2 id="brand-heading">Популярні бренди</h2></div></div><div className="brand-links">{brands.map(brand => <Link key={brand.id} href={brandPath(brand.id)}>{brand.name}<ArrowUpRight size={18}/></Link>)}</div></section>
    <section className="home-section panel about-block" aria-labelledby="about-heading"><h2 id="about-heading">Про магазин</h2>{about.map(text => <p key={text}>{text}</p>)}<Link className="section-link" href="/info/about">Більше про APO. <ArrowRight size={18}/></Link></section>
    <JsonLd nodes={[pageNode('APO. — Наша аптека', description, '/'), ...collections.map(group => itemList(collectionProducts(group.id).slice(0,4).map(p => ({ name: p.name, href: productPath(p.id) })), group.name))]}/>
  </main>
}
