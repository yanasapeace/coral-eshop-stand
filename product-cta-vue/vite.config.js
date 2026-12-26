import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { uiC3VitePlugin } from '@coralclub/c3/plugin'
import { fileURLToPath } from 'node:url'

// Full preview for local SFC editing; production Pages output comes from vite.consumer.js.
export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: './',
  plugins: [uiC3VitePlugin(), vue()],
  resolve: { alias: [{ find: '@coralclub/c3', replacement: fileURLToPath(new URL('../../coral-hero-vue/node_modules/@coralclub/c3', import.meta.url)) }, { find: '@dxtmisha/functional', replacement: fileURLToPath(new URL('../../coral-hero-vue/node_modules/@dxtmisha/functional', import.meta.url)) }] },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    rollupOptions: {
      input: {
        productCta: fileURLToPath(new URL('./src/embed.js', import.meta.url)),
      },
      output: {
        format: 'es',
        inlineDynamicImports: true,
        entryFileNames: 'assets/product-cta[name].js',
        chunkFileNames: 'assets/product-cta-runtime.js',
        assetFileNames: ({ names }) => names.includes('product-cta-widget') ? 'assets/product-cta-widget.css' : 'assets/product-cta[name][extname]',
      },
    },
  },
})
