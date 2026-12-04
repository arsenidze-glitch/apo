import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { Account } from '@/components/apo-account'
import { Catalog } from '@/components/apo-catalog'
import { SearchResults } from '@/components/apo-search'
import { Trail } from '@/components/apo-shell'
import { pageMeta } from '@/lib/apo-seo'

const views = {account: ['Вхід до кабінету', 'Демонстраційна форма входу до особистого кабінету APO.'], 'checkout-success': ['Демо-замовлення оформлено', 'Результат демонстраційного оформлення.'], saved: ['Обрані товари', 'Товари, які ви додали до обраного.'], search: ['Пошук товарів', 'Пошук у демонстраційному каталозі APO.']} as const
export const dynamicParams = false
export function generateStaticParams() { return Object.keys(views).map(section => ({section})) }
type Props = { params: Promise<{section: string}> }
function details(view: string) { if (!Object.hasOwn(views, view)) notFound(); return views[view as keyof typeof views] }
export async function generateMetadata({params}: Props) { const {section} = await params; const [title, description] = details(section); return pageMeta(title, description, `/${section}`, {index: false}) }
export default async function ServicePage({params}: Props) {
  const {section: view} = await params
  const [title] = details(view)
  if (view === 'account') return <Account/>
  if (view === 'saved') return <Catalog title={title} saved/>
  if (view === 'search') return <Suspense fallback={<main id="main" className="wrap inner-page"><h1>{title}</h1><p>Завантажуємо результати пошуку…</p></main>}><SearchResults/></Suspense>
  return <main id="main" className="wrap inner-page"><Trail current={title} parents={[{ label: 'Кошик і оформлення', href: '/checkout' }]}/><section className="empty confirmation"><span className="benefit-icon"><Check size={28}/></span><h1>{title}</h1><p>Дані не надіслано. Оплату не списано. Дякуємо, що спробували вітрину APO.</p><Link className="action primary" href="/catalog">Повернутися до каталогу <ArrowRight size={18}/></Link></section></main>
}
