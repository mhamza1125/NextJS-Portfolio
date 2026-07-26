import type { Metadata, Viewport } from 'next'
import './globals.css'

import Footer from '@/components/Footer/Footer'
import Navbar from '@/components/Navbar/Navbar'
import ThemeMenu from '@/components/Theme/ThemeMenu'
import WhatsAppButton from '@/components/WhatsApp/WhatsAppButton'
import { siteUrl } from '@/lib/site'
import { Fira_Code } from 'next/font/google'

const firaCode = Fira_Code({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'] })

const title = 'Muhammad Hamza | Senior Backend Engineer — Laravel, PHP, AI Integrations'

const description =
  'Senior backend engineer with 6+ years shipping production Laravel/PHP systems, REST APIs, ERP integrations, and AI-powered features for distributed teams across Europe. Open to remote roles.'

export const metadata: Metadata = {
  title,
  description,
  category: 'technology',
  metadataBase: new URL(siteUrl),
  keywords: [
    'Muhammad Hamza',
    'Backend Engineer',
    'Laravel Developer',
    'PHP Developer',
    'REST API',
    'AI Integration',
    'Remote Software Engineer',
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: 'Muhammad Hamza — Backend Engineer',
    type: 'website',
  },
  twitter: {
    title,
    description,
    card: 'summary_large_image',
  },
}

export const viewport: Viewport = {
  themeColor: '#011627',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body className={`${firaCode.className}`}>
        <header>
          <Navbar />
        </header>
        {children}
        <ThemeMenu />
        <WhatsAppButton />
        <Footer />
      </body>
    </html>
  )
}
