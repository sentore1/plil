import React from "react"
import type { Metadata } from 'next'
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono, Comfortaa, Poppins } from 'next/font/google'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const instrumentSans = Instrument_Sans({ 
  subsets: ["latin"],
  variable: '--font-instrument'
});

const instrumentSerif = Instrument_Serif({ 
  subsets: ["latin"],
  weight: "400",
  variable: '--font-instrument-serif'
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains'
});

const comfortaa = Comfortaa({
  subsets: ["latin"],
  variable: '--font-comfortaa'
});

const intoreFonta = localFont({
  src: [{
    path: '../public/IntoreFonta-Regular.otf',
    weight: '400',
    style: 'normal',
  }],
  variable: '--font-intore',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: '--font-poppins'
});

export const metadata: Metadata = {
  title: 'aplil - Platform to Create',
  description: 'The creative platform for teams who ship. Build, deploy, and scale with unprecedented velocity.',
  generator: 'v0.app',
  icons: {
    icon: '/logo-dark.png',
    apple: '/logo-dark.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${comfortaa.variable} ${intoreFonta.variable} ${poppins.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
