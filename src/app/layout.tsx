import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/lib/theme';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Marcelo.ooo - Personal Timeline & Projects',
  description: 'Personal website showcasing my journey, projects, and recommendations.',
  keywords: ['portfolio', 'timeline', 'projects', 'personal website'],
  authors: [{ name: 'Marcelo' }],
  creator: 'Marcelo',
  metadataBase: new URL('https://marcelo.ooo'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://marcelo.ooo',
    title: 'Marcelo.ooo - Personal Timeline & Projects',
    description: 'Personal website showcasing my journey, projects, and recommendations.',
    siteName: 'Marcelo.ooo',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Marcelo.ooo - Personal Timeline & Projects',
    description: 'Personal website showcasing my journey, projects, and recommendations.',
    creator: '@marcelo',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-white dark:bg-gray-900">
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}