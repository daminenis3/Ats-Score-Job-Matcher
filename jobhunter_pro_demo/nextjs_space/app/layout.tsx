
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from 'sonner'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'JobHunter Pro - Automated Job Search System',
  description: 'Intelligent job search automation across 30+ platforms with ATS scoring, email automation, and smart filtering. Find your perfect job faster.',
  keywords: 'job search, automation, ATS scoring, job finder, career, employment',
  authors: [{ name: 'JobHunter Pro Team' }],
  openGraph: {
    title: 'JobHunter Pro - Automated Job Search System',
    description: 'Intelligent job search automation across 30+ platforms with ATS scoring, email automation, and smart filtering.',
    type: 'website',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster richColors position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  )
}
