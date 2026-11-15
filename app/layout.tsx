import { Analytics } from '@vercel/analytics/next'
import { Geist, Instrument_Serif, Space_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const displayFont = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-display',
  weight: '400',
})

const sansFont = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
})

const monoFont = Space_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '700'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://tahielpedevilla.com'),
  title: 'Tahiel Pedevilla — Freelance Web Developer for Agencies',
  description: 'Freelance web developer helping agencies and marketing teams build, fix, and launch websites with Webflow, WordPress, Framer, React, and Next.js.',
  openGraph: {
    title: 'Tahiel Pedevilla — Freelance Web Developer for Agencies',
    description: 'Freelance web developer helping agencies and marketing teams build, fix, and launch websites.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tahiel Pedevilla — Freelance Web Developer for Agencies',
    description: 'Freelance web developer helping agencies and marketing teams build, fix, and launch websites.',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#101216',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable}`}><body className="antialiased">{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
