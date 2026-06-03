import './globals.css'
import { Providers } from './providers'

export const metadata = {
  title: 'Militärkantine St.Gallen - Luxury Swiss Hospitality',
  description: 'Experience premier Swiss hospitality in St.Gallen. Restaurant, boutique hotel, cultural center, and event venue—all under one roof.',
  keywords: ['restaurant', 'hotel', 'St.Gallen', 'Switzerland', 'boutique hotel', 'events', 'meetings', 'sustainable', 'organic'],
  authors: [{ name: 'Militärkantine St.Gallen AG' }],
  openGraph: {
    title: 'Militärkantine St.Gallen - Luxury Swiss Hospitality',
    description: 'Experience premier Swiss hospitality in St.Gallen.',
    type: 'website',
    locale: 'de_CH',
    alternateLocale: ['en_US', 'fr_CH', 'it_CH', 'zh_CN'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="de" className="dark">
      <head>
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}