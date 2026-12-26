(async()=>{
 const host=document.querySelector('#mpAnyDetox');const isolate=3;
 let list=[...document.styleSheets].flatMap(sh=>{try{return [...sh.cssRules]}catch{return []}});const all=(list.flatMap(x=>x.cssRules?[...x.cssRules]:[x])).filter(x=>x.selectorText&&x.style);
 const it=host.querySelector('.sec-items'),se=host.querySelector('.sec');
 const matched=all.filter(x=>x.style.gridTemplateColumns || x.style.gridAutoFlow || x.style.gap || x.style.display==='grid');
 const overrides=[];for(const rule of matched){if(!it.matches(rule.selectorText))continue;for(const p of ['grid-template-columns','grid-auto-flow','gap','overflow-x']){if(rule.style.getPropertyValue(p)) overrides.push([p,rule.style.getPropertyValue(p),rule.style.getPropertyPriority(p),rule.selectorText.slice(0,140)]);}}
 const recorded=[];const watch=()=>{let k=performance.now();const data=[it.style.cssText,getComputedStyle(it).gridTemplateColumns,se.style.cssText]; if(!recorded.length||JSON.stringify(recorded.at(-1).data)!==JSON.stringify(data))recorded.push({t:Math.round(k),data});if(recorded.length<20)requestAnimationFrame(watch)};requestAnimationFrame(watch);
 await new Promise(r=>setTimeout(r,500));window.scrollTo(0,getComputedStyle).catch?.(null);
 const dummy=document.createElement('style');dummy.textContent=['#mpAnyDetox .sec-items{grid-template-columns:repeat(4,minmax(0,1fr))!important;grid-auto-flow:row!important;gap:24px!important;overflow:visible!important}','#mpAnyDetox .sec[data-content=four-cols] .sec-items{grid-auto-flow:row!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;grid-auto-columns:auto!important;gap:24px!important;overflow-x:visible!important;margin:0!important;padding:0!important}', '#mpAnyDetox .sec-items > .sec-col{min-width:0;width:auto!important;padding:0!important}'].join('\n');document.head.append(dummy);
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const st=getComputedStyle(it),rects=[...it.children].map(x=>{let b=x.getBoundingClientRect();return [Math.round(b.width*100)/100,b.top]});return JSON.stringify({viewport:innerWidth,state:recorded,matched:overrides.map(x=>x),forced:[st.gridTemplateColumns,st.gridAutoFlow,st.columnGap,st.overflowX,rects.slice(0,4),it.scrollWidth,it.clientWidth]});
})()
