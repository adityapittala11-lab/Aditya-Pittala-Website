import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import '@fontsource-variable/inter'
import '@fontsource-variable/figtree'
import '@fontsource/ibm-plex-mono/400.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'Aditya Pittala | Entrepreneurship, Technology and Projects',
  description: 'Aditya Pittala is a student founder who builds projects in entrepreneurship and technology, including Ridge Tank.',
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
