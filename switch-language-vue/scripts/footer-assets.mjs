// Recover the exact compiled Footer dependencies without rewriting the footer.
import { readFile, writeFile } from 'node:fs/promises'
export const footerDependencies = new Set(['g$', 'EZ', 'iQ', 'eQ', 'tQ', 'nQ', 'rQ', 'aQ', 'sQ', 'cQ', 'oQ'])
export const footerTemplate = html => html.slice(html.indexOf('m$={__name:`Footer`'), html.indexOf('};return lB()', html.indexOf('m$={__name:`Footer`')) + 2)
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const html = await readFile(new URL('../../header.html', import.meta.url), 'utf8')
  const code = html.slice(html.indexOf('var HeaderApp='), html.indexOf('</script>', html.indexOf('var HeaderApp=')))
  const parts = ['// Exact C3 Footer visual assets and icon abstraction from the published UI bundle.']
  for (const name of footerDependencies) {
    const needle = name + '=', marker = code.lastIndexOf(',' + needle, html.indexOf('m$={__name:`Footer`'))
    if (marker < 0) throw Error('Missing asset '+name)
    let end=marker+needle.length+1,quote=code[end],state='code', depth=0
    while(end<code.length) {
      const c=code[end], n=code[end+1]
      if(state==='temp'){if(c==='\\')end++;else if(c==='`')state='code';end++;continue}
      if(state==='quote'){if(c==='\\')end++;else if(c===quote)state='code';end++;continue}
      if(state==='code'){
        if(c==='`'){state='temp';end++;continue}
        if(c==='\''||c==='"'){state='quote';quote=c;end++;continue}
        if(c==='{'||c==='('||c==='[')depth++
        if(c==='}'||c===')'||c===']'){if(depth===0)break;depth--}
        if(c===','&&depth===0)break
      }
      end++
    }
    parts.push('export const '+name+'='+code.slice(marker+needle.length+1,end).trim())
  }
  await writeFile(new URL('../src/footer-assets.js', import.meta.url),parts.join('\n')+'\n')
}
