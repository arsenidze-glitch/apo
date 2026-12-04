import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import { ApoShell } from '@/components/apo-shell'
import './globals.css'

const manrope = Manrope({ subsets: ['latin', 'cyrillic'], variable: '--font-apo', display: 'swap' })
export const metadata: Metadata = { title: { default: 'APO. — Наша аптека', template: '%s | APO.' }, description: 'Концепт онлайн-аптеки APO: товари для здоров’я, домашньої аптечки та щоденного догляду.', icons: { icon: '/apo-icon.svg' } }
export const viewport: Viewport = { colorScheme: 'light', themeColor: '#12413b' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="uk" className={`${manrope.variable} bg-background`}><body className="font-sans antialiased"><ApoShell>{children}</ApoShell></body></html>
}
