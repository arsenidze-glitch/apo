import { Checkout } from '@/components/apo-checkout'
import { pageMeta } from '@/lib/apo-seo'

export const metadata = pageMeta('Кошик і оформлення', 'Демонстраційний кошик, доставка й оформлення APO.', '/checkout', {index: false})
export default function CheckoutPage() { return <Checkout/> }
