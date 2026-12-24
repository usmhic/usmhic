'use client';
import SearchDialog from '@/components/search';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { type ReactNode } from 'react';

export function DocsProvider({ children }: { children: ReactNode }) {
  return (
    <RootProvider
      search={{ SearchDialog }}
      theme={{ defaultTheme: 'light', enableSystem: false, storageKey: 'osas-theme' }}
    >
      {children}
    </RootProvider>
  );
}
