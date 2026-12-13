import './globals.css';
import type { Metadata, Viewport } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GlossaryPop from '@/components/GlossaryPop';

export const metadata: Metadata = {
  title: { default: 'Cyber foundations', template: '%s · Cyber foundations' },
  description: 'A free, interactive, step-by-step cybersecurity course: networking, operating systems, web security, identity, threats, defence, governance, scripting and hands-on labs.',
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icon.svg', apple: '/icon.svg' },
  openGraph: { title: 'Cyber foundations', description: 'Learn the core of cybersecurity, one picture at a time.', type: 'website' },
};
export const viewport: Viewport = {
  width: 'device-width', initialScale: 1,
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#dff1f7' }, { media: '(prefers-color-scheme: dark)', color: '#06222e' }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IE">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Header />
        <main className="band" id="main"><div className="wrap">{children}</div></main>
        <Footer />
        <GlossaryPop />
      </body>
    </html>
  );
}
