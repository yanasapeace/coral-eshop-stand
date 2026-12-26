import vue from '../../coral-hero-vue/node_modules/@vitejs/plugin-vue/dist/index.mjs'
import { fileURLToPath } from 'node:url'
// Build the isolated Pages preview from the C3 Vue SFCs using installed workspace packages.
export default {
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: './',
  plugins: [vue(), {
    name: 'local-c3-container-values',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        // Avoid unexpanded media($width) in @container with the installed Sass 1.109 compiler. Equivalent to the two C3 mixins here: sm -> tablet, md -> mobile.
        for (const a of Object.values(bundle)) if (a.type === 'asset' && a.fileName.endsWith('.css')) {
          a.source = String(a.source)
            .replaceAll('@container (min-width: media($width))', '@container (min-width: 768px)')
            .replaceAll('@container (max-width: media($width) - 1)', '@container (max-width: 767px)')
        }
      },
    },
  }],
  define: {
    'process.env.NODE_ENV': '"production"',
    __VUE_OPTIONS_API__: 'true', __VUE_PROD_DEVTOOLS__: 'false', __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
  },
  // This workflow provides dependencies through peer projects rather than its own npm install.
  resolve: {
    alias: [
      { find: /^vue$/, replacement: fileURLToPath(new URL('../../coral-hero-vue/node_modules/vue/dist/vue.runtime.esm-bundler.js', import.meta.url)) },
      { find: '@coralclub/c3/C3Button', replacement: fileURLToPath(new URL('../../coral-hero-vue/node_modules/@coralclub/c3/dist/library/C3Button.js', import.meta.url)) },
      { find: '@coralclub/c3/C3Icon', replacement: fileURLToPath(new URL('../../coral-hero-vue/node_modules/@coralclub/c3/dist/library/C3Icon.js', import.meta.url)) },
      { find: '@coralclub/c3/style.css', replacement: fileURLToPath(new URL('../../coral-hero-vue/node_modules/@coralclub/c3/dist/styles/Ui/main.css', import.meta.url)) },
      { find: '@dxtmisha/functional-basic', replacement: fileURLToPath(new URL('../../coral-hero-vue/node_modules/@dxtmisha/functional-basic/dist/library.js', import.meta.url)) },
      { find: /^(@coralclub\/c3|@dxtmisha\/functional|@dxtmisha\/functional-basic)(.*)$/, replacement: fileURLToPath(new URL('../../coral-hero-vue/node_modules/', import.meta.url)) + '$1$2' },
    ],
  },
  css: { preprocessorOptions: { scss: { loadPaths: [fileURLToPath(new URL('../../coral-hero-vue/node_modules', import.meta.url))], importers: [{ findFileUrl(url) { if (!url.startsWith('@coralclub/c3/')) return; return new URL(url.slice('@coralclub/c3/'.length), 'file://' + fileURLToPath(new URL('../../coral-hero-vue/node_modules/@coralclub/c3', import.meta.url)) + '/'); } }] } } },
  build: {
    outDir: 'dist', emptyOutDir: true, modulePreload: { polyfill: false }, cssCodeSplit: false,
    assetsInlineLimit: 500000,
    rollupOptions: { input: fileURLToPath(new URL('./preview.html', import.meta.url)), output: { inlineDynamicImports: true, entryFileNames: 'assets/product-cta-preview.js', assetFileNames: 'assets/product-cta-preview[name][extname]' } },
  },
}
