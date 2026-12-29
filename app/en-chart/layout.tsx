import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0b0c' },
  ],
};

export const metadata: Metadata = {
  title: 'Zi Wei Dou Shu Chart · Evidence-Based Eastern Astrology',
  description:
    'Interactive 12-palace Purple Star (Zi Wei Dou Shu) birth chart with true solar time, Sanfang Sizheng geometry, classical pattern verification, 10-year life chapters, and public-domain sources.',
  openGraph: {
    title: 'Zi Wei Dou Shu · Evidence-Based 12-Palace Birth Chart',
    description:
      'Cast a true-solar-time Zi Wei Dou Shu chart with classical pattern evidence, brightness tiers, Four Transformations, and 10-year Da Xian timeline.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zi Wei Dou Shu · Evidence-Based 12-Palace Birth Chart',
    description:
      'Interactive 12-palace Eastern birth chart with Sanfang Sizheng vectors, classical pattern verification, and Da Xian timeline.',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Zi Wei Chart',
  },
};

export default function EnChartLayout({ children }: { children: React.ReactNode }) {
  return <div className={inter.variable}>{children}</div>;
}
