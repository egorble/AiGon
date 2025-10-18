import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AiGon - Predict the Future',
  description: 'The world\'s most advanced prediction market platform, powered by AI and driven by community intelligence.',
  keywords: 'prediction market, AI, blockchain, forecasting, betting, cryptocurrency',
  authors: [{ name: 'AiGon Team' }],
  creator: 'AiGon',
  publisher: 'AiGon',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aigon.com',
    title: 'AiGon - Predict the Future',
    description: 'The world\'s most advanced prediction market platform, powered by AI and driven by community intelligence.',
    siteName: 'AiGon',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AiGon - Predict the Future',
    description: 'The world\'s most advanced prediction market platform, powered by AI and driven by community intelligence.',
    creator: '@aigon',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}