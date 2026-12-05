import { createRootRoute, HeadContent } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import stylesheet from '../styles/index.css?url';
import NotFound from '../components/not-found';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'msapplication-TileColor', content: '#000000' },
      { name: 'msapplication-config', content: '/favicon/browserconfig.xml' },
      { name: 'theme-color', content: '#000' },
    ],
    links: [
      { rel: 'stylesheet', href: stylesheet },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicon/apple-touch-icon.png' },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon/favicon-32x32.png' },
      { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon/favicon-16x16.png' },
      { rel: 'manifest', href: '/favicon/site.webmanifest' },
      { rel: 'mask-icon', href: '/favicon/safari-pinned-tab.svg', color: '#000000' },
      { rel: 'shortcut icon', href: '/favicon/favicon.ico' },
    ],
  }),
  notFoundComponent: NotFound,
  shellComponent: Document,
});

function Document({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <HeadContent />
      </head>
      <body>{children}</body>
    </html>
  );
}
