import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH lets the site live in a sub-folder, e.g. a GitHub Pages project site (/louisvillenorth-react/).
// Leave it unset (or "/") when serving from a domain root such as louisvillenorthcampground.com.
const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');

export default defineConfig({
  base,
  plugins: [react()],
  server: { port: 5180 },
  build: { chunkSizeWarningLimit: 900 },
  ssr: { noExternal: ['motion', 'framer-motion', 'lucide-react'] },
});
