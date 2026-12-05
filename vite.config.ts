import { cloudflare } from '@cloudflare/vite-plugin';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { getPostSlugs } from './src/lib/posts.server.ts';
import { postUrl } from './src/lib/post-url.ts';

export default defineConfig(({ mode }) => {
  if (mode === 'worker') {
    return {
      publicDir: 'dist/client',
      build: { outDir: 'dist/worker' },
      plugins: [cloudflare()],
    };
  }

  return {
    publicDir: '.content/public',
    plugins: [
      tanstackStart({
        prerender: {
          enabled: true,
          autoStaticPathsDiscovery: false,
          autoSubfolderIndex: false,
          crawlLinks: false,
          failOnError: true,
        },
        pages: [
          { path: '/', prerender: { outputPath: '/index.html' } },
          { path: '/404' },
          ...getPostSlugs().map((slug) => ({
            path: postUrl(slug),
            prerender: { outputPath: `/posts/${slug}.html` },
          })),
        ],
      }),
      react(),
    ],
  };
});
