import fs from 'node:fs'
import {createRequire} from 'node:module'
const parse=createRequire(new URL('./package.json',import.meta.url))('@vue/compiler-sfc').babelParse
const s=fs.readFileSync('/tmp/dsh-product-still-own-page.html','utf8');console.log('bytes',s.length,'text suffix',s.length-20)
let count=0;for(let m of s.matchAll(/<script(?![^>]+src)[^>]*>([\s\S]*?)<\/script>/g)){try{parse(m[1])}catch(e){count++;console.log('ERROR',e.message,m.index,m[0].slice(0,185),m[0].slice(-130))}};console.log('syntax errors',count)
try{parse(s.slice(s.indexOf('<script>')+8,s.indexOf('</script>',s.indexOf('<script>')+8)));console.log('main inline OK')}catch(e){console.log('main error',e.message,e.loc&&JSON.stringify(e.loc),'off',e.pos)}
for(const name of ['page-header.js','section-component.js','product-top-v2.js','product-components.js','product-real.js'])fs.existsSync('../../coral-eshop-stand/assets/'+name)
let i=s.indexOf('function boot');console.log('refs after body',s.slice(s.indexOf('</main>'),s.indexOf('</main>')+250));
