import { build } from 'vite'
import vue from '@vitejs/plugin-vue'
import { uiC3VitePlugin } from '@coralclub/c3/plugin'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'

const here = fileURLToPath(new URL('.', import.meta.url))
const site = resolve(here, '..')
const buildDir = resolve(here, 'dist/footer-sfc')
const cssPath = resolve(site, 'assets/footer-region.css')
await build({
  root: here, configFile: false, logLevel: 'warn', base: './',
  plugins: [uiC3VitePlugin(), vue(), {
    name: 'footer-region-styles', generateBundle: { order: 'post', handler(_, bundle) {
      for (const asset of Object.values(bundle)) if (asset.fileName.endsWith('.css')) {
        asset.source = String(asset.source).replace(/^\uFEFF/, '').replace(/<\/style/gi, '\\3c/style')
      }
    } },
  }],
  build: { outDir: buildDir, minify: false, cssCodeSplit: false, emptyOutDir: true,
    rollupOptions: { input: resolve(here, 'src/footer-region-entry.js'), preserveEntrySignatures: 'strict',
      output: { inlineDynamicImports: true, entryFileNames: 'footer-region.js', assetFileNames: 'footer-region.css' } } },
})
const script = await readFile(resolve(buildDir, 'footer-region.js'), 'utf8')
const styles = await readFile(resolve(buildDir, 'footer-region.css'), 'utf8')
const shared = await readFile(cssPath, 'utf8')
const safeInline = source => source.replace(/<\/script/gi, '<\\/$&').replace(/<!--/g, '\\x3c!--')
const modules = resolve(here, 'dist/footer')
await mkdir(modules, { recursive: true })
await writeFile(resolve(modules, 'footer-region.js'), script)
await writeFile(resolve(modules, 'footer-region.css'), styles)
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Region & Language — Footer</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5/400.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5/500.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5/600.css">
<style id="region-language-styles">${styles}</style><style id="footer-region-layer">${shared.replace(/<\/style/gi, '<\\/style')}</style></head>
<body><div id="app"></div><script type="module">${safeInline(script)}</script></body></html>`
await mkdir(resolve(here, 'stand-slot'), { recursive: true })
await writeFile(resolve(here, 'stand-slot/footer-region.html'), html)
await writeFile(resolve(site, 'footer-region.html'), html)
console.log(`footer-region.html — ${(html.length / 1024).toFixed(0)} KB`)
