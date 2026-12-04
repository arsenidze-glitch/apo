import type { MetadataRoute } from 'next'
import { brands, brandPath, categories, categoryPath, collections, products, productPath } from '@/lib/apo'
import { infoPages } from '@/lib/apo-content'
import { absolute } from '@/lib/apo-seo'

export const dynamic = 'force-static'
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/catalog', ...categories.map(c => categoryPath(c.id)), ...brands.map(b => brandPath(b.id)), ...collections.map(c => `/collection/${c.id}`), ...products.map(p => productPath(p.id)), ...infoPages.map(page => `/info/${page.id}`)].map(path => ({url: absolute(path)}))
}
