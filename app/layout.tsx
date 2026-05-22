import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Quarantine Project Showcase — Share What You Built During Lockdown',
  description: 'Showcase and discover projects built during quarantine and lockdown periods. A community for developers, makers, and creative professionals.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9aa73246-4b8a-4496-b0d8-fdd110bd785d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
