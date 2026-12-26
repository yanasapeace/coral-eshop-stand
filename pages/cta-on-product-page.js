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
  const bar = document.createElement('product-cta');
  bar.setAttribute('name', 'Collagen Promarine Tripeptides Glow from Within');
  const currentButton = () => shadow.querySelector('button.c3-button, button.product-cta__action');
  shadow.innerHTML = `<style>
    product-cta { display:block; min-width:0; flex:1; }
    @media (max-width:1023px) { :host { padding-inline:32px; } }
    @media (max-width:767px) { :host { height:64px; padding-inline:16px; } }
    @media (max-width:420px) { :host { height:88px; padding-inline:16px; } }
  </style>`;
  shadow.append(bar);
  globalThis.__ctaFloatingMount = bar;
  const header = document.querySelector('.mp-head');
  header.after(host);
  bar.addEventListener('product-cta-action', event => {
    host.dispatchEvent(new CustomEvent('product-cta-action', { detail: event.detail, bubbles: true }));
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
    if (text && text !== bar.getAttribute('name')) bar.setAttribute('name', text);
    const top = Math.round(barBottom + (window.visualViewport?.offsetTop || 0));
    host.style.top = top + 'px';
    host.style.height = window.innerWidth <= 420 ? '88px' : window.innerWidth <= 767 ? '64px' : '72px';
    // Use the CTA button's rendered height, not the 120px empty pre-mount host.
    const height = currentButton()?.getBoundingClientRect().height || 72;
    bar.style.height = height + 'px';
    const visible = trigger.getBoundingClientRect().top <= barBottom + height;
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
