(async()=>{
 const x=window.CoralSection,sl=x.PRESETS.products;
 const h=document.createElement('div');h.style.cssText='width:1440px';document.body.append(h);
 let orig=x.createSection; const r=orig(h,{title:'test',content:sl.content,groups:sl.groups,extra:sl.extra,slider:false,arrows:false,cols:0,groupOn:[true,true],colOn:[[true,true,true,true],[true,true,true,true]]});
 await new Promise(q=>requestAnimationFrame(()=>requestAnimationFrame(q)));
 const sec=h.querySelector('.sec'),it=sec.querySelector('.sec-items');
 const {host:hostBrace,host:hostCrunched,child:dummy}=sec,test=[...document.querySelectorAll('script')].map(s=>s.outerHTML.slice(0,140));
 const original=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML'); return JSON.stringify({r:!!r,sec: sec.matches('.sec'),child:it?.children.length,className:it?.className,props:Object.keys(it||{}).slice(0,20),text:original.get?original.get.call(it,undefined):'',v:sec.outerHTML.slice(0,210)});
})()
