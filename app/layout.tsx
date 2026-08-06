import type { Metadata } from 'next'
import ClientProviders from '@/components/layout/ClientProviders'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Loksewa Notice Hub',
    template: '%s | Loksewa Notice Hub',
  },
  description: 'Track Loksewa (Public Service Commission) notices, exam results, admit cards, and syllabus from 30+ Nepali government websites in one place.',
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="4" fill="%23ff6b35"/><text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="20" font-weight="bold" font-family="sans-serif">लो</text></svg>',
  },
  openGraph: {
    title: 'Loksewa Notice Hub',
    description: 'Track Loksewa (Public Service Commission) notices, exam results, admit cards, and syllabus from 30+ Nepali government websites in one place.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ne" data-theme="light" data-lang="ne" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            try {
              var t = localStorage.getItem('loko-theme');
              if (t) document.documentElement.setAttribute('data-theme', t);
              var l = localStorage.getItem('loko-lang');
              if (l) { document.documentElement.setAttribute('data-lang', l); document.documentElement.lang = l; }
            } catch(e) {}
          })();
        `}} />
      </head>
      <body suppressHydrationWarning>
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  )
}
