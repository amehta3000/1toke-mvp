import './globals.css';
import type { Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { Inter_Tight } from 'next/font/google';

// Self-hosted by Next at build time; exposed as a CSS variable so
// globals.css owns the font stack and its fallbacks.
const sans = Inter_Tight({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-sans', display: 'swap' });

export const metadata = {
  title: '1Toke — your pocket budtender',
  description: 'Scan a label, ask about a strain, get a straight Buy / Maybe / Skip scored against your own vibe.',
  icons: {
    icon: '/icon-192.png',
    apple: '/apple-touch-icon.png'
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent' as const,
    title: '1Toke'
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0f2a1f'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
