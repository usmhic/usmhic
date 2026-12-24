import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { DocsProvider } from '@/components/provider';
import { baseOptions } from '@/lib/layout.shared';
import { primarySiteUrl } from '@/lib/site';
import { source } from '@/lib/source';
import '../global.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(primarySiteUrl),
  title: { default: 'Docs', template: '%s | oussama.hichou.me' },
  icons: { icon: '/icon.png', apple: '/icon.png' },
};

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <html lang="en" className={`${inter.className} light`} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <DocsProvider>
          <DocsLayout tree={source.getPageTree()} {...baseOptions()}>
            {children}
          </DocsLayout>
        </DocsProvider>
      </body>
    </html>
  );
}
