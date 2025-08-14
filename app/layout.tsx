import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: 'Next.js 15 Rendering Methods Demo',
    description: 'Demonstrating SSG, ISR, SSR, CSR, and PPR in Next.js 15',
}

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
        <body className={`${inter.className} min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-1">
            {children}
        </main>
        <Footer />
        </body>
        </html>
    )
}