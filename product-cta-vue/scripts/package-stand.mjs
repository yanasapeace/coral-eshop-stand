// Package the actual single-entry build as one local-testable HTML page.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../dist/assets/', import.meta.url))
const out = fileURLToPath(new URL('../../product-cta.html', import.meta.url))
// Vite emits ES modules. Avoid HTML parser rawtext termination inside inline modules.
const sourceJs = await readFile(dist + 'cta-preview.js', 'utf8')
const js = sourceJs.replace(/<\/script/gi, '\\x3c/script').replace(/<\\?!--/g, '\\x3c!--')
const css = await readFile(dist + 'product-cta-style.css', 'utf8')
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>CTA Floating — Coral Club E-shop 2.0</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5/400.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5/500.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5/600.css"><link rel="icon" href="data:,">
<style>${css.replace(/<\/style/gi, '<\\/$&')}</style></head><body><div id="productCtaStand"></div><script type="module">${js}</script></body></html>`
await writeFile(out, html)
const chunk = js.match(/from\s*"\.\/(cta-chunk-[0-9A-Za-z_-]+\.js)"/)?.[1]
if (!chunk) throw Error('Missing widget runtime chunk import')
// Make the static product widget one file. It must not depend on a second pending
// deployment to render the CTA inserted after the header.
const runtimeChunk = await readFile(dist + chunk, 'utf8')
const runtime = JSON.stringify({ runtime: runtimeChunk, button: runtimeChunk.match(/export\{([\s\S]+)\};?\s*$/)?.[1].split(',').find(field => /\bas r$/.test(field.trim()))?.trim().split(/\s+as\s+/)[0] })
const inlineRuntime = 'const __c = Uint8Array.from(atob(' + JSON.stringify(Buffer.from(runtime).toString('base64')) + '), n => n.charCodeAt(0));\nconst __cta = JSON.parse(new TextDecoder().decode(__c));\n'
const c3ButtonExport = runtimeChunk.match(/export\{([\s\S]+)\};?\s*$/)?.[1].split(',').find(field => /\bas r$/.test(field.trim()))
if (!c3ButtonExport) throw Error('Missing C3Button runtime export')
const buttonSourceKey = c3ButtonExport.trim().split(/\s+as\s+/)[0]
const buildImports = sourceJs.match(/import\s*\{([^}]+)\}\s*from\s*"\.\/cta-chunk-[^"]+\.js";/)
if (!buildImports) throw Error('Missing widget bindings')
const bindings = buildImports[1].split(',').map(v => { const [from, to = from] = v.trim().split(/\s+as\s+/); return [to.trim(), from.trim()] })
// Bundled ES modules rename local variables. Keep runtime helpers out of the value
// destructuring namespace: only the actual C3Button widget constructor is aliased to u.
const component = sourceJs.replace(buildImports[0], '').replace(chunk, 'cta-runtime.js')
  .replace(/class extends HTMLElement/g, 'class extends globalThis.HTMLElement')
  .replace('components:{C3Button:u}', 'components:{C3Button:__c3button}')
const componentScoped = 'const __c3button=__cta.runtime[' + JSON.stringify(buttonSourceKey) + '];' + component
const standalone = '// Standalone product CTA styles and web component.\n' + inlineRuntime + '(()=>{\n' + bindings.map(([local, from]) => `const ${local} = __cta.runtime[${JSON.stringify(from)}];`).join('\n') + '\n' + componentScoped + '\n})();'
await writeFile(out.replace('product-cta.html', 'product-cta.js'), standalone)
console.log('product-cta.js', standalone.length, 'bytes')
const pageIntegration = await readFile(fileURLToPath(new URL('../product-page-integration.html', import.meta.url)), 'utf8')
const scriptLogic = pageIntegration.match(/<script>([\s\S]+?)<\/script>/)?.[1]
if (!scriptLogic) throw Error('Missing scroll behavior')
// The dock is part of product-page.html; the module only schedules its visibility.
await writeFile(out.replace('product-cta.html', 'product-page-cta.js'), `import './product-cta.js';\n${scriptLogic.trim()}\n`)
console.log('product-cta.html', html.length, 'bytes; widget', standalone.length, 'bytes')
