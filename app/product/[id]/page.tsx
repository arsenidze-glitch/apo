import { notFound } from 'next/navigation'
import { ProductDetail } from '@/components/apo-product'
import { products } from '@/lib/apo'

type Props = {params: Promise<{id: string}>}
export function generateStaticParams() { return products.map(({id}) => ({id})) }
export async function generateMetadata({params}: Props) { const {id} = await params; return { title: products.find(product => product.id === id)?.name ?? 'Товар' } }
export default async function ProductPage({params}: Props) { const {id} = await params; const product = products.find(item => item.id === id); if (!product) notFound(); return <ProductDetail product={product}/> }
