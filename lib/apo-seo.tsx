import type { Metadata } from 'next'
import { imagePath, type Product } from './apo'

export const site = 'https://apo.com.ua'
export const absolute = (path: string) => new URL(path, site).href
export type SchemaNode = Record<string, unknown>

export function pageMeta(title: string, description: string, path: string, options: { index?: boolean; image?: string; home?: boolean } = {}): Metadata {
  const socialTitle = options.home ? title : `${title} | APO.`
  const image = options.image ?? '/apo-hero.webp'
  return {
    title: options.home ? { absolute: title } : title,
    description, alternates: { canonical: path },
    robots: options.index === false ? { index: false, follow: true } : undefined,
    openGraph: { type: 'website', siteName: 'APO.', locale: 'uk_UA', title: socialTitle, description, url: path, images: [{ url: image, alt: title }] },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: [image] },
  }
}

export function JsonLd({nodes}: {nodes: SchemaNode[]}) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({'@context': 'https://schema.org', '@graph': nodes}).replace(/</g, '\\u003c')}}/>
}

export const organization = { '@type': 'Organization', '@id': absolute('/#organization'), name: 'APO.', url: absolute('/'), logo: absolute('/apo-icon.svg') }
export const website = { '@type': 'WebSite', '@id': absolute('/#website'), name: 'APO.', url: absolute('/'), inLanguage: 'uk', publisher: {'@id': organization['@id']} }
export const pageNode = (name: string, description: string, path: string, type = 'WebPage') => ({ '@type': type, '@id': `${absolute(path)}#webpage`, url: absolute(path), name, description, inLanguage: 'uk', isPartOf: {'@id': website['@id']} })
export const breadcrumbs = (items: { name: string; href: string }[]) => ({ '@type': 'BreadcrumbList', itemListElement: [{ name: 'Головна', href: '/' }, ...items].map(({ name, href }, i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(href) })) })
export const itemList = (items: { name: string; href: string }[], name?: string) => ({ '@type': 'ItemList', name, numberOfItems: items.length, itemListElement: items.map(({ name, href }, i) => ({ '@type': 'ListItem', position: i + 1, name, url: absolute(href) })) })

type VerifiedReview = { author: string; date: string; rating: number; text: string }
type VerifiedCommerce = { offers: { price: number; inStock: boolean; href: string }[]; reviews: VerifiedReview[] }

export function productNode(product: Product, path: string, verified?: VerifiedCommerce): SchemaNode {
  const reviews = verified?.reviews ?? []
  return {
    '@type': 'Product', '@id': `${absolute(path)}#product`, name: product.name, description: `${product.description} ${verified ? '' : 'Демонстраційний товар.'}`.trim(),
    url: absolute(path), image: absolute(imagePath(product.art)),
    ...(verified?.offers.length ? {offers: verified.offers.map(offer => ({ '@type': 'Offer', price: offer.price, priceCurrency: 'UAH', availability: `https://schema.org/${offer.inStock ? 'InStock' : 'OutOfStock'}`, itemCondition: 'https://schema.org/NewCondition', url: absolute(offer.href) }))} : {}),
    ...(reviews.length ? {
      aggregateRating: { '@type': 'AggregateRating', reviewCount: reviews.length, ratingValue: Number((reviews.reduce((total, review) => total + review.rating, 0) / reviews.length).toFixed(2)) },
      review: reviews.map(review => ({ '@type': 'Review', author: {'@type': 'Person', name: review.author}, datePublished: review.date, reviewBody: review.text, reviewRating: {'@type': 'Rating', ratingValue: review.rating, bestRating: 5, worstRating: 1} })),
    } : {}),
  }
}
