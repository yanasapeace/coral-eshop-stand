// Package the actual single-entry build as one local-testable HTML page.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../dist/assets/', import.meta.url))
const out = fileURLToPath(new URL('../../product-cta.html', import.meta.url))
// Vite emits ES modules. Avoid HTML parser rawtext termination inside inline modules.
const js = (await readFile(dist + 'cta-preview.js', 'utf8')).replace(/<\/script/gi, '\\x3c/script').replace(/<\\?!--/g, '\\x3c!--')
const css = await readFile(dist + 'product-cta-style.css', 'utf8')
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>CTA Floating — Coral Club E-shop 2.0</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5/400.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5/500.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5/600.css"><link rel="icon" href="data:,">
<style>${css.replace(/<\/style/gi, '<\\/$&')}</style></head><body><div id="productCtaStand"></div><script type="module">${js}</script></body></html>`
await writeFile(out, html)
const chunk = js.match(/from\s*"\.\/(cta-chunk-[0-9A-Za-z_-]+\.js)"/)?.[1]
if (!chunk) throw Error('Missing widget runtime chunk import')
// The standalone widget is a sibling of the product-page adapter. Place its static
// runtime alongside them; dist/assets is for the self-contained preview assets.
await writeFile(out.replace('product-cta.html', chunk), await readFile(dist + chunk))
const pageIntegration = await readFile(fileURLToPath(new URL('../product-page-integration.html', import.meta.url)), 'utf8')
const cssLogic = pageIntegration.match(/<style>([\s\S]+?)<\/style>/)?.[1]
const scriptLogic = pageIntegration.match(/<script>([\s\S]+?)<\/script>/)?.[1]
if (!cssLogic || !scriptLogic) throw Error('Missing scroll styles or behavior')
// JavaScript modules cannot contain a root <style> tag. Install that CSS before mounting
// the already loaded web component; CSS is scoped to product-page selectors only.
await writeFile(out.replace('product-cta.html', 'product-page-cta.js'), `import './product-cta.js';
const css = document.createElement('style');
css.dataset.component = 'product-cta-floating';
css.textContent = ${JSON.stringify(cssLogic)};
document.head.append(css);
${scriptLogic.trim()}
`.trimEnd() + '\n')
console.log('product-cta.html', html.length, 'bytes')
