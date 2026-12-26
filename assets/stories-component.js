/* ============================================================
   STORIES — the circles row and the viewer behind it
   Ported from coralclub.online (RU storefront). Both halves come from the live
   site, class for class:

     .im3-stories                → .stories              the row under the hero
     .im3-stories-card-small     → .stories-card         the circle + name + dot
     .im3-stories-modal          → .stories-modal        the full-screen viewer
     .im3-stories-slider-*       → .stories-slider-*     the card carousel inside

   What was copied and what was rebuilt:

   · Markup, class names and the visual states are the site's. The circle is the
     site's own construction — a c3-icon--size--5xl circle whose mask is the
     preview image, wrapped by a c3-image span — so it is rendered here through
     the stand's C3.icon(), not re-drawn.
   · The viewer's card is 416.25 x 740, its neighbours 333 x 592, the scrims are
     130px top / 280px bottom, the bars are 3px — the site's numbers, unchanged.
   · The carousel is the site's Swiper geometry without the Swiper dependency:
     the same "active slide full size, neighbours shrunk and dimmed" rule, driven
     by a translate track the stand owns.
   · The frame advances on its own like the site's does (5s for an image), the
     progress bar above it fills in step, and the left/right halves of the card
     step a frame back and forward.
   · A frame is either an image or a video. The site's video frame points at an
     mp4 on coralclub.ru; the stand is offline, so video frames render the poster
     and keep the same markup — flagged in the report.

   The row itself is NOT the site's DOM copy: the site uses Swiper for it too, and
   the stand already carries `.sec` for shelves. This is its own small component so
   it can stand alone on a page, per the stand's agreement.
   ============================================================ */
let Stories;
Stories = (() => {
  /* The stand's C3 registry. It lives on window.CoralSection, which index.html
     already loads before this module; when the module is used on its own the
     registry is simply absent and the icons fall back to text labels. */
  const C3 = () => (window.CoralSection && window.CoralSection.C3) || null;

  /* `close` is not in the stand's 28-glyph registry. Per the design system it is
     taken from the C3 package rather than drawn — this is the package's own
     x-md.svg, verbatim, in the same data-URI format as the rest of the registry.
     It is registered INTO the shared registry (not kept aside) because C3.button()
     looks icons up there: passing an unregistered name makes it throw rather than
     fall back. Registering once here keeps one source of glyphs for the whole page. */
  const EXTRA_ICONS = {
    'close': "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='x-md'%3e%3cpath%20id='icon'%20d='M18%206L6%2018M6%206L18%2018'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e"
  };
  (function registerExtraIcons() {
    const c3 = C3();
    if (c3 && c3.ICONS) Object.assign(c3.ICONS, EXTRA_ICONS);
  })();
  function icon(name, o) {
    const c3 = C3();
    if (c3 && c3.ICONS[name]) return c3.icon(name, o);
    if (EXTRA_ICONS[name]) {
      const src = EXTRA_ICONS[name];
      const cls = `c3-icon c3-icon--noPointerEvents${o && o.pos ? ' c3-icon--' + o.pos : ''}`;
      return `<span class="${cls}" aria-hidden="true"><span class="c3-image c3-image--type--public c3-image--background c3-icon__icon" style="-webkit-mask-image:url(&quot;${src}&quot;);mask-image:url(&quot;${src}&quot;)"></span></span>`;
    }
    return '';
  }

  /* ---------- the site's own content, read off the live page ---------- */
  const PREVIEWS = [
    { name: 'Our company',          img: 'assets/stories/preview-1.webp',  isNew: true  },
    { name: 'Message for all the',  img: 'assets/stories/preview-2.webp',  isNew: false },
    { name: 'Coral Club',           img: 'assets/stories/preview-3.webp',  isNew: true  },
    { name: 'Our company',          img: 'assets/stories/preview-4.webp',  isNew: false },
    { name: 'Our company',          img: 'assets/stories/preview-5.webp',  isNew: true  },
    { name: 'Our company',          img: 'assets/stories/preview-6.webp',  isNew: true  },
    { name: 'Our company',          img: 'assets/stories/preview-7.webp',  isNew: true  },
    { name: 'Our company',          img: 'assets/stories/preview-8.webp',  isNew: true  },
    { name: 'Our company',          img: 'assets/stories/preview-9.webp',  isNew: true  },
    { name: 'Our company',          img: 'assets/stories/preview-10.webp', isNew: true  },
    { name: 'Our company',          img: 'assets/stories/preview-11.webp', isNew: true  }
  ];

  /* A card in the viewer: the first frame is the site's real story (image + title
     + description + "Learn more"); the second is its video frame, kept with the
     same markup so the arrangement is visible. */
  const STORY_IMAGE = {
    src: 'assets/stories/story-1.webp',
    title: 'About us again',
    description: 'B-Luron works to nourish and regenerate cartilage tissue while stimulating natural synovial fluid production.',
    button: 'Learn more'
  };
  const STORY_VIDEO = {
    poster: 'assets/stories/story-1.webp',
    src: 'https://coralclub.ru/company/video/Coral_main_hd_3mbit.mp4'
  };

  /* A frame is the video one when it carries no title — the image frame always has
     one. Structural, not by identity: a page using this component rebases the image
     paths and so hands in a copy of the frames, and identity would stop matching. */
  const isVideoFrame = f => !!f && !f.title;

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Every card in the site's data holds two frames; the first is the image and the
     second the video, so the viewer has something to page through. */
  const cardsOf = () => PREVIEWS.map((p, i) => ({ ...p, frames: [STORY_IMAGE, STORY_VIDEO], id: i + 1 }));

  /* ---------- the circle card ---------- */
  /* Site: the dot is a c3-badge--dot--secondary--jade at the circle's top-right,
     the circle is c3-icon--circle--size--5xl with the preview as its mask. */
  function circle(o = {}) {
    const size = o.size || '5xl';
    const image = `<span class="c3-image c3-image--background stories-card__img" style="background-image:url('${esc(o.img)}');background-position:center center" role="img" aria-hidden="true"></span>`;
    return `<span aria-hidden="true" class="c3-icon c3-icon--circle c3-icon--size--${size} stories-card__icon">${image}</span>`;
  }

  function cardMarkup(c, o = {}) {
    const isCard = !!o.isCard;
    const dot = (c.isNew && !isCard)
      ? `<span class="c3-badge c3-badge--dot c3-badge--overlap--circular c3-badge--vertical--top c3-badge--horizontal--right c3-badge--secondary c3-badge--size--md c3-palette c3-palette--jade"></span>`
      : '';
    const icon = isCard
      ? `<span class="stories-card__iconwrap" style="display:inline-flex">${circle({ img: c.img, size: 'lg' })}</span>`
      : circle({ img: c.img });
    const inner = `<div class="stories-card__wrapper"><div class="stories-card__image">${icon}${dot}</div></div>
      <div class="stories-card__name c3-font--label--xs">${esc(c.name)}</div>`;
    if (isCard) return `<div class="stories-card stories-card--is-card">${inner}</div>`;
    return `<button type="button" class="stories-card" data-story="${c.id}" aria-label="${esc(c.name)}">${inner}</button>`;
  }

  /* ---------- the row ---------- */
  /* The stand's container resolves it; the only differences from the site's row
     are the scroller (native, no Swiper) and the arrow behaviour. */
  function row(host, o = {}) {
    const cards = o.cards || cardsOf();
    /* The mockup's `Section Arrow` is a `Button Outline`, Icon=Only, carrying a
       chevron — the same shape the Section component already builds for its own
       strip, so it is built the same way here rather than hand-rolled.
       NB: in @coralclub/c3@0.100.5 the arrow-left-lg / arrow-right-lg glyphs are
       swapped (left-lg points right), so they are used crosswise — the same
       workaround the Section component carries. */
    const arrow = (dir) => {
      const c3 = C3();
      const d = dir === 'prev' ? -1 : 1;
      if (c3 && c3.button) {
        return c3.button({
          icon: d < 0 ? 'arrow-right-lg' : 'arrow-left-lg',
          look: 'outlined', roundedFull: true, size: 'xs',
          aria: d < 0 ? 'Previous' : 'Next',
          cls: `stories__nav stories__nav--${dir}`,
          attrs: ` data-nav="${dir}"`
        });
      }
      return `<button type="button" class="stories__nav stories__nav--${dir}" data-nav="${dir}" aria-label="${d < 0 ? 'Previous' : 'Next'}">${
        icon(d < 0 ? 'arrow-right-lg' : 'arrow-left-lg', { size: 'sm' })}</button>`;
    };
    host.innerHTML = `<div class="stories">
      <div class="stories__preview">
        ${arrow('prev')}${arrow('next')}
        <div class="stories__scroller" data-track>
          ${cards.map(c => `<div class="stories__slide">${cardMarkup(c)}</div>`).join('')}
        </div>
      </div>
    </div>`;
    wireRow(host, cards);
    return host.querySelector('.stories');
  }

  function wireRow(host, cards) {
    const track = host.querySelector('[data-track]');
    const prev = host.querySelector('[data-nav="prev"]');
    const next = host.querySelector('[data-nav="next"]');
    const step = () => (track.querySelector('.stories__slide')?.offsetWidth || 92) + 24;

    const sync = () => {
      const max = track.scrollWidth - track.clientWidth - 1;
      if (prev) prev.hidden = track.scrollLeft <= 0;
      if (next) next.hidden = track.scrollLeft >= max;
    };
    prev?.addEventListener('click', () => { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
    next?.addEventListener('click', () => { track.scrollBy({ left: step(), behavior: 'smooth' }); });
    track.addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync);
    requestAnimationFrame(sync);

    host.querySelectorAll('[data-story]').forEach(btn => {
      btn.addEventListener('click', () => open(cards, +btn.dataset.story - 1));
    });
  }

  /* ---------- the viewer ---------- */
  /* The site's modal: a full-screen inverted surface with the card carousel. The
     active card is 416 x 740, its neighbours 333 x 592 and dimmed, the header row
     carries the circle + name, and the bars sit above it. */
  let viewer = null;
  let state = null;

  function frameMarkup(frame, i, frames) {
    if (isVideoFrame(frame)) {
      return `<div class="stories-item-story${i === 0 ? ' stories-item-story--active' : ''}" data-frame="${i}">
        <div class="stories-item-story__image"></div>
        <video poster="${esc(frame.poster)}" playsinline preload="none" class="stories-item__video" muted>
          <source src="${esc(frame.src)}" type="video/mp4">
        </video>
        <div class="stories-item-story__content">
          <div class="stories-item-content">
            <div class="stories-item-content__overlay stories-item-content__overlay--top"></div>
            <div class="stories-item-content__overlay stories-item-content__overlay--bottom"></div>
          </div>
        </div>
      </div>`;
    }
    return `<div class="stories-item-story${i === 0 ? ' stories-item-story--active' : ''}" data-frame="${i}">
      <div class="stories-item-story__image"><picture>
        <img src="${esc(frame.src)}" alt="">
      </picture></div>
      <div class="stories-item-story__content">
        <div class="stories-item-content">
          <div class="stories-item-content__overlay stories-item-content__overlay--top"></div>
          <div class="stories-item-content__overlay stories-item-content__overlay--bottom"></div>
          <div class="stories-item-content__wrapper">
            <div class="stories-item-interaction">
              <button type="button" class="stories-item-interaction__prev" data-frame-prev aria-label="Previous"></button>
              <button type="button" class="stories-item-interaction__next" data-frame-next aria-label="Next"></button>
            </div>
            <div class="stories-item-content__spacer"></div>
            <div>
              <h4 class="stories-item-content__title c3-font--heading--xs">${esc(frame.title || '')}</h4>
              <p class="stories-item-content__description c3-font--body--md">${esc(frame.description || '')}</p>
            </div>
            ${frame.button ? `<button type="button" class="c3-button c3-button--adaptive--block c3-button--size--lg c3-button--outlined stories-item-content__button"><span class="c3-button__label">${esc(frame.button)}</span></button>` : ''}
          </div>
        </div>
      </div>
    </div>`;
  }

  function cardView(c, i, active) {
    const frames = c.frames;
    /* Bars: one per frame; the current one fills. Site marks the current bar and
       the video bar with its own modifier classes. */
    const bars = frames.map((f, k) => {
      const isVideo = isVideoFrame(f);
      return `<div class="stories-item-pagination__item${k === 0 ? ' stories-item-pagination__item--current' : ''}${isVideo ? ' stories-item-pagination__item--video' : ''}">
        <div class="stories-item-pagination__overlay"></div>
        <div class="stories-item-pagination__overlay stories-item-pagination__overlay--white" style="width:0%"></div>
      </div>`;
    }).join('');
    const header = cardMarkup({ ...c, isNew: c.isNew }, { isCard: true });
    return `<div class="stories-slider__slide${active ? ' stories-slider__slide--active' : ''}" data-card="${i}">
      <div class="stories-item">
        <div class="stories-item__card">
          ${frames.map((f, k) => frameMarkup(f, k, frames)).join('')}
        </div>
        ${active ? `<div class="stories-item__info">
          <div class="stories-item-pagination stories-item__pagination">${bars}</div>
          <div class="stories-item__titlerow">
            ${header}
            ${closeBtnMarkup('stories-item__close')}
          </div>
        </div>` : ''}
        ${active ? '' : '<div class="stories-item__overlay"></div>'}
      </div>
    </div>`;
  }

  /* The close control, in both placements the mockup uses for it.
     DSGN — E-shop 2.0 (2830:98129, the 1440+ viewer) and Rich components
     (2500:7615, Platform=Mobil) both specify the same control:
       Button Secondary · Size=x · Intent=Neutral · Icon=Only — 32x32,
       a subtle white-tinted disc (fill: white at 5%) carrying a white `x-md`.
     It has no border ring and is not a bare glyph, so it is built through the
     stand's C3.button() rather than hand-rolled.
     Desktop puts it top-right of the screen; mobile puts it in the card's header
     row, right-aligned against the name. */
  function closeBtnMarkup(cls) {
    /* The disc itself is drawn by CSS (a white 5% fill, round, 32x32) and the glyph
       is the registry's own mask, so the control does not go through C3.button():
       the button's palette paints the mask with its own foreground colour, which is
       the light-surface ink — a dark cross on a dark viewer. Drawing it here keeps
       the mockup's exact spec and the correct inverted glyph. */
    return `<button type="button" class="${cls}" data-stories-close aria-label="Close">${
      icon('close', { size: 'md', cls: 'stories-close__icon' })}</button>`;
  }

  function open(cards, index) {
    if (!viewer) {
      viewer = document.createElement('div');
      viewer.className = 'stories-modal';
      viewer.setAttribute('role', 'dialog');
      viewer.setAttribute('aria-modal', 'true');
      viewer.setAttribute('aria-label', 'Stories');
      document.body.appendChild(viewer);
      viewer.addEventListener('click', e => { if (e.target === viewer) close(); });
      document.addEventListener('keydown', e => {
        if (!state) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowRight') stepCard(1);
        if (e.key === 'ArrowLeft') stepCard(-1);
      });
    }
    state = { cards, index, frame: 0, timer: null };
    render();
    viewer.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function close() {
    if (!state) return;
    clearTimeout(state.timer);
    state = null;
    if (viewer) viewer.hidden = true;
    document.body.style.overflow = '';
  }

  function stepCard(d) {
    if (!state) return;
    const n = state.cards.length;
    state.index = (state.index + d + n) % n;
    state.frame = 0;
    render();
  }

  function stepFrame(d) {
    if (!state) return;
    const frames = state.cards[state.index].frames;
    const next = state.frame + d;
    if (next < 0) { stepCard(-1); return; }
    if (next >= frames.length) { stepCard(1); return; }
    state.frame = next;
    render();
  }

  function render() {
    const { cards, index, frame } = state;
    viewer.innerHTML = `<div class="stories-modal__stage">
      <div class="stories-modal__close stories-modal__closeBtn">${closeBtnMarkup('stories-modal__closeBtn')}</div>
      <div class="stories-slider slider-stories slider-stories--show">
        <div class="stories-slider__wrapper">
          ${cards.map((c, i) => cardView(c, i, i === index)).join('')}
        </div>
      </div>
    </div>`;
    viewer.querySelector('.stories-modal__closeBtn')?.addEventListener('click', close);
    viewer.querySelectorAll('[data-stories-close]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); close(); }));
    centreActive();
    viewer.querySelectorAll('[data-card]').forEach(el => {
      el.addEventListener('click', e => {
        const i = +el.dataset.card;
        /* inside the active card the halves step frames; on the neighbours a click
           brings that card forward, as the site does */
        const prev = e.target.closest('[data-frame-prev]');
        const next = e.target.closest('[data-frame-next]');
        if (prev) { e.stopPropagation(); stepFrame(-1); return; }
        if (next) { e.stopPropagation(); stepFrame(1); return; }
        if (i !== state.index) { state.index = i; state.frame = 0; render(); }
      });
    });
    paintBars();
    play();
  }

  /* Swiper's own centring: the track is shifted so the active slide sits in the
     middle of the stage and its neighbours show either side of it. */
  function centreActive() {
    const wrap = viewer.querySelector('.stories-slider__wrapper');
    const active = viewer.querySelector('.stories-slider__slide--active');
    if (!wrap || !active) return;
    const stage = viewer.querySelector('.stories-modal__stage');
    const apply = () => {
      const mid = (stage ? stage.clientWidth : innerWidth) / 2;
      const box = active.getBoundingClientRect();
      const shift = mid - (box.left + box.width / 2);
      wrap.style.transform = `translateX(${shift}px)`;
    };
    apply();
    /* the active card is wider than its neighbours, so the shift is measured once
       the browser has laid the new widths out */
    requestAnimationFrame(apply);
  }

  /* The bar of the open frame fills over the frame's own duration, exactly as the
     site's progress does. */
  function paintBars() {
    const { index, frame, cards } = state;
    const cardEl = viewer.querySelector(`[data-card="${index}"]`);
    if (!cardEl) return;
    const frames = cards[index].frames;
    cardEl.querySelectorAll('.stories-item-pagination__item').forEach((item, k) => {
      const fill = item.querySelector('.stories-item-pagination__overlay--white');
      if (!fill) return;
      fill.style.width = k < frame ? '100%' : k === frame ? '0%' : '0%';
    });
    cardEl.querySelectorAll('[data-frame]').forEach(el => {
      el.classList.toggle('stories-item-story--active', +el.dataset.frame === frame);
    });
  }

  function play() {
    clearTimeout(state.timer);
    const { cards, index, frame } = state;
    const f = cards[index].frames[frame];
    const isVideo = isVideoFrame(f);
    const dur = isVideo ? 15000 : 5000;
    const cardEl = viewer.querySelector(`[data-card="${index}"]`);
    const fill = cardEl?.querySelectorAll('.stories-item-pagination__item')[frame]
      ?.querySelector('.stories-item-pagination__overlay--white');
    if (!fill) return;
    fill.style.transition = `width ${dur}ms linear`;
    requestAnimationFrame(() => { fill.style.width = '100%'; });
    const vid = cardEl?.querySelector(`[data-frame="${frame}"] video`);
    if (vid) { vid.currentTime = 0; vid.play().catch(() => {}); }
    state.timer = setTimeout(() => stepFrame(1), dur);
  }

  return {
    row, open, close, cardsOf, PREVIEWS, cardMarkup,
    headerCard: c => cardMarkup(c, { isCard: true }),
    /* one circle on its own, for the stand's state cells: the same markup the row
       uses, wrapped in the row's own container so the container query applies */
    cardPreview: c => `<div class="stories" style="margin-inline:0"><div class="stories__preview"><div class="stories__scroller"><div class="stories__slide">${cardMarkup(c)}</div></div></div></div>`
  };
})();

window.CoralStories = Stories;
