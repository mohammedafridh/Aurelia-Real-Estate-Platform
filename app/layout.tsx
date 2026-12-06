import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { AppStateProvider } from '@/components/AppStateProvider';
import { Toaster } from 'react-hot-toast';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aurelia Estates — Luxury Dubai Real Estate',
  description:
    'A curated luxury real estate marketplace connecting discerning buyers, residents, and global investors with Dubai\'s finest residences.',
  openGraph: {
    title: 'Aurelia Estates — Luxury Dubai Real Estate',
    description:
      'A curated luxury real estate marketplace connecting discerning buyers, residents, and global investors with Dubai\'s finest residences.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aurelia Estates — Luxury Dubai Real Estate',
    description:
      'A curated luxury real estate marketplace connecting discerning buyers, residents, and global investors with Dubai\'s finest residences.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-surface text-text-charcoal font-body antialiased flex flex-col"
      >
        <AppStateProvider>
          {children}
          <Toaster position="top-center" />
          </AppStateProvider>
      </body>
    </html>
  );
}
