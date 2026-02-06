import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  // Enable SSR for dynamic routes if needed in future
  // output: 'static',
  
  integrations: [react()],
  
  vite: {
    ssr: {
      external: ['svgo']
    }
  },
  
  // Image optimization
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
  
  markdown: {
    syntaxHighlight: 'shiki',
  }
});
