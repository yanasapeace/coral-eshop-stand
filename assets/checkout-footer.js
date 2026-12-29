/* ============================================================================
   CHECKOUT FOOTER — built fresh, to Figma "Checkout 2.0 (New)", frame 502:30429.

   The frame has two parts:
     · the footer's own surface — the logo and the copyright line, nothing else;
     · the bottom bar — Region & language on the left, the DSA mark on the right.

   The pages render this markup in their `.mp-foot` slot; the logo and the DSA mark
   inside it are the site's own vectors, copied from the footer component.
   "Region & language" opens the same widget the other Shop pages open: the shared
   region modal (`assets/footer-region-modal.html`) over the whole page.
   ========================================================================== */
(() => {
  const mount = document.getElementById('coFoot');
  if (!mount) return;
  const LOGO = document.getElementById('coFootLogo');
  const DSA = document.getElementById('coFootDsa');
  const copy = mount.querySelector('.coft__logo');
  const mark = mount.querySelector('.coft__dsa');
  if (LOGO && copy) copy.innerHTML = LOGO.innerHTML;
  if (DSA && mark) mark.innerHTML = DSA.innerHTML;

  /* the region widget is the page's modal, as on every other Shop page */
  const trigger = document.getElementById('coFootRegion');
  const modal = document.getElementById('regionModal');
  const modalFrame = document.getElementById('regionModalFrame');
  if (!trigger || !modal || !modalFrame) return;

  const open = () => {
    /* the widget keeps its own state: a fresh instance on every open */
    modalFrame.setAttribute('src', 'assets/footer-region-modal.html?t=' + Date.now());
    modal.hidden = false;
    modal.classList.remove('is-open', 'is-closing');
    void modal.offsetHeight;
    requestAnimationFrame(() => modal.classList.add('is-open'));
    document.body.classList.add('is-region-modal');
    trigger.focus?.();
  };
  let closeTimer = 0;
  const close = () => {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.classList.add('is-closing');
    document.body.classList.remove('is-region-modal');
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => { modal.classList.remove('is-closing'); modal.hidden = true; }, 180);
  };

  trigger.addEventListener('click', open);
  modal.addEventListener('click', e => { if (e.target.closest('[data-region-close]')) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('is-open')) close(); });
  /* the widget's own close button only hides the card: the page closes its layer */
  const watch = () => {
    const win = modalFrame.contentDocument?.querySelector('.lang-window');
    if (!win) return;
    const onHide = () => { if (win.hasAttribute('hidden')) close(); };
    new MutationObserver(onHide).observe(win, { attributes: true, attributeFilter: ['hidden'] });
    onHide();
  };
  modalFrame.addEventListener('load', watch);
})();
