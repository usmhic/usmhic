import { Inter } from 'next/font/google';
import type { Metadata } from 'next';
import { Provider } from '@/components/provider';
import { githubPagesUrl, primarySiteUrl } from '@/lib/site';
import './global.css';

const inter = Inter({
  subsets: ['latin'],
});

const description =
  'Open-source projects, ECG research and products by Oussama Hichou, a tech lead turning messy problems into simple products: Apikee, LocalM, FreeSolo, Moul Ballon, Maalem, Lbeldi and more.';

export const metadata: Metadata = {
  metadataBase: new URL(primarySiteUrl),
  title: {
    default: 'Oussama Hichou, tech lead: open source, research and products',
    template: '%s | oussama.hichou.me',
  },
  description,
  keywords: [
    'Oussama Hichou',
    'usmhic',
    'tech lead',
    'open source',
    'developer tools',
    'ECG research',
  ],
  applicationName: 'oussama.hichou.me',
  authors: [{ name: 'usmhic', url: 'https://github.com/usmhic' }],
  creator: 'usmhic',
  publisher: 'usmhic',
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  alternates: {
    canonical: primarySiteUrl,
    languages: {
      'x-default': primarySiteUrl,
      en: primarySiteUrl,
    },
  },
  openGraph: {
    type: 'website',
    url: primarySiteUrl,
    siteName: 'oussama.hichou.me',
    title: 'Oussama Hichou, tech lead: open source, research and products',
    description,
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'I turn messy problems into simple products',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oussama Hichou, tech lead: open source, research and products',
    description,
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  other: {
    'github-pages-origin': githubPagesUrl,
  },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${inter.className} light`} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
