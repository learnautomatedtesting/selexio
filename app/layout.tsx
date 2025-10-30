import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Selexio - Opzoek naar een nieuwe uitdaging?',
  description: 'Bij Selexio vinden we de perfecte match tussen jouw talent en de ideale werkgever.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  )
}
