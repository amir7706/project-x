import React from 'react'
import { Inter, Noto_Serif } from 'next/font/google'
import './globals.css'
import NavBar from '@/components/layout/NavBar'
import Footer from '@/components/layout/Footer'
import { CartProvider } from '@/context/CartContext'
import CartNotification from '@/components/ui/CartNotification'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

const notoSerif = Noto_Serif({
  variable: '--font-noto-serif',
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
})

export const metadata = {
  title: 'Aura Gilded | K-Beauty Bangladesh',
  description: "Dhaka's premier destination for curated K-Beauty. 100% authentic Korean skincare.",
}

// FIX: Added viewport to handle mobile "Safe Areas" correctly
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html
      lang="en"
      className={`${inter.variable} ${notoSerif.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <style>
          {`
            .material-symbols-outlined {
                font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24;
            }
          `}
        </style>
      </head>
      <body className="font-body selection:bg-primary-container selection:text-on-primary-container min-h-screen flex flex-col">
        <CartProvider>
          <NavBar />
          <CartNotification />

          {/* FIX: Added pb-[80px] for mobile to prevent Bottom Nav from cutting content.
            Added md:pb-0 to remove that space on desktop.
            Added env(safe-area-inset-bottom) for iPhone home-bar support.
          */}
          <main className="flex-grow pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-0">
            {children}
          </main>

          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
