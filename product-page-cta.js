import '../product-cta.js';
const css = document.createElement('style');
css.dataset.component = 'product-cta-floating';
css.textContent = "\n.product-cta-dock {\n  --product-cta-bar: 0px;\n  position: fixed;\n  inset-block-start: var(--product-cta-bar);\n  inset-inline: 0;\n  z-index: 19;\n  padding-inline: var(--page-pad);\n  pointer-events: none;\n  display: none;\n}\n.product-cta-dock.is-visible[data-cta-state=\"shown\"] { display: block; }\n.product-cta-dock > product-cta {\n  pointer-events: auto;\n  box-shadow: 0 4px 8px rgb(4 8 13 / .08);\n}\n@media (prefers-reduced-motion: reduce) {\n  .product-cta-dock { transition: none; }\n}\n";
document.head.append(css);

/* The product hero button is the trigger. The bar is only a consumer of the real
   product's CTA event; do not react to buttons in other cards or add-to-cart hints. */
(() => {
  const hero = document.getElementById('ppTop');
  if (!hero) return;
  const dock = document.createElement('div');
  dock.className = 'product-cta-dock';
  dock.setAttribute('aria-label', 'Product bar');
  const bar = document.createElement('product-cta');
  dock.append(bar);
  document.body.append(dock);

  const productName = () => hero.querySelector('.ptop__title')?.textContent.trim() || 'Current product';
  const syncName = () => bar.setAttribute('name', productName());
  const trigger = () => [...hero.querySelectorAll('button, a.c3-button')].find(el =>
    el.matches('[data-pm-act="cart"], [data-ptop-add]') || el.textContent.replace(/\s+/g, ' ').trim() === 'Add to cart');
  let requested = false;
  let rectsDirty = true;

  // Follow the visible bottom of the real header even while its top strip animates.
  // Panel/ecommerce logic stays with the header itself.
  const headerSlot = document.querySelector('.mp-head');
  function syncHeader() {
    const hd = headerSlot?.querySelector('iframe')?.contentDocument?.querySelector('.hd');
    const closed = hd && !hd.matches('.is-searching, .is-menu');
    const bottom = closed ? hd.getBoundingClientRect().bottom : headerSlot.getBoundingClientRect().height;
    dock.style.setProperty('--product-cta-bar', `${Math.max(0, bottom)}px`);
  }

  // On wide screens the bar starts when the primary button passes above its new
  // position. On tablet the hero is taller; on narrow screens the button must leave
  // the viewport first so that the sticky CTA does not overlap the product title.
  function syncVisibility() {
    const button = trigger();
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const barH = dock.getBoundingClientRect().height;
    const mobile = innerWidth < 768;
    const headerOpen = headerSlot?.classList.contains('is-panel-open');
    const passLine = parseFloat(getComputedStyle(dock).top) + (mobile ? 0 : barH);
    const visible = !headerOpen && requested && (mobile ? rect.bottom <= 0 : rect.top <= passLine);
    // Native hidden styling would lose keyboard focus on scroll. Remove the control
    // from the tab order instead when the scroll threshold puts the bar away.
    bar.inert = !visible;
    dock.classList.toggle('is-visible', visible);
    dock.dataset.ctaState = visible ? 'shown' : 'hidden';
  }

  let scheduled = false;
  const update = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      if (rectsDirty) { syncName(); rectsDirty = false; }
      syncHeader();
      syncVisibility();
    });
  };
  const schedule = update;
  const onScroll = schedule;
  const onProductEvent = event => {
    if (event.type === 'product-cta-action') bar.action = event.detail.action;
    // The shadow DOM hides the public C3 button from this document. Forward actual
    // clicks as the native C3 button of the same type, so the page owns the behaviour.
    if (event.type === 'product-cta-action' && event.detail.originalEvent?.isTrusted) {
      const hint = document.createElement('button');
      hint.type = 'button';
      hint.hidden = true;
      hint.dataset.pmAct = event.detail.action === 'register' ? 'register' : 'cart';
      dock.appendChild(hint);
      hint.click();
      hint.remove();
    }
  };
  const onHeaderMessage = event => {
    if (event.source !== headerSlot?.querySelector('iframe')?.contentWindow || event.data?.type !== 'header:size') return;
    schedule();
  };

  hero.addEventListener('click', event => {
    const button = event.target.closest?.('button, a.c3-button');
    if (!button || button !== trigger()) return;
    requested = true;
    schedule();
  });
  addEventListener('product-cta-action', onProductEvent);
  bar.addEventListener('product-cta-action', onProductEvent);
  const passive = { passive: true };
  addEventListener('resize', update, passive);
  addEventListener('scroll', onScroll, passive);
  addEventListener('message', onHeaderMessage);
  // When the parent reruns page-header's shared sizing, reflect it in the bar too.
  if (headerSlot) {
    const old = window.PAGE_HEADER?.onSize;
    window.PAGE_HEADER = { ...(window.PAGE_HEADER || {}), onSize: (...args) => { old?.(...args); update(); } };
  }
  const observer = new MutationObserver(() => {
    syncHeader();
    rectsDirty = true;
    schedule();
  });
  // Only the product title drives this observer. The bar visibility is set by scroll,
  // primary click and real header size changes, so its own updates never loop here.
  const productObserver = new MutationObserver(() => { if (hero.querySelector('.ptop__title')?.textContent.trim() !== bar.getAttribute('name')) { syncName(); schedule(); } });
  productObserver.observe(hero, { subtree: true, childList: true, characterData: true });
  update();
})();
