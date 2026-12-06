import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Truck } from 'lucide-react'
import { ProductCard } from '@/components/apo-product'
import { brands, brandPath, categories, categoryPath, collections, collectionProducts, productPath } from '@/lib/apo'
import { about } from '@/lib/apo-content'
import { JsonLd, itemList, pageMeta, pageNode } from '@/lib/apo-seo'

const description = 'Демонстраційна онлайн-аптека APO.: ліки, вітаміни та засоби догляду. Онлайн-замовлення й доставка Новою поштою по Україні.'
export const metadata = pageMeta('APO. — Наша аптека', description, '/', { home: true })

const [featured, ...moreShelves] = collections.map(group => ({ ...group, products: collectionProducts(group.id).slice(0, 4) }))

function Shelf({ group }: { group: typeof featured }) {
  return <section className="home-shelf" aria-labelledby={group.id}>
    <div className="section-head">
      <h2 id={group.id}>{group.name}</h2>
      <Link className="section-link" href={`/collection/${group.id}`}>Дивитися всі <ArrowRight size={17} aria-hidden/></Link>
    </div>
    <div className="product-grid">{group.products.map(product => <ProductCard key={product.id} product={product}/>)}</div>
  </section>
}

function Directory() {
  return <nav className="home-directory" aria-labelledby="directory-heading">
    <h2 id="directory-heading">Каталог аптеки</h2>
    <ul>{categories.map(category => <li key={category.id}>
      <Link href={categoryPath(category.id)}>{category.name}<ArrowUpRight size={16} aria-hidden/></Link>
    </li>)}</ul>
    <Link className="directory-all" href="/catalog">Увесь каталог <ArrowRight size={18} aria-hidden/></Link>
  </nav>
}

export default function Page() {
  return <main id="main" className="wrap home">
    <div className="home-counter">
      <section className="home-intro" aria-labelledby="home-heading">
        <div>
          <span className="eyebrow">ОНЛАЙН-АПТЕКА APO.</span>
          <h1 id="home-heading">Ваша аптека онлайн</h1>
          <p>Ліки, вітаміни й догляд. Усе для домашньої аптечки.</p>
        </div>
        <Link className="home-delivery" href="/info/delivery">
          <Truck size={21} aria-hidden/>
          <span><strong>Нова пошта по Україні</strong><span>У відділення або до дверей</span></span>
          <ArrowUpRight size={16} aria-hidden/>
        </Link>
      </section>
      <Directory/>
      <Shelf group={featured}/>
    </div>
    <div className="home-more">{moreShelves.map(group => <Shelf key={group.id} group={group}/>)}</div>
    <div className="home-notes">
      <section aria-labelledby="brand-heading">
        <h2 id="brand-heading">Популярні бренди</h2>
        <ul className="home-brands">{brands.map(brand => <li key={brand.id}><Link href={brandPath(brand.id)}>{brand.name}<ArrowUpRight size={17} aria-hidden/></Link></li>)}</ul>
      </section>
      <section className="home-about" aria-labelledby="about-heading">
        <h2 id="about-heading">Про магазин</h2>
        {about.map(text => <p key={text}>{text}</p>)}
        <Link className="section-link" href="/info/about">Більше про APO. <ArrowRight size={17} aria-hidden/></Link>
      </section>
    </div>
    <JsonLd nodes={[pageNode('APO. — Наша аптека', description, '/'), ...[featured, ...moreShelves].map(group => itemList(group.products.map(product => ({ name: product.name, href: productPath(product.id) })), group.name))]}/>
  </main>
}
