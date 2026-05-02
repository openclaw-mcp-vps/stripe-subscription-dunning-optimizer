import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dunning Optimizer — Recover Failed Stripe Payments',
  description: 'Analyze failed Stripe payments and recover revenue with smart retry sequences and email templates.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e1f48ff5-5571-4b7b-aafb-a6219372415c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
