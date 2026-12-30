/* Banner Map — the Rich components block, using a real Google Maps embed.
 * Controls surrounding the map are not recreated: the legend is our own content
 * and the map's native zoom, search and navigation chrome is left out by the
 * public embed view. Google attribution is intentionally not covered. */
(function(){
  'use strict';
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function render(o={}){
    const src=o.src||'https://www.google.com/maps?q=Russia&z=3&output=embed';
    const title=o.title||'Our offices';
    const text=o.text||'B-Luron helps to nourish and rejuvenate cartilage tissue while promoting the natural production of synovial fluid.';
    const href=o.href||'https://www.google.com/maps/search/Coral+Club+offices/';
    return `<section class="banner-map" aria-label="${esc(title)}">
      <div class="banner-map__map">
        <iframe title="Coral Club offices — Google Map" src="${esc(src)}" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>
        <div class="banner-map__legend" aria-label="Office types">
          <span><i class="banner-map__dot"></i>Company</span>
          <span><i class="banner-map__dot banner-map__dot--distributor"></i>Distributor</span>
          <span><i class="banner-map__dot banner-map__dot--partner"></i>Partner</span>
        </div>
      </div>
      <div class="banner-map__content">
        <div class="banner-map__copy"><h2 class="banner-map__title">${esc(title)}</h2><p class="banner-map__text">${esc(text)}</p></div>
        <a class="banner-map__link" href="${esc(href)}" target="_blank" rel="noopener noreferrer">Full map</a>
      </div>
    </section>`;
  }
  function mount(root,o){if(typeof root==='string')root=document.querySelector(root);if(root)root.innerHTML=render(o);return root;}
  window.BannerMap={render,mount};
})();
