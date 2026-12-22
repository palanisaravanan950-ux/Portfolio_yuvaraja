import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Browsers refuse to run `type="module"` scripts from a page opened as a file (file://).
 * The build is a single classic script, so dist/index.html also works when double-clicked.
 */
function classicScript(): Plugin {
  return {
    name: 'classic-script',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml(html) {
      return html.replace(/<script type="module" crossorigin/g, '<script defer').replace(/ crossorigin(?=[ >])/g, '');
    },
  };
}

export default defineConfig({
  // relative paths: works on any host, in any sub-folder, and straight from disk
  base: './',
  plugins: [react(), tailwindcss(), classicScript()],
  build: {
    target: 'es2020',
    modulePreload: false,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
      },
    },
  },
});
