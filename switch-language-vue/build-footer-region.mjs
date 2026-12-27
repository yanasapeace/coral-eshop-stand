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
// The footer's own component styles live in header.html's stylesheet (the stand's real
// footer). The SFC bundle does not carry them, which left the footer as bare links.
const escapeRe = v => v.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')
const host = await readFile(resolve(site, 'header.html'), 'utf8')
const ftStart = host.indexOf('.ft *{box-sizing:border-box}')
const ftBlock = ftStart < 0 ? '' : host.slice(host.lastIndexOf('<style', ftStart) + 7, host.indexOf('</style>', ftStart))
const ftRules = (ftBlock.match(/\.ft[a-zA-Z_-]?[^{}]*\{[^{}]*\}/g) || []).join('\n')
// The footer's rules read a few local aliases (--fg, --page-pad, …) and the C3 tokens
// they stand for; the SFC document has none of them. Taken from header.html itself.
const NEEDED = ['--c3-st-content-background-color-neutral-onsubtle','--c3-st-content-background-color-neutral-onsubtle-opacity',
  '--c3-st-content-background-color-neutral-subtle','--c3-st-content-background-color-neutral-subtle-opacity',
  '--c3-st-content-border-color-neutral-explicit','--c3-st-content-foreground-color-neutral-primary',
  '--c3-st-content-foreground-color-neutral-tetriary','--c3-st-content-foreground-color-neutral-tetriary-opacity',
  '--c3-st-content-foreground-color-primary-primary','--fg','--fg2','--white']
const decls = []
for (const name of NEEDED) {
  const m = ftBlock.match(new RegExp(escapeRe(name) + ':([^;}]+)[;}]'))
  if (m) decls.push(name + ':' + m[1].trim())
}
const ftTokens = decls.length ? ':root{' + decls.join(';') + '}' : ''
const safeInline = source => source.replace(/<\/script/gi, '<\\/$&').replace(/<!--/g, '\\x3c!--')
const modules = resolve(here, 'dist/footer')
await mkdir(modules, { recursive: true })
await writeFile(resolve(modules, 'footer-region.js'), script)
await writeFile(resolve(modules, 'footer-region.css'), styles)
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Region & Language — Footer</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5/400.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5/500.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5/600.css">\n
<style id="footer-region-button">/* The footer's contact controls are rendered as plain buttons here, so the browser
paints its default grey box and the focus ring, and the icons of the real footer are
missing. The button gets the footer's own look back, and the real C3 glyph masks taken
from header.html: location-globe for the trigger and mail-01 for the support row. */
.ft__contact{appearance:none;-webkit-appearance:none;background:transparent!important;background-image:none!important;
  border:0!important;border-radius:0;padding:0!important;margin:0;box-shadow:none!important;
  font-family:inherit;font-size:inherit;line-height:inherit;color:var(--fg);cursor:pointer;
  display:inline-flex;align-items:center;gap:8px;min-height:32px;text-decoration:none;
  transition:color .15s}
/* The real footer's hover: the tabs read like the links do, the contact rows keep their
   own ink (only the underlined link inside them changes). */
.ft a,.ft button{transition:color .15s}
.ft__link:hover,.ft__soc:hover,.ft__getapp:hover{color:rgba(var(--c3-st-content-foreground-color-primary-primary), 1)}
.ft__contact:hover{color:rgb(var(--c3-st-content-foreground-color-neutral-primary))}
.ft__contact:focus-visible{outline:2px solid currentColor;outline-offset:2px}
/* Icons are C3Icon: the glyph is a mask painted with the icon colour, at the size token
   the footer uses (md 24 px for the globe, sm 16 px for the mail). */
.ft__icon{display:inline-flex;flex:none;align-items:center;justify-content:center;
  width:var(--ft-icon-size,var(--c3-ot-dimension-250));height:var(--ft-icon-size,var(--c3-ot-dimension-250));
  color:rgb(var(--c3-st-content-foreground-color-neutral-primary))}
.ft__icon::before{content:"";display:block;width:100%;height:100%;background-color:currentColor;
  -webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-position:center;mask-position:center;
  -webkit-mask-size:contain;mask-size:contain;-webkit-mask-image:var(--ft-mask);mask-image:var(--ft-mask)}
.ft__icon--globe{--ft-icon-size:24px;--ft-mask:url("data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='location-globe'%3e%3cpath%20id='icon'%20d='M11.8394%202.59292C12.1396%202.12934%2012.0071%201.51018%2011.5435%201.20999C11.08%200.909803%2010.4608%201.04225%2010.1606%201.50583L11.8394%202.59292ZM10.1606%2022.4942C10.4608%2022.9577%2011.08%2023.0902%2011.5435%2022.79C12.0071%2022.4898%2012.1396%2021.8707%2011.8394%2021.4071L10.1606%2022.4942ZM13.8394%201.50583C13.5392%201.04225%2012.92%200.909803%2012.4565%201.20999C11.9929%201.51018%2011.8604%202.12934%2012.1606%202.59292L13.8394%201.50583ZM12.1606%2021.4071C11.8604%2021.8707%2011.9929%2022.4898%2012.4565%2022.79C12.92%2023.0902%2013.5392%2022.9577%2013.8394%2022.4942L12.1606%2021.4071ZM21%2012C21%2016.9706%2016.9706%2021%2012%2021V23C18.0751%2023%2023%2018.0751%2023%2012H21ZM12%2021C7.02944%2021%203%2016.9706%203%2012H1C1%2018.0751%205.92487%2023%2012%2023V21ZM3%2012C3%207.02944%207.02944%203%2012%203V1C5.92487%201%201%205.92487%201%2012H3ZM12%203C16.9706%203%2021%207.02944%2021%2012H23C23%205.92487%2018.0751%201%2012%201V3ZM10.1606%201.50583C8.155%204.60306%207%208.1541%207%2012H9C9%208.56925%2010.0269%205.39193%2011.8394%202.59292L10.1606%201.50583ZM7%2012C7%2015.8459%208.155%2019.3969%2010.1606%2022.4942L11.8394%2021.4071C10.0269%2018.6081%209%2015.4307%209%2012H7ZM12.1606%202.59292C13.9731%205.39193%2015%208.56925%2015%2012H17C17%208.1541%2015.845%204.60306%2013.8394%201.50583L12.1606%202.59292ZM15%2012C15%2015.4308%2013.9731%2018.6081%2012.1606%2021.4071L13.8394%2022.4942C15.845%2019.3969%2017%2015.8459%2017%2012H15ZM2%2013H22V11H2V13Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e")}
.ft__icon--mail{--ft-icon-size:16px;--ft-mask:url("data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='mail-01'%3e%3cpath%20id='icon'%20d='M22%207V17C22%2017.3506%2021.9398%2017.6872%2021.8293%2018M22%207C22%205.34315%2020.6569%204%2019%204H5C3.34315%204%202%205.34315%202%207M22%207L14%2012.6M2%207V17C2%2017.3506%202.06015%2017.6872%202.17071%2018M2%207L10%2012.6M2.17071%2018C2.58254%2019.1652%203.69378%2020%205%2020H19C20.3062%2020%2021.4175%2019.1652%2021.8293%2018M2.17071%2018L10%2012.6M10%2012.6L11.4265%2013.5986C11.7709%2013.8396%2012.2291%2013.8396%2012.5735%2013.5986L14%2012.6M21.8293%2018L14%2012.6'%20stroke='black'%20stroke-width='2'/%3e%3c/g%3e%3c/svg%3e")}
</style>
<script>/* The glyphs belong to the controls, not to their text: the region trigger and the support
   address get the same masks the real footer uses. The other links keep their own markup. */
addEventListener('load',()=>{
  const put=(el,kind)=>{
    if(!el || el.querySelector('.ft__icon')) return;
    if(el.children.length) return;
    const i=document.createElement('span');i.className='ft__icon ft__icon--'+kind;i.setAttribute('aria-hidden','true');el.prepend(i);
  };
  const ensure=()=>{
    put(document.querySelector('button.ft__contact'),'globe');
    [...document.querySelectorAll('a.ft__contact')].forEach(a=>{
      if(/@/.test(a.textContent)) put(a,'mail');
    });
  };
  new MutationObserver(ensure).observe(document.body,{childList:true,subtree:true});
  ensure();
});</script>
<style id="region-language-styles">${styles}</style><style id="footer-form-fix">{/* C3Input inside this bundle lacks the layout its component sets: the body is a bare
   inline span, so the field had no box. Only the layout is given back here — the surface,
   the 2 px frame, the insets and the placeholder come from the design system. */
.ft__form{display:flex;align-items:center;gap:8px;max-width:428px}
.ft__email{flex:1 1 auto;min-width:0;position:relative;display:block;height:44px;
  --c3-field-sys-left:12px;--c3-field-sys-right:12px;--c3-field-sys-title:12px;--c3-field-borderRadius:6px}
.ft__email .c3-field__body{display:block;position:relative;width:100%;height:100%}
.ft__email .c3-field__body__input{display:block;width:100%;height:100%;box-sizing:border-box;padding:11px 12px;
  border:0;background:transparent;color:rgb(var(--c3-st-content-foreground-color-neutral-primary));
  font:400 16px/22px var(--c3-ot-typography-fontFamily-base),sans-serif;letter-spacing:-.224px}
.ft__email .c3-field__body__input::placeholder{color:rgb(var(--c3-st-content-foreground-color-neutral-tetriary));opacity:1}
.ft__email .c3-field__body__input:focus{outline:none}
.ft__email .c3-field__body__border{position:absolute;inset:0;box-sizing:border-box;pointer-events:none;border-radius:6px;
  border-right:2px solid rgb(var(--c3-field-borderColor));border-bottom:2px solid rgb(var(--c3-field-borderColor));
  border-left:2px solid rgb(var(--c3-field-borderColor))}
/* The upper edge of the classic field is drawn by the title row, not by the border span. */
.ft__email::before{content:"";position:absolute;inset-inline:0;top:0;height:2px;box-sizing:border-box;
  border-top:2px solid rgb(var(--c3-field-borderColor));border-radius:6px 6px 0 0;pointer-events:none}
.ft__email:focus-within .c3-field__body__border,
.ft__email:focus-within::before{border-color:rgb(var(--c3-st-content-foreground-color-primary-primary))}
</style>

<style id="footer-hover-ink">{/* The real footer's hover: the contact rows keep the body ink (the striped colour only
belongs to nothing here), so the trigger does not wash out under the pointer. */}
</style>
<style id="footer-hover-solid">{/* The hover ink is one solid colour in the original footer: the published footer
   bundle splits the token into a colour plus an opacity, which washed the hovered link out
   to a 40% grey. Here it is the same slate the original paints. */}
.ft__link:hover,.ft__soc:hover,.ft__getapp:hover,
.ft__contact:hover,.ft__join:hover{color:rgb(var(--c3-st-content-foreground-color-neutral-tetriary))!important}
/* The fine print is the same solid tertiary grey in the original, not its 40% opacity. */
.ft__copy,.ft__data,.ft__note{color:rgb(var(--c3-st-content-foreground-color-neutral-tetriary))!important}
</style>
<style id="page-clip">{/* The footer document is embedded in a page that owns the scroll: its own body must not
   paint the page's background for a full viewport, otherwise the white below the footer and
   the chip it carried stay visible under it. Only the footer itself paints. */}
html,body{background:transparent !important;min-height:0 !important;height:auto !important;margin:0}
</style>
<script>/* The published footer bundle mounts its C3Input into .ft__form but renders nothing there.
   Until the component is fixed in the bundle, the slot is filled with the same field markup
   the footer uses: the classic C3 field, the Send button, and the same classes. */
addEventListener('load',()=>{
  const build=()=>{
    const holder=document.querySelector('.ft__news .ft__form');
    if(!holder || holder.querySelector('.ft__email')) return;
    const field=document.createElement('div');
    field.className='c3-field c3-field--classic c3-field--size--md c3-input__field ft__email';
    field.setAttribute('aria-label','Your email');
    const body=document.createElement('span');body.className='c3-field__body';
    const input=document.createElement('input');
    input.type='email';input.name='email';input.className='c3-field__body__input';
    input.placeholder='Your email';input.autocomplete='email';input.inputMode='email';
    input.spellcheck=false;input.required=true;input.setAttribute('aria-label','Your email');
    const border=document.createElement('span');border.className='c3-field__body__border';
    body.append(input,border);field.append(body);
    const send=document.createElement('button');
    send.type='submit';send.className='c3-button c3-button--roundedFull c3-button--size--md c3-button--primary ft__send';
    send.innerHTML='<span class="c3-button__label">Send</span>';
    holder.append(field,send);
    const form=holder.closest('form');
    form.addEventListener('submit',event=>event.preventDefault());
  };
  build();
  new MutationObserver(build).observe(document.body,{childList:true,subtree:true});
});</script>
<style id="footer-region-layer">${shared.replace(/<\/style/gi, '<\\/style')}</style>
<!-- The footer document is the trigger only; the selector is the page's modal. Should the
     in-frame copy ever open, it is kept out of the way instead of drawing a second dialog. -->
<style id="footer-modal-suppress">.region-footer-layer{display:none !important}</style>
<style id="footer-ft-styles">${ftTokens}
${ftRules}</style>
<!-- The footer shares the page's gutter scale: the host page passes --footer-page-pad. -->
<style id="footer-page-pad">html{--page-pad:var(--footer-page-pad, 100px)}</style></head>
<body><div id="app"></div><script type="module">${safeInline(script)}</script></body></html>`
await mkdir(resolve(here, 'stand-slot'), { recursive: true })
await writeFile(resolve(here, 'stand-slot/footer-region.html'), html)
await writeFile(resolve(site, 'footer-region.html'), html)
console.log(`footer-region.html — ${(html.length / 1024).toFixed(0)} KB`)
// The footer is the trigger, not the host: the page mounts the selector as its own modal.
// So the region app inside the footer starts closed and tells the page to open it, while
// the page's `footer-region-modal.html` (same build, `?modal=1`) renders the open
// selector. Without this the footer's own copy opens under the page's layer.
const regionEntry = resolve(here, 'src/footer-region-entry.js')
const regionOpen = regionEntry + '?modal'
await build({
  root: here, configFile: false, logLevel: 'warn', base: './',
  plugins: [uiC3VitePlugin(), vue(), {
    name: 'footer-modal-styles', generateBundle: { order: 'post', handler(_, bundle) {
      for (const asset of Object.values(bundle)) if (asset.fileName.endsWith('.css')) {
        asset.source = String(asset.source).replace(/^\uFEFF/, '').replace(/<\/style/gi, '\\3c/style')
      }
    } },
  }],
  define: { 'import.meta.env.VITE_FOOTER_MODAL': JSON.stringify(true) },
  build: { outDir: resolve(buildDir, 'modal'), minify: false, cssCodeSplit: false, emptyOutDir: true,
    rollupOptions: { input: regionOpen, preserveEntrySignatures: 'strict',
      output: { inlineDynamicImports: true, entryFileNames: 'footer-region.js', assetFileNames: 'footer-region.css' } } },
})
const modalScript = await readFile(resolve(buildDir, 'modal/footer-region.js'), 'utf8')
const modalStyles = await readFile(resolve(buildDir, 'modal/footer-region.css'), 'utf8')
const safeModal = source => source.replace(/<\/script/gi, '<\\/$&').replace(/<!--/g, '\\x3c!--')
const modalHtml = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Region & Language — Modal</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5/400.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5/500.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5/600.css">\n<style id="c3-icon-font">/* The C3 icons in this bundle are Material Symbols ligatures; the font is served from the\nsite itself (assets/fonts), not from the Google CDN, so the glyphs always render. */\n@font-face{font-family:'Material Symbols Outlined';font-style:normal;font-weight:100 700;font-display:block;src:url('fonts/material-symbols-outlined.woff2') format('woff2')}\n.c3-image.material-symbols-outlined{font-family:'Material Symbols Outlined';font-weight:normal;font-style:normal;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:'liga';font-feature-settings:'liga';-webkit-font-smoothing:antialiased}</style>
<style id="region-language-styles">${modalStyles}</style><style id="c3-icon-close">/* C3 names its glyphs in code words while the icon font carries the official ligatures. The\nclose button is drawn from its own path so it never depends on that mapping. */\n:root{--c3-glyph-close:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 -960 960 960'%3E%3Cpath d='m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z'/%3E%3C/svg%3E")}\n.lang-window__desktop-header .c3-button__icon .c3-icon__icon{font-size:0;color:transparent;background-color:rgb(var(--c3-st-content-foreground-color-neutral-primary))!important;background-repeat:no-repeat;background-position:center;background-size:22px 22px;width:24px;height:24px;-webkit-mask-image:var(--c3-glyph-close);mask-image:var(--c3-glyph-close);-webkit-mask-size:22px 22px;mask-size:22px 22px;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-position:center;mask-position:center}</style>
<style id="chips-consistent">{/* Language chips share one width: the chosen language's chip is the same size as its\nneighbours, so the row never re-flows between languages and every chip is hit-testable. */}\n.region-options__choices > button.region-options__choice{inline-size:72px !important;min-inline-size:72px;flex:0 0 72px;box-sizing:border-box;pointer-events:auto}\n.region-options{pointer-events:auto;gap:8px}\n.region-options__choices{display:flex;gap:8px;flex-wrap:nowrap}\n.region-options__choices > button.region-options__choice[class]{overflow:visible;position:relative;z-index:1}\n.region-options__choices > button.region-options__choice[class] .c3-chip__label{pointer-events:none;display:inline-flex;align-items:center;justify-content:center;inline-size:100%;min-inline-size:0}</style>
<style id="chip-labels">
.region-options__choices > .region-options__choice[data-lang-code="es"]{--chip-measure-width:72px}
</style>
<script>
addEventListener("load",()=>{
  const CODES={es:"Esp",en:"Eng",ru:"Рус",de:"Deu",fr:"Fra",it:"Ita",pt:"Por",pl:"Pol",nl:"Ned",cs:"Ces"};
  const fix=()=>document.querySelectorAll(".region-options__choice").forEach(b=>{
    const l=b.querySelector(".c3-chip__label"); const code=b.getAttribute("data-lang-code");
    if(!l||!code||l.dataset.code===code) return;
    l.textContent=CODES[code]||code.toUpperCase(); l.dataset.code=code;
  });
  new MutationObserver(fix).observe(document.body,{childList:true,subtree:true}); fix();
});
</script>
<script>
/* The chips are real buttons, but their own click handler is lost in this standalone build and
the C3 label span sits above the button box. So the document reads the click itself: the
language code comes from the chip (data-lang-code), the country from its row (data-value),
and the choice is handed to the app through the bridge it exposes on the window. */
addEventListener('load',()=>{
  document.addEventListener('click',(event)=>{
    const chip=event.target.closest && event.target.closest('.region-options__choice');
    if(!chip) return;
    const row=chip.closest('[data-value]');
    const code=chip.getAttribute('data-lang-code');
    if(!row || !code) return;
    const pick=window.__footerRegionPick;
    if(typeof pick!=='function') return;
    /* One pick per gesture: the label's click would otherwise arrive here a second time. */
    if(chip.__pickedAt && Date.now()-chip.__pickedAt < 300) return;
    chip.__pickedAt=Date.now();
    event.preventDefault();
    try{ pick({ country: row.getAttribute('data-value'), language: code }); }catch(e){ window.__pickError=String(e) }
  }, true);
});
</script>
<script>/* The chips' own click handler never lands in this standalone build, so the overlay reads\nthe click from the button markup: the language code is on the chip (data-lang-code) and the\ncountry on its row. The selection is then dispatched as the same 'pick' event the component\nemits, which the host reading this document already handles. */\naddEventListener('load',()=>{\n  const choose=(event)=>{\n    const chip=event.target.closest && event.target.closest('.region-options__choice');\n    if(!chip) return;\n    const row=chip.closest('[data-value]');\n    const code=chip.getAttribute('data-lang-code');\n    if(!row || !code) return;\n    const el=chip.closest('.lang-window') || document;\n    window.__clickSeen=(window.__clickSeen||0)+1;try{window.__footerRegionPick({country:row.getAttribute('data-value'),language:code})}catch(e){window.__pickError=String(e)}\n  };\n  document.addEventListener('click',choose);\n});</script>
<style id="tabs-bleed">{/* The C3 tab strip is a "bleed" scroller: it draws its own 8 px gutter through\n--c3-horizontalScroll-marginBleedX, which no padding rule can clear. In the overlay that\nvariable is zero, so the first tab starts on the same line as the title. */}\n.lang-window__tabs,.lang-window__tabs .c3-horizontalScroll{--c3-horizontalScroll-marginBleedX:0px;--c3-horizontalScroll-sys-bleed:0px}\n</style>
<style id="chip-neutral">{/* A chosen or hovered language chip carries no colour of its own: its C3 palette\nturned pink on the selected state. Outline and label stay neutral, the label simply goes\nto the primary ink for the chosen one, like the rest of the C3 neutral UI. */}\n.region-options__choice,\n.region-options__choice:hover,\n.region-options__choice.c3-chip--selected,\n.region-options__choice.c3-chip--selected:hover,\n.region-options__choice[aria-pressed="true"],\n.region-options__choice[data-region-locked="true"]{\n  background-color:transparent !important;\n  background-image:none !important;\n  --sys-palette:var(--c3-st-content-foreground-color-neutral-primary);\n  --sys-palette-background:var(--c3-st-content-background-color-default-solid-normal);\n  --sys-palette-background-opacity:1;\n  --sys-border:var(--c3-st-content-border-color-neutral-onsubtle);\n  --sys-border-opacity:1;\n  color:rgb(var(--c3-st-content-foreground-color-neutral-primary)) !important;\n}\n.region-options__choice.c3-chip--selected .c3-chip__label,\n.region-options__choice[aria-pressed="true"] .c3-chip__label{color:rgb(var(--c3-st-content-foreground-color-neutral-primary)) !important}\n.region-options__choice:hover,.region-options__choice.c3-chip--selected,.region-options__choice[aria-pressed="true"]{border-color:rgba(var(--c3-st-content-foreground-color-neutral-primary), .32) !important}</style>

<style id="footer-modal-host">html,body{margin:0;height:100%;background:transparent;overflow:hidden}
/* Full-screen overlay: the widget is the whole surface, not a card sitting in the middle
   of it. Every wrapper in the chain is stretched, so the country grid uses the full width
   and the content flows from the top edge instead of a centred block. */
html,body{margin:0;height:100%}
html,body,#app{background:rgb(var(--c3-st-content-background-color-default-solid-normal,255 255 255))}
#app{min-height:100vh}
.lang-window{
  inline-size:100vw;
  block-size:100dvh;
  min-block-size:100dvh;
  max-block-size:100dvh;
  max-block-size:none;
  margin:0;
  border-radius:0;
  box-shadow:none;
  overflow:auto;
  background:rgb(var(--c3-st-content-background-color-default-solid-normal,255 255 255));
  align-items:stretch;
  justify-items:stretch;
}
.lang-window .lang-window__body{
  inline-size:100%;
  max-inline-size:none;
  min-block-size:calc(100dvh - 32px);
  box-sizing:border-box;
  /* The card layout pads the body for its frame; the full-screen overlay keeps only a
     page-scale inset (the same 100 px the sections use) and uses the rest of the width. */
  padding:32px var(--page-pad, 100px) 48px;
  gap:32px;
}
/* The component centres the tab strip and the country grid in a 1208 px content box, which
   left the empty right column. In the overlay both take the full body width. */
/* The body is a flex column, and its children (the tab strip, the country grid) were
   sized by their content and aligned to the start; in the overlay they take the whole
   width so the grid uses every column instead of leaving the right side empty. */
.lang-window .lang-window__body > *{align-self:stretch;inline-size:100%;max-inline-size:none;box-sizing:border-box}
.lang-window .lang-window__tabs{padding-inline:0}
.lang-window .lang-window__tabs > *{inline-size:100%;max-inline-size:none}
/* A 3 × 16 grid in a 1440-wide panel left a whole empty column on the right; the full
   overlay fills its width instead: as many equal columns as the width allows. */
.lang-window .lang-window__countries{inline-size:100%;max-inline-size:none;align-content:start;justify-self:stretch;grid-column:1 / -1;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));grid-template-rows:none;grid-auto-flow:row;column-gap:24px;row-gap:8px;
  /* The component pins each row to a column by :nth-child, which in a full-width overlay
     let only the first four columns take items. The overlay lets the rows flow. */
  grid-auto-columns:minmax(0,1fr);column-gap:var(--c3-st-global-distance-space-inline-6xl);row-gap:0}
.lang-window .c3-horizontalScroll{inline-size:100%;max-inline-size:none}
.lang-window__countries--grid > li{grid-column:auto !important;grid-row:auto !important;inline-size:auto !important;justify-self:stretch}
/* Decisive: the overlay ignores the card's content-sized inner width. Every level below the
   dialog takes the full body width, so nothing is centred in a 1208 px column. */
/* The bare-variant body drops its own padding so the content can use the full width; every
   child then takes the whole line, which also lets the content queries see the real width. */
.lang-window--bare .lang-window__tabs{padding-inline:0 !important}
.lang-window--bare .lang-window__body{padding:64px 120px 120px !important;gap:24px !important;box-sizing:border-box}
/* The title sits 24 px closer to the tab strip than the body's own gap. */
.lang-window--bare .lang-window__title{margin-block-end:16px !important}
/* One left line for the whole overlay: the title, the first tab and the country names all
start where the body's padding puts them. The tab strip carried 8 px of its own inset, and
every country row 16 px, which is why those three columns were staggered. */
/* The cell keeps NO inline padding: the country name starts on the shared left line. What
   a padded cell would give — air on the left and the 1 px frame of the current country — is
   drawn by an absolutely positioned layer that does not take part in the layout.
   ::before is the 16 px inset quad of the cell, ::after is the frame of the current one. */
.lang-window--bare .lang-window__countries > li.c3-listItem{padding-inline-start:0 !important;position:relative}
.lang-window--bare .lang-window__countries > li.c3-listItem::before{
  content:"";position:absolute;inset:0;border-radius:var(--c3-st-selectable-borderRadius-size-md);
  pointer-events:none;
}
.lang-window--bare .lang-window__countries > li.c3-listItem[data-state='current']::before{
  border:1px solid rgb(var(--c3-st-content-foreground-color-primary-primary));box-sizing:border-box;
}
/* The frame breathes: 12 px further left than the cell, so a padded-looking box does not
   touch the text line. */
.lang-window--bare .lang-window__countries > li.c3-listItem[data-state='current']::before,
.lang-window--bare .lang-window__countries > li.c3-listItem[data-state='hover']::before{
  inset-inline-start:-12px;
}
.lang-window--bare .lang-window__countries > li.c3-listItem[data-state='hover']::before{
  border:1px solid rgb(var(--c3-st-content-border-color-neutral-onsubtle));box-sizing:border-box;
}
.lang-window--bare .lang-window__countries > li.c3-listItem[data-state='current'],
.lang-window--bare .lang-window__countries > li.c3-listItem[data-state='hover']{box-shadow:none !important}
/* The chips sit 16 px inside the frame; the name itself starts on the shared left line. */
.lang-window--bare .lang-window__countries > li.c3-listItem > .region-options{margin-inline-end:16px}
.lang-window--bare .lang-window__tabs,
.lang-window--bare .lang-window__tabs *,
.lang-window--bare .lang-window__tabs > .c3-horizontalScroll{padding-inline-start:0 !important}
/* The strip is a C3 "bleed" scroller: its own inline inset comes from padding-inline-start
   of the scroller itself, which the component sets above our reset. Zeroing the block the
   tab strip is drawn in is what actually moves the first tab onto the left line. */
.lang-window--bare .lang-window__tabs[class]{padding:0 0 0 0 !important;margin-inline:0 !important}
.lang-window--bare .lang-window__tabs[class] > *{padding-inline-start:0 !important}

.lang-window .lang-window__body > *{inline-size:100% !important;max-inline-size:none !important;margin-inline:0 !important;align-self:stretch !important;flex:none 0 auto}
.lang-window .lang-window__tabs,.lang-window .lang-window__tabs>.c3-horizontalScroll{inline-size:100% !important;max-inline-size:none !important;margin-inline:0 !important;padding-inline:0 !important}
.lang-window .lang-window__countries{inline-size:100% !important;max-inline-size:none !important;margin:0 !important}
:root{--page-pad:100px}</style></head>
<body><div id="app"></div><script type="module">${safeModal(modalScript)}</script></body></html>`
await writeFile(resolve(site, 'assets/footer-region-modal.html'), modalHtml)
console.log(`footer-region-modal.html — ${(modalHtml.length / 1024).toFixed(0)} KB`)

