import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import { loadPosts, loadSiteData } from './scripts/blog/lib.mjs';
import { guidesByPage } from './scripts/blog/related.mjs';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

// The blog articles listed on each package page. Only slugs and titles reach the
// bundle, worked out at build time from content/blog.
function blogGuides(): Plugin {
  return {
    name: 'blog-guides',
    resolveId: (id) => (id === 'virtual:blog-guides' ? '\0blog-guides' : undefined),
    async load(id) {
      if (id !== '\0blog-guides') return undefined;
      return `export default ${JSON.stringify(guidesByPage(loadPosts(), await loadSiteData()))};`;
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), blogGuides()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('/react/') || id.includes('/react-dom/') || id.includes('/scheduler/')) return 'react-vendor';
          if (id.includes('/react-router') || id.includes('/@remix-run/')) return 'router-vendor';
          if (id.includes('/lucide-react/') || id.includes('/lucide/')) return 'icons-vendor';
          if (id.includes('/date-fns/')) return 'date-vendor';
          return 'vendor';
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(rootDir, '.'),
    },
  },
});
