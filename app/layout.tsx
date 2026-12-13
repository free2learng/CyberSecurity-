/* Fonts are bundled and served from this site (no requests to Google: better privacy and GDPR-friendly). */
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/jetbrains-mono/500.css';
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
      <body>
        <Header />
        <main className="band" id="main"><div className="wrap">{children}</div></main>
        <Footer />
        <GlossaryPop />
      </body>
    </html>
  );
}
