import { Catalog } from '@/components/apo-catalog'
import { products, productPath } from '@/lib/apo'
import { breadcrumbs, itemList, JsonLd, pageMeta, pageNode } from '@/lib/apo-seo'

const title = 'Каталог товарів'
const description = 'Демонстраційний каталог APO.: лікарські засоби, вітаміни, засоби догляду та товари для домашньої аптечки.'
export const metadata = pageMeta(title, description, '/catalog')
export default function CatalogPage() {
  return <><Catalog title={title} description={description}/><JsonLd nodes={[pageNode(title, description, '/catalog', 'CollectionPage'), breadcrumbs([{name: title, href: '/catalog'}]), itemList(products.slice(0,8).map(p => ({name: p.name, href: productPath(p.id)})))]}/></>
}
