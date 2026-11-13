import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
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
  themeColor: '#0b0c0c',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="antialiased">{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
