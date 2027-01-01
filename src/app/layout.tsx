import type { Metadata } from 'next';
import {
  getAbsoluteUrl,
  getSiteUrl,
  SITE_DESCRIPTION,
  SITE_NAME,
} from '@/utils/site';
import { ScrollToTop } from '@/components/ScrollToTop';
import { Providers } from './providers';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/source-serif-4';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: '/',
    siteName: SITE_NAME,
    locale: 'pl_PL',
    type: 'website',
    images: [
      {
        url: getAbsoluteUrl('/images/recipes/logo.png'),
        width: 1200,
        height: 900,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [getAbsoluteUrl('/images/recipes/logo.png')],
  },
  icons: {
    icon: '/favicon-transparent.png',
    apple: '/favicon-transparent.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
  }>) {
  return (
    <html lang='pl'>
      <body>
        <Providers>
          {children}
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}
