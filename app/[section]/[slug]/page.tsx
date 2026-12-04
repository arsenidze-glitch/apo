import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Catalog } from '@/components/apo-catalog'
import { Trail } from '@/components/apo-shell'
import { brands, categories, collections, collectionProducts, products, productPath } from '@/lib/apo'
import { infoPages } from '@/lib/apo-content'
import { breadcrumbs, itemList, JsonLd, pageMeta, pageNode } from '@/lib/apo-seo'

type Params = { section: string; slug: string }
type Props = { params: Promise<Params> }
const sections = { category: categories, brand: brands, collection: collections, info: infoPages }
export function generateStaticParams() { return Object.entries(sections).flatMap(([section, rows]) => rows.map(({id}) => ({section, slug: id}))) }
export const dynamicParams = false

function getPage({section, slug}: Params) {
  if (!Object.hasOwn(sections, section)) notFound()
  const key = section as keyof typeof sections
  const entry = sections[key].find(item => item.id === slug)
  if (!entry) notFound()
  const description = 'description' in entry ? entry.description : 'paragraphs' in entry ? entry.paragraphs[0] : `${entry.name} у демонстраційній вітрині APO. Порівняйте варіанти, фасування та ціни.`
  return { key, entry, description, path: `/${section}/${slug}` }
}

export async function generateMetadata({params}: Props) { const {entry, description, path} = getPage(await params); return pageMeta(entry.name, description, path) }
export default async function SectionPage({params}: Props) {
  const {key, entry, description, path} = getPage(await params)
  const crumb = {name: entry.name, href: path}
  if ('paragraphs' in entry) return <main id="main" className="wrap inner-page"><Trail current={entry.name}/><div className="page-heading"><span className="eyebrow">ПРО APO.</span><h1>{entry.name}</h1></div><section className="panel text-panel">{entry.paragraphs.map(text => <p key={text}>{text}</p>)}{entry.id === 'contacts' && <a className="section-link" href="https://apo.com.ua" target="_blank" rel="noreferrer">Перейти на офіційний сайт</a>}<Link className="section-link" href="/catalog">Перейти до каталогу</Link></section><JsonLd nodes={[pageNode(entry.name, description, path), breadcrumbs([crumb])]}/></main>
  const items = key === 'category' ? products.filter(p => p.category === entry.id) : key === 'brand' ? products.filter(p => p.brand === entry.name) : collectionProducts(entry.id)
  return <><Catalog title={entry.name} description={description} items={items} scoped category={key === 'category' ? entry.id : undefined} brandPage={key === 'brand' ? entry.id : undefined}/><JsonLd nodes={[pageNode(entry.name, description, path, 'CollectionPage'), breadcrumbs([{name: 'Каталог', href: '/catalog'}, crumb]), itemList(items.slice(0,4).map(p => ({name: p.name, href: productPath(p.id)})), entry.name)]}/></>
}
