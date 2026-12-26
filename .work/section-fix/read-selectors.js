(()=>{
 const r=document.querySelector('#mpAnyDetox .sec-items');
 const list=[...document.styleSheets].flatMap(sh=>{try{return [...sh.cssRules]}catch{return []}});
 const rules=list.filter(x=>[...x.cssRules??[]].some(y=>y.style && y.style.cssText.includes('column-flow')) || x.selectorText?.includes('#mpAnyDetox') || x.cssText.includes('is-product-grid'));
 return JSON.stringify({rules:rules.flatMap(x=>x.cssRules?[...x.cssRules].filter(y=>y.cssText.includes('#mpAnyDetox')||y.cssText.includes('is-product-grid')).map(y=>y.cssText.slice(0,260)):[x.cssText.slice(0,260)]),styles:r.getAttribute('style'),compute:getComputedStyle(r).gridAutoColumns,child:r.parentElement.outerHTML.slice(0,1000)});
})()
