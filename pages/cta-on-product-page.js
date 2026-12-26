// CTA Floating after the real header. The original component's children stay isolated
// from the stand's legacy reset; no preview controls, iframes or per-scroll rewrites.
if (document.getElementById('ppTop')) {
  const host = document.createElement('section');
  const edges = document.createElement('style');
  edges.textContent = '.cta-on-product-page { border-top:1px solid transparent; border-bottom:1px solid transparent; } .cta-on-product-page[data-cta-state="shown"] { border-color:rgb(209, 216, 221); }';
  document.head.append(edges);
  host.className = 'cta-on-product-page';
  host.setAttribute('aria-label', 'Product actions');
  host.dataset.ctaState = 'hidden';
  host.style.cssText = 'display:none;top:105px;height:72px;padding:0 var(--page-pad);pointer-events:none';
  host.style.borderTopColor = 'transparent';
  host.style.borderBottomColor = 'transparent';
  const shadow = host.attachShadow({ mode: 'open' });
  shadow.innerHTML = `<style>
    :host { position:fixed; z-index:19; inset-inline:0; box-sizing:border-box; width:100%; height:72px; font-family: Inter, sans-serif; color: #39444c; background-color:rgb(var(--c3-st-content-background-color-info-surface)); border-top:1px solid var(--cta-edge-line, transparent); border-bottom:1px solid var(--cta-edge-line, transparent); box-shadow:none; }
    .row { display:flex; align-items:center; justify-content:space-between; gap:16px; box-sizing:border-box; width:100%; height:100%; padding:0; }
    .name { min-width:0; flex:1; margin:0; overflow-wrap:anywhere; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-family:Inter, sans-serif; font-size:20px; font-weight:600; line-height:28px; color:#39444c; }
    .buy { display:inline-flex; flex:none; align-items:center; justify-content:center; gap:4px; height:40px; min-width:130px; padding:0 18px; box-sizing:border-box; border:0; border-radius:100px; background:rgb(var(--c3-st-action-background-color-primary-solid-normal, 16, 79, 13)); color:#fff; font:500 14px/16px Inter, sans-serif; cursor:pointer; white-space:nowrap; }
    .buy:focus-visible { outline:2px solid #004c50; outline-offset:2px; }
    .buy svg { width:20px; height:20px; flex:none; }
    @media (max-width:1023px) { :host { padding-inline:32px; } }
    @media (max-width:767px) { :host { height:64px; padding-inline:16px; } .row { gap:8px; } .name { font-size:16px; line-height:24px; } .buy { padding:0 14px; min-width:120px; } }
    @media (max-width:420px) { :host { height:88px; padding-inline:16px; } .row { gap:8px; } .name { font-size:15px; line-height:20px; } .buy { padding:0 12px; min-width:100px; font-size:13px; } }
  </style><div class="row"><strong class="name">Collagen Promarine Tripeptides Glow from Within</strong><button class="buy" type="button" aria-label="Add to cart"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17H6l-1-4M4 2H2m2 0 3.235 14.116A2 2 0 0 0 9.186 18H18.236a2 2 0 0 0 1.929-1.474L22.62 7H5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.5" cy="21" r="1" fill="currentColor"/><circle cx="17.5" cy="21" r="1" fill="currentColor"/></svg><span>Add to cart</span></button></div>`;
  const name = shadow.querySelector('.name');
  const header = document.querySelector('.mp-head');
  header.after(host);
  host.addEventListener('click', event => {
    if (!shadow.querySelector('.buy').contains(event.target)) return;
    host.dispatchEvent(new CustomEvent('product-cta-action', { detail: { action: 'cart' }, bubbles: true }));
  });
  const setShadow = (frame, independent) => {
    if (!frame) return;
    // Keep the header's original shadow only while scrolling before the subheader.
    // Once the dock appears, both adjacent bars are flat; at the top neither has one.
    frame.style.setProperty('position', 'relative', 'important');
    frame.style.setProperty('box-shadow', independent ? '0 2px 8px rgba(4, 8, 13, .08), 0 2px 2px rgba(4, 8, 13, .08)' : 'none', 'important');
  };
  const update = () => {
    const frame = header.querySelector('iframe');
    const hd = frame?.contentDocument?.querySelector('.hd');
    // At the top of the page the subheader hides. When the bar is pinned, the
    // subheader is the bar's visible lower edge and already includes its own last row.
    const barBottom = hd ? Math.max(0, hd.getBoundingClientRect().bottom) : 105;
    const depth = Math.max(0, Math.round(barBottom - (window.visualViewport?.offsetTop || 0)));
    const headerHeight = header.getBoundingClientRect().height;
    const scrolled = window.scrollY > 1 && headerHeight > 0;
    host.style.borderTopColor = depth > 16 ? 'rgb(209, 216, 221)' : 'transparent';
    host.style.borderBottomColor = host.style.borderTopColor;
    const hero = document.getElementById('ppTop');
    const trigger = hero?.querySelector('[data-pm-act="cart"],[data-ptop-add]');
    if (!trigger) return;
    const text = hero.querySelector('.ptop__title')?.textContent.trim();
    if (text) name.textContent = text;
    const top = Math.round(barBottom + (window.visualViewport?.offsetTop || 0));
    host.style.top = top + 'px';
    host.style.height = window.innerWidth <= 420 ? '88px' : window.innerWidth <= 767 ? '64px' : '72px';
    const visible = trigger.getBoundingClientRect().top <= barBottom + host.offsetHeight;
    host.style.display = visible ? 'block' : 'none';
    setShadow(frame, scrolled && !visible && headerHeight > 0);
    const gutter = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--page-pad')) || 0;
    host.style.setProperty('--page-pad', gutter + 'px');
    host.style.pointerEvents = visible ? 'auto' : 'none';
    host.dataset.ctaState = visible ? 'shown' : 'hidden';
  };
  let queued = false;
  const queue = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; update(); }); };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue, { passive: true });
  setInterval(update, 300);
  [0, 120, 350].forEach(delay => setTimeout(update, delay));
  update();
}
