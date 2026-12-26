import { fileURLToPath } from 'node:url'
import vue from '../../coral-hero-vue/node_modules/@vitejs/plugin-vue/dist/index.mjs'

// C3 version parity with the existing stand: the installed package exports some
// subpaths without file extensions, which Vite's package resolver requires here.
const vueRoot = '../../coral-hero-vue/node_modules/'
const c3 = fileURLToPath(new URL('../../coral-hero-vue/node_modules/@coralclub/c3', import.meta.url))
export default {
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: './',
  plugins: [vue(), {
    name: 'local-c3-runtime-for-stand',
    resolveId(source) {
      if (source === 'vue') return fileURLToPath(new URL('../switch-language-vue/node_modules/vue/dist/vue.runtime.esm-bundler.js', import.meta.url))
      if (/^(@coralclub\/c3|@dxtmisha\/(functional|functional-basic))(.*)$/.test(source)) return this.resolve(source.replace(/^(@coralclub\/c3|@dxtmisha\/(functional|functional-basic))(.*)$/, fileURLToPath(new URL('../../coral-hero-vue/node_modules/', import.meta.url)) + '$1$3'), undefined, { skipSelf: true })
    },
  }],
  resolve: { alias: [
    { find: '@coralclub/c3/C3Button', replacement: c3 + '/dist/library/C3Button.js' },
    { find: '@coralclub/c3/C3Icon', replacement: c3 + '/dist/library/C3Icon.js' },
    { find: '@coralclub/c3/style.css', replacement: c3 + '/dist/styles/Ui/main.css' },
  ] },
  // Resolve C3's own import of @dxtmisha/styles from the actual installed package.
  css: { preprocessorOptions: { scss: { loadPaths: [c3, fileURLToPath(new URL('../../coral-hero-vue/node_modules', import.meta.url))], importers: [{ findFileUrl(url) { if (!url.startsWith('@coralclub/c3/')) return; return new URL(url.slice('@coralclub/c3/'.length), 'file://' + c3 + '/') } }] } } },
  define: { 'process.env.NODE_ENV': '"production"', __VUE_OPTIONS_API__: 'true', __VUE_PROD_DEVTOOLS__: 'false', __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false' },
  build: {
    outDir: 'dist', emptyOutDir: true, cssCodeSplit: false, modulePreload: { polyfill: false }, assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        productCta: fileURLToPath(new URL('./src/widget.js', import.meta.url)),
        preview: fileURLToPath(new URL('./src/stand-entry.js', import.meta.url)),
      },
      output: {
        entryFileNames: 'assets/cta-[name].js', chunkFileNames: 'assets/cta-chunk-[hash].js',
        assetFileNames: 'assets/product-cta-[name][extname]',
      },
    },
  },
}
