/* ============================================================
   ACTION SHEET — the phone's bottom sheet (Figma 10169:43045).

   A stand component, because the design system does not ship one: Storybook carries
   "ActionSheet" docs, but there is no `C3ActionSheet` variant with a grabber, a header and
   a confirm row — the package's own is the bare window. The design system's rule for that
   case is to build the component to the mockup and keep it on the stand, which is what
   this is.

   The sheet's parts are the SYSTEM's components — the surface and the scrim are `C3Window`
   (through `C3ActionSheet`), the rows are `C3Cell`, the button is `C3Button`. What this
   module owns is the composition and the measurements off the mockup:
     sheet     375 wide, sliding up from the viewport's bottom edge
     grabber   48 x 4, radius 4, grey
     header    title 18, close button
     row       56 tall, one hairline between rows and none after the last
     button    full width, 48 tall

   It needs Vue, because the parts are Vue components: the markup below is what the Vue
   build in ../sort-vue renders. A page that only has the plain-JavaScript stand can still
   read the composition here.

   Contract
   --------
   ActionSheet.render({ id, title, options, value, applyLabel })
     → the mount point's markup (an empty host carrying the data)
   ActionSheet.bind(host, { onChange })
     → mounts the Vue control into `host`; `onChange(id)` fires on Apply
   ============================================================ */
let ActionSheet;
ActionSheet = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  /* ---------- the mount point ----------
     The sheet itself is Vue: its parts are components, and re-drawing them as plain
     markup would be the copy that drifts. So the renderer emits the host the Vue build
     looks for and hands it the data — the same shape the catalog page uses, so the page
     and the stand show one component and not two look-alikes. */
  function render(o = {}){
    const opts = o.options || [];
    const id = o.id || ('as-' + Math.random().toString(36).slice(2, 8));
    return `<span class="asMount" id="${esc(id)}" data-ch-sort-mount`
      + ` data-sort-label="${esc(o.title || 'Sort by')}"`
      + ` data-sort-value="${esc(o.value || (opts[0] && opts[0].id) || '')}"`
      + ` data-sort-options="${esc(JSON.stringify(opts))}"`
      + ` data-sort-presentation="sheet"`
      + (o.width ? ` data-sort-width="${esc(o.width)}"` : '')
      + ` data-sort-title="${esc(o.title || 'Sort by')}"`
      + ` data-sort-apply="${esc(o.applyLabel || 'Apply')}"></span>`;
  }

  /* ---------- bind ----------
     The Vue build finds `[data-ch-sort-mount]` on load and mounts into it. A stand view
     renders its markup after that script has run, so the host would be missed — the
     module re-announces the slot and the build picks it up. */
  function bind(host, o = {}){
    if (!host) return;
    if (typeof o.onChange === 'function') {
      document.addEventListener('catalog:sort', e => o.onChange(e.detail && e.detail.id));
    }
    if (window.CoralActionSheet && typeof window.CoralActionSheet.mount === 'function') {
      window.CoralActionSheet.mount(host);
    }
  }

  return { render, bind, esc };
})();
if (typeof window !== 'undefined') window.ActionSheet = ActionSheet;
