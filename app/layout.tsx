import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import '@fontsource-variable/inter'
import '@fontsource-variable/figtree'
import '@fontsource/ibm-plex-mono/400.css'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://adityapittala.com'),
  title: 'Aditya Pittala | Trading models and startups',
  description: 'Aditya Pittala builds and tests trading models in Python and founded Ridge Tank, a Shark Tank-style startup club with 60+ students.',
  icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
  openGraph: {
    title: 'Aditya Pittala',
    description: 'I build and test trading models, and founded Ridge Tank, a Shark Tank-style startup club.',
    url: 'https://adityapittala.com',
    siteName: 'Aditya Pittala',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Aditya Pittala' }],
    type: 'website'
  },
  twitter: { card: 'summary_large_image', title: 'Aditya Pittala', images: ['/og.png'] },
  robots: { index: false, follow: false }
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f0e8' },
    { media: '(prefers-color-scheme: dark)', color: '#171416' }
  ]
}

// Sets the theme before the first paint, so a dark-mode visitor never sees a flash of cream
const THEME_SCRIPT = `try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang='en' data-theme='light' suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <noscript>
          <style>{`.ea-splash{display:none!important}.ea-hero [style]{transform:none!important;clip-path:none!important;opacity:1!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  )
}
