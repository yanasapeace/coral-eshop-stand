/* Stand-only controls. The state belongs to the view; modes invoke the shared renderer. */
(() => {
 const V = document.getElementById('view-product-desc');
 if (!V) return;
 const panel = document.getElementById('pdControls');
 if (!panel) return;
 const buttons = () => [...(panel?.querySelectorAll('button') || [])];
 const sync = () => buttons().forEach(button => {
  const value = V.__st?.[button.parentElement.dataset.ctl];
  button.setAttribute('aria-pressed', String(value === (button.dataset.v === 'true' ? true : button.dataset.v === 'false' ? false : button.dataset.v)));
 });

 V.addEventListener('product-description:rendered', sync);
})();
