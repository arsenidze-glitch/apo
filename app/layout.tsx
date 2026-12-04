import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import { ApoShell } from '@/components/apo-shell'
import { JsonLd, organization, site, website } from '@/lib/apo-seo'
import './globals.css'

const manrope = Manrope({ subsets: ['latin', 'cyrillic'], variable: '--font-apo', display: 'swap' })
export const metadata: Metadata = { metadataBase: new URL(site), title: { default: 'APO. — Наша аптека', template: '%s | APO.' }, description: 'Демонстраційна онлайн-аптека APO.: товари для здоров’я, домашньої аптечки та щоденного догляду.', icons: { icon: '/apo-icon.svg' } }
export const viewport: Viewport = { colorScheme: 'light', themeColor: '#12413b' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="uk" className={`${manrope.variable} bg-background`}><body className="font-sans antialiased"><ApoShell>{children}</ApoShell><JsonLd nodes={[organization, website]}/></body></html>
}
