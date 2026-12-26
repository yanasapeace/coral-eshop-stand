import { build } from 'vite'
import vue from '@vitejs/plugin-vue'
import { uiC3VitePlugin } from '@coralclub/c3/plugin'
import { resolve } from 'node:path'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

const here = import.meta.dirname
const out = resolve(here, '../.work/switch-language-ref/region-language-stand')
await build({
  root: here,
  mode: 'production',
  configFile: false,
  logLevel: 'warn',
  define: { 'process.env.NODE_ENV': '"production"' },
  plugins: [
    uiC3VitePlugin(),
    vue(),
    {
      name: 'stand-tokens-fix',
      generateBundle: {
        order: 'post',
        handler(_options, bundle) {
          for (const asset of Object.values(bundle)) {
            if (asset.fileName.endsWith('.css')) {
              asset.source += '.c3-main,.c3-main *,.c3-main *::before,.c3-main *::after{--c3-st-content-foreground-color-neutral-primary-opacity:1;--c3-st-content-foreground-color-neutral-secondary-opacity:1;--c3-st-content-background-color-default-solid-normal-opacity:1;--c3-st-content-foreground-color-primary-primary-opacity:1}'
            }
          }
        },
      },
    },
  ],
  build: {
    outDir: out,
    // Keep Vue's compiled render functions legible: this stand is a living
    // reference. In particular, the 0.100.5 chip module uses local `l` in its
    // v-for and in a slot; Terser may merge those bindings in the same scope.
    minify: false,
    emptyOutDir: true,
    assetsInlineLimit: 1000000,
    cssCodeSplit: false,
    rollupOptions: {
      input: resolve(here, 'src/stand-region.js'),
      output: {
        format: 'es',
        entryFileNames: 'app.js',
        assetFileNames: 'styles[extname]',
        inlineDynamicImports: true,
      },
    },
  },
})
const js = await readFile(resolve(out, 'app.js'), 'utf8')
const css = await readFile(resolve(out, 'styles.css'), 'utf8')
const inlineJS = js.replace(/<\/script/gi, '<\\/$&').replaceAll('<!--', '\\x3c!--')
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Region & Language — E-shop 2.0</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5/400.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5/500.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5/600.css">
<style>${css}</style></head><body><div id="region-language-app"></div><script type="module">${inlineJS}\n</script></body></html>
`
mkdir(resolve(here, 'stand-slot'), { recursive: true })
await writeFile(resolve(here, 'stand-slot/region-language.html'), html)
await writeFile(resolve(out, 'region-language.html'), html)
// The same generated files are served by the local stand; keep both copies current.
await writeFile(resolve(here, '../region-language.html'), html)
await writeFile(resolve(here, 'stand-slot/region-language.js'), js)
await writeFile(resolve(here, 'stand-slot/region-language.css'), css)
console.log(`region-language.html — ${(html.length / 1024).toFixed(0)} KB`)
