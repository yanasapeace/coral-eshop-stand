/* ============================================================
   PAGE HEADER — the shared wiring for the embedded Shop header
   Loaded by every Shop page (main, catalog, product) instead of each re-declaring
   the same listener. The stand's own Page builder (`index.html`, the `#page` tab)
   is the reference: it is where this behaviour was worked out, and a page has to do
   the same three things with the component's `header:size` message.

   1. THE SLOT FOLLOWS THE BAR. `header.html` reports `base` — the bar's own height —
      and `h`, which is taller while a menu or the search panel is open. The slot is
      sized to `base`, so the page below starts right under the bar.

   2. AN OPEN MENU IS A FULL-SCREEN LAYER. When `h` exceeds `base`, the frame is
      stretched to the bottom of the viewport rather than to the panel's own height.
      Sizing it to `h` (which is all the pages used to do) left the scrim and the
      panel stopping where the frame did, so the page showed through underneath and
      the rest of the overlay was missing. This is the "overlay does not cover the
      whole height" bug.

   3. SCROLL HIDES THE BAR ON MOBILE, AND THE FRAME CANNOT KNOW IT. The component
      reads `window.scrollY` to decide whether to slide its top part away, but it
      lives in an iframe: its own `scrollY` is always 0 and it never sees the page
      scroll at all. The stand shadows the property on the frame's window and
      dispatches a `scroll` event there. Without this the mobile bar never hides —
      the "top part does not hide on scroll" bug.

   The shadow class is mirrored onto the slot as well: the component draws a shadow
   that falls outside the 105px frame and would be clipped by it.
   ============================================================ */
(() => {
  /* The catalog page names its slot `.cp-head`; the others use `.mp-head`. A page
     can also pass a callback to be told whenever the bar height changes, which the
     catalog's pinned chip row uses as its sticky offset. */
  const opts = window.PAGE_HEADER || {};
  const head = document.querySelector(opts.slot || '.mp-head');
  const frame = head && head.querySelector('iframe');
  if (!head || !frame) return;
  const onSize = typeof opts.onSize === 'function' ? opts.onSize : () => {};
  const onVisible = typeof opts.onVisible === 'function' ? opts.onVisible : onSize;

  /* How much of the bar is really on screen. The component animates its own transform
     when it hides the top part, so the slot keeps its full height while part of it is
     empty; a page that parks something directly under the header (the catalog's pinned
     chip row) has to offset by the visible height, not the slot's. Read from the live
     box rather than guessed from the scroll offset. */
  let lastVisible = null;
  function reportVisible(hd) {
    let visible = base;
    if (hd) {
      const r = hd.getBoundingClientRect();
      const box = head.getBoundingClientRect();
      visible = Math.max(0, Math.round(Math.min(r.bottom, box.bottom) - Math.max(r.top, box.top)));
      if (visible > base) visible = base;
    }
    if (visible === lastVisible) return;
    lastVisible = visible;
    onVisible(visible);
  }

  const BAR_MIN = 105;          // the bar's own minimum, before the component reports
  let base = BAR_MIN;           // the bar height, as last reported while CLOSED
  let slotH = BAR_MIN;          // what the slot reserves on the page (see applySize)
  let panelOpen = false;        // a menu or the search panel is showing
  let win = null;               // the frame's window, once bound
  let docTop = null;            // the slot's document coordinate, captured while unparked

  /* ---------- 1 & 2: sizing ---------- */
  function applySize(d) {
    /* A message that reports no bar at all (`base` and `h` both zero) is not a sizing
       report — it is the footer's own announcement, or a frame that has not laid out
       yet. Acting on it would either collapse the header or, read as "a panel is open",
       stretch it over the viewport. */
    if (!d.base && !d.h) return;
    const reported = Math.max(BAR_MIN, d.base || d.h || BAR_MIN);
    /* `d.base` is the CLOSED bar height and `d.h` the current content height. The
       component reports `base` on every change, so that is what decides whether a panel
       is open — never `d.h` alone. Reading `d.h` as the bar height fed a loop: the frame
       was stretched to the viewport while a panel was open, the stretched body then
       reported that tall height as its own content, and the next message said "open"
       again — so a page that had never opened a menu kept a full-screen header and its
       content sat below the fold. */
    const open = typeof d.base === 'number' && (d.h || 0) > d.base + 4;
    panelOpen = open;
    /* The page can see that a panel is open. It draws the mockup's 1 px divider along the
       bar's lower edge, and while a panel is showing that line has no business being
       there: the panel is the surface the reader is looking at, and a rule across it is
       the one artefact that survives every z-index fix. Hiding it here is a plain
       on/off — the panel is already the visual boundary, so the divider is redundant
       while it is open. */
    head.classList.toggle('is-panel-open', open);
    /* The slot is IN THE FLOW and the frame is absolutely positioned inside it, so the
       slot is what reserves the bar's space on the page — and it must reserve the
       CLOSED bar, never an open panel. The component reports a larger `base` while its
       search row is showing (105 -> 117), and reserving that pushed the whole page down
       by the difference: the "overlay shifts the content" bug. An open panel needs no
       room at all, it floats over the page, so the slot keeps the last closed height. */
    /* The slot takes the TALLEST closed reading, never the live one. The component
       animates its collapse and reports its own animating height on every frame — 167
       messages in under three seconds, `base` swinging 135…153. Writing those to the slot
       changed the document's height on each one, which moved `scrollY`, which re-ran the
       scroll handler: the page oscillated by a few pixels indefinitely and the collapse
       animation never reached its end, which is what left the header's top strip
       permanently half faded and clipped by ~8px. The slot is in flow, so it has to hold a
       single stable number — the resting height — while the frame (absolute inside it)
       follows the animation freely. A genuinely shorter platform lowers it again. */
    if (!open) {
      base = reported;
      if (reported > slotH || head.clientHeight && reported < slotH - 40) slotH = reported;
    } else if (reported < slotH - 40) {
      base = reported; slotH = reported;
    }
    if (head.style.height !== slotH + 'px') head.style.height = slotH + 'px';
    if (open) {
      /* an open menu or search is a full-screen layer: stretch the frame to the
         bottom of the viewport, or the scrim and panel stop where the frame does and
         the page shows through underneath them */
      const top = head.getBoundingClientRect().top;
      frame.style.height = Math.max(d.h, document.documentElement.clientHeight - top) + 'px';
    } else {
      frame.style.height = slotH + 'px';
    }
    onSize(slotH);
    /* The bar COLLAPSES as the page scrolls — it hides its top strip, and on a phone
       also its bar row, dropping from 117 to 73. The slot keeps the full closed height so
       the page below does not jump, which is deliberate; the frame, though, must not stay
       that tall, or its lower part is an empty white band lying across the content that
       scrolls under it. The frame follows the bar; the slot reserves it. */
    fitFrameToBar();
    publishBarHeight();
  }

  /* Match the frame's own height to the bar that is actually laid out inside it.
     It must NOT run while a panel is open: an open menu or search needs the frame
     stretched to the whole viewport so its layer covers the page, and shrinking the frame
     back to the bar's own 117px clipped that layer to a strip at the top — the search panel
     and the mega-menu then appeared BELOW the bar, hanging over the page, instead of over
     it. The bar's height is the wrong target whenever a panel is showing. */
  function fitFrameToBar() {
    if (panelOpen) return;
    let h = 0;
    try {
      const doc = frame.contentDocument;
      const hd = doc && doc.querySelector('.hd');
      if (hd) h = Math.ceil(hd.getBoundingClientRect().height);
    } catch (_) { return; }                 // cross-origin: the slot's height stands
    if (h <= 0) return;
    /* never taller than an open panel */
    const cap = Math.max(slotH, Math.ceil(frame.getBoundingClientRect().height));
    frame.style.height = Math.min(h, cap) + 'px';
    /* The SLOT is deliberately left alone. An earlier version shrank it with the bar to
       avoid a blank strip below a collapsed header — but the slot is IN FLOW, so writing
       its height on every scroll changed the document's height, which moved `scrollY`,
       which fired the scroll handler again: the page oscillated by a few pixels forever
       (measured: slotH 121 → 146 → 129, docH moving with it) and the header's collapse
       animation never finished, leaving its top strip permanently half-faded and clipped
       by about 8px. The slot holds the closed height, which is what the page needs to
       reserve; the frame is absolutely positioned inside it and follows the bar freely,
       so nothing is left painted where the bar used to be. */
  }

  /* Tell the page where the BAR ends, whatever the frame's own box is doing.
     A page draws the mockup's 1 px divider along the bar's lower edge, and the bar's edge
     is not the slot's edge: once the header opens a menu or the search the frame is
     stretched to the whole viewport for its scrim, while the bar stays where it was. A
     divider anchored to the slot then lands far below the bar, across the open panel.
     Measured from the bar itself, so it is right in every state — closed, collapsed, or
     with a panel open. It runs on every path, including those that skip `fitFrameToBar`. */
  function publishBarHeight() {
    let h = 0;
    try {
      const doc = frame.contentDocument;
      const hd = doc && doc.querySelector('.hd');
      if (hd) h = Math.ceil(hd.getBoundingClientRect().height);
    } catch (_) { return; }                 // cross-origin: the stylesheet default stands
    if (h > 0) head.style.setProperty('--cp-bar-h', h + 'px');
  }

  addEventListener('message', e => {
    /* Only the header's own frame. The footer is the SAME header.html in `view=footer`
       mode, and it announces its own `header:size` too — with `base: 0`, which is a
       truthful way of saying "I am a footer". A loose check let those through whenever
       the header's window had not been bound yet: the footer's zero was read as an open
       panel, the header frame was stretched to the viewport, and the page's content was
       pushed below the fold until the reader scrolled. */
    /* The footer no longer shares header.html after the Regions feature is
       installed. Never let its size message enter the header's sizing pipeline. */
    if (e.source === frame.contentWindow) {
      const d = e.data;
      if (d && d.type === 'header:size') applySize(d);
    }
    const footer = document.querySelector('#mpFootFrame');
    if (footer && e.source === footer.contentWindow && e.data?.type === 'header:size') {
      const h = Math.ceil(e.data.h || 0);
      if (h > 0 && h < 5000) footer.style.height = h + 'px';
    }
  });

  /* ---------- 3: let the component see the page scroll ---------- */
  function bind() {
    win = frame.contentWindow;
    if (!win) return;
    try {
      Object.defineProperty(win, 'scrollY', { configurable: true, get: () => win.__hdY || 0 });
      Object.defineProperty(win, 'pageYOffset', { configurable: true, get: () => win.__hdY || 0 });
    } catch (e) { win.__hdY = win.__hdY || 0; }   // already defined: carry on
    scrollHeader();
  }

  function scrollHeader() {
    if (!win) bind();
    if (!win) return;

    /* The component reads `window.scrollY` to decide whether to slide its bar away, so
       the module has to feed it how far the page has scrolled PAST the header — not the
       raw scroll position, or the bar would start hiding while it is still pinned in
       place.

       Where the header pins depends on the page: usually 0, but on the catalog a top bar
       sits above it, so it parks at 49. That number does not need deriving — the header's
       DOCUMENT position is what matters, and it is fixed: `scrollY + rect.top`. It is
       captured once, before anything moves (`docTop`), and everything after is one
       subtraction. Reading it live instead would be circular, because a parked sticky
       element's rect stops tracking the document. */
    if (docTop === null) docTop = scrollY + head.getBoundingClientRect().top;
    const travelled = Math.max(0, Math.round(scrollY - docTop));
    if (travelled !== win.__hdY) {
      win.__hdY = travelled;
      win.dispatchEvent(new win.Event('scroll'));
    }
    /* Mirror the component's state OUTSIDE the offset check. It sets its class in a Vue
       batch after the event, so read it on the next frame — and read it every time, not
       only when the offset changed, or a scroll that lands on the same offset (a tiny
       nudge, or a programmatic jump that snaps back) would leave the slot without the
       class and the shadow would never appear. */
    const mirror = () => {
      const doc = frame.contentDocument;
      const hd = doc && doc.querySelector('.hd');
      if (!hd) return;
      reportVisible(hd);
      publishBarHeight();
      /* the bar collapses as it hides, so the frame is kept to its real height on every
         scroll step — otherwise the part of the frame below the bar is an empty band
         lying across the content scrolling under it */
      fitFrameToBar();
      /* the component's shadow falls outside the frame and is clipped there, so the
         slot draws the same shadow from the mirrored class */
      head.classList.toggle('is-scrolled', hd.classList.contains('is-scrolled'));
    };
    /* Vue applies the class in a batch after the event, so read it shortly after rather
       than synchronously. `requestAnimationFrame` alone is not enough: in a background
       tab, and under automation that does not paint, frames may not be produced at all
       and the mirror would then never run — which is how the shadow went missing. A
       timer fires either way, and the frame callback still gives the fast path. */
    requestAnimationFrame(mirror);
    clearTimeout(mirror._t);
    mirror._t = setTimeout(mirror, 120);
  }

  /* `docTop` is re-measured only from the top of the page: at any other scroll position
     the header's rect no longer reflects its document position (it is parked), so
     recapturing there would bake in a wrong offset. A reload resets it deliberately. */
  const rebind = () => { win = null; bind(); };
  frame.addEventListener('load', rebind);
  addEventListener('scroll', scrollHeader, { passive: true });
  addEventListener('resize', () => {
    if (scrollY <= 1) docTop = null;      // only trustworthy at the top
    scrollHeader();
  });
  bind();
  /* the frame may finish loading after this runs — the load listener above re-binds */
  setTimeout(bind, 600);

  /* the component announces its size once on mount, which can happen before the
     listener above exists — so re-read it directly when the frame is already done */
  function remeasure() {
    try {
      const doc = frame.contentDocument;
      if (!doc) return;
      const hd = doc.querySelector('.hd');
      if (!hd) return;
      /* The whole header, not one row of it. `.hd__bar` is only the middle strip — the
         phone layout stacks a top bar, the bar and the search row (44 + 56 + 56), so
         measuring the bar alone reserved 105 while the component showed 156 and the
         search row was cut off until the reader scrolled.
         The BODY is deliberately not used: a frame stretched to the viewport has a body
         that fills it, and reading that back as content is what fed the stretch loop. */
      const b = Math.ceil(hd.getBoundingClientRect().height);
      if (b <= 0) return;
      applySize({ base: Math.max(b, BAR_MIN), h: Math.max(b, BAR_MIN) });
    } catch (_) { /* cross-origin (file://) — the message path still applies */ }
  }
  if (frame.contentDocument && frame.contentDocument.readyState === 'complete') {
    remeasure();
    setTimeout(remeasure, 400);
  }
  frame.addEventListener('load', () => setTimeout(remeasure, 400));
})();
