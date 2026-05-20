import type { Metadata } from 'next'
import { Oxanium, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const oxanium = Oxanium({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  variable: '--font-oxanium',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Arta Abbasi Zanjani — Tech Lead & Software Architect',
  description:
    'Tech Lead, Software Architect, and Distributed Systems Engineer with 5+ years in FinTech, InsurTech, and EdTech.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${oxanium.variable} ${mono.variable}`}
      style={{ fontFamily: oxanium.style.fontFamily }}
    >
      <body>{children}</body>
    </html>
  )
}
