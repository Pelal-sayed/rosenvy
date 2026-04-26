'use client'

import { SessionProvider } from 'next-auth/react'
import { CartProvider } from '@/contexts/cart-context' // ده كان موجود قبل كده
import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <SessionProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </SessionProvider>
      </body>
    </html>
  )
}