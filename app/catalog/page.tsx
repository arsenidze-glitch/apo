import { Catalog } from '@/components/apo-catalog'

export const metadata = { title: 'Каталог' }
export default async function CatalogPage({searchParams}: { searchParams: Promise<{category?: string; q?: string; saved?: string}> }) {
  const params = await searchParams
  const category = typeof params.category === 'string' ? params.category : ''
  const query = typeof params.q === 'string' ? params.q : ''
  return <Catalog key={JSON.stringify([category, query, params.saved === '1'])} initialCategory={category} query={query} saved={params.saved === '1'}/>
}
