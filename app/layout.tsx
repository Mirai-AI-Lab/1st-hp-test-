import type { Metadata, Viewport } from 'next'
import { Noto_Sans_JP, Noto_Serif_JP } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-sans',
  display: 'swap',
})

const notoSerifJP = Noto_Serif_JP({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: '有限会社サトウ建装 | くつりらホーム',
  description: '創業70年。震災にも負けない技術力と、紹介だけで繋いできた信頼。福島県いわき市の工務店、有限会社サトウ建装。',
  generator: 'v0.app',
  keywords: ['工務店', 'いわき市', '福島県', '新築', 'リフォーム', 'リノベーション', 'くつりらホーム'],
  openGraph: {
    title: '有限会社サトウ建装 | くつりらホーム',
    description: '創業70年。震災にも負けない技術力と、紹介だけで繋いできた信頼。',
    type: 'website',
    locale: 'ja_JP',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a2744',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} ${notoSerifJP.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
