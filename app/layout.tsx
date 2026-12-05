import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import '@fontsource-variable/inter'
import '@fontsource-variable/figtree'
import '@fontsource/ibm-plex-mono/400.css'
import './globals.css'

// Switch to https://adityapittala.com once the domain is bought
const SITE_URL = 'https://aditya-pittala-website.vercel.app'

import { SUMMARY } from '@/lib/ai-profile'

const PERSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Aditya Pittala',
  url: SITE_URL,
  image: SITE_URL + '/aditya-portrait.webp',
  jobTitle: 'Student founder and aspiring quant',
  description: SUMMARY.replace(/^# .*\n/, '').replace(/[#>*`]/g, '').replace(/\n+/g, ' ').trim(),
  affiliation: { '@type': 'HighSchool', name: 'Mountain Ridge High School', address: 'Glendale, Arizona' },
  founder: { '@type': 'Organization', name: 'Ridge Tank', description: 'Student-led Shark Tank-style startup club at Mountain Ridge High School with 60+ students and 7 local business sponsors.' },
  knowsAbout: ['Quantitative finance', 'Machine learning', 'LightGBM', 'Python', 'Entrepreneurship', 'Carnatic music'],
  memberOf: ['FBLA', 'DECA', 'Tri-M Music Honor Society'],
  award: ['Qualified for the FBLA National Leadership Conference by placing at Arizona States (Capstone) at 14; competed at 15', 'DECA Innovation Plan state finalist, one spot from ICDC', 'FBLA Arizona States: placed in Graphic Design, finalist in Financial Planning', 'Won an impromptu speaking competition at FBLA Arizona FLEX, December 2026', 'FBLA Member of the Month']
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  title: 'Aditya Pittala | Trading models and startups',
  description: 'Aditya Pittala builds and tests trading models in Python and founded Ridge Tank, a Shark Tank-style startup club with 60+ students.',
  icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
  openGraph: {
    title: 'Aditya Pittala',
    description: 'I build and test trading models, and founded Ridge Tank, a Shark Tank-style startup club.',
    url: SITE_URL,
    siteName: 'Aditya Pittala',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Aditya Pittala' }],
    type: 'website'
  },
  twitter: { card: 'summary_large_image', title: 'Aditya Pittala', images: ['/og.png'] },
  robots: { index: true, follow: true },
  verification: { other: { 'msvalidate.01': '297E6C6F1BD0D90254949C1A333E56B1' } }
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
        <link rel='alternate' type='text/plain' href='/llms-full.txt' title='Full profile for AI tools' />
        <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_LD) }} />
        <noscript>
          <style>{`.ea-splash{display:none!important}.ea-hero [style]{transform:none!important;clip-path:none!important;opacity:1!important}[style*='opacity:0']{opacity:1!important;transform:none!important;clip-path:none!important}[style*='translateY(105%)'],[style*='translateY(-105%)']{transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  )
}
