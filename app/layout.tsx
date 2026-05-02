import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GDPR Compliance Scanner — Detect Violations Instantly',
  description: 'Crawl websites to detect missing privacy policies, improper cookie consent, and data collection issues. Generate detailed GDPR compliance reports with actionable recommendations.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c5da06a2-7cdd-432b-8e55-d08665465dbf"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
