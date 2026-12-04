import { notFound } from 'next/navigation'
import { ProductDetail } from '@/components/apo-product-detail'
import { categories, categoryPath, imagePath, products, productPath } from '@/lib/apo'
import { breadcrumbs, JsonLd, pageMeta, pageNode, productNode } from '@/lib/apo-seo'

type Props = {params: Promise<{id: string}>}
export function generateStaticParams() { return products.map(({id}) => ({id})) }
export const dynamicParams = false
function getProduct(id: string) { const item = products.find(product => product.id === id); if (!item) notFound(); return item }
const summary = (product: (typeof products)[number]) => `${product.name} — ${product.description} Перегляньте варіанти та характеристики у демонстраційній вітрині APO.`
export async function generateMetadata({params}: Props) { const product = getProduct((await params).id); return pageMeta(product.name, summary(product), productPath(product.id), {image: imagePath(product.art)}) }
export default async function ProductPage({params}: Props) {
  const product = getProduct((await params).id)
  const category = categories.find(item => item.id === product.category)
  const path = productPath(product.id)
  return <><ProductDetail key={product.id} product={product}/><JsonLd nodes={[pageNode(product.name, summary(product), path), productNode(product, path), breadcrumbs([{name: 'Каталог', href: '/catalog'}, ...(category ? [{name: category.name, href: categoryPath(category.id)}] : []), {name: product.name, href: path}])]}/></>
}
