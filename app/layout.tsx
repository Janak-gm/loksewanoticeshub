'use client'

import { LokoProvider, AuthProvider } from '@/lib/LokoContext'
import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" data-lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            try {
              var t = localStorage.getItem('loko-theme');
              if (t) document.documentElement.setAttribute('data-theme', t);
              var l = localStorage.getItem('loko-lang');
              if (l) document.documentElement.setAttribute('data-lang', l);
            } catch(e) {}
          })();
        `}} />
      </head>
      <body>
        <AuthProvider>
          <LokoProvider>{children}</LokoProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
