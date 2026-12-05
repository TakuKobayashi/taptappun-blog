import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'taptappun-blog',
    entrypoint: './api/index.ts',
    compatibilityDate: '2026-12-05',
    assets: {
      htmlHandling: 'drop-trailing-slash',
      notFoundHandling: '404-page',
      runWorkerFirst: ['/api', '/api/*'],
    },
  },
});
