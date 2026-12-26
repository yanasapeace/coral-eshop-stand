(async()=>{
 await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const by=id=>document.getElementById(id).querySelector('.sec');const get=id=>{let s=by(id),h=s.querySelector('.c3-header__label');return {id,title:h?.textContent??null,slider:s.dataset.slider,aria:s.getAttribute('aria-label'),y:Math.round(s.getBoundingClientRect().top),h:Math.round(s.getBoundingClientRect().height),cards:s.querySelectorAll('.sec-items>.sec-col:not([hidden])').length}};const order=[...document.querySelectorAll('.sec-host')].map(m=>m.id).filter(id=>document.getElementById(id));return JSON.stringify({viewport:innerWidth,items:['ppProductsAction','ppAfterAction','ppAfterBestsellers','ppAfterBestsellersMore','ppProductsActionEnd'].map(get),order});
})()
