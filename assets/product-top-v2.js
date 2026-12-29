/* Product Top — the composed Product Page block (Figma “Product Top”, 17693:195046).
 *
 * ProductTop.overview(), ProductTop.details(), etc. stay as the small standalone
 * pieces of the stand.  This layer joins them the way the product page uses them:
 *
 *   ProductTop.render({ level:'h1', gallery:{ images, badges }, data:{…} })
 *
 * The same call works on the stand and on pages/product-page.html.  The layout is
 * driven by container queries (assets/product-top-v2.css), so the stand can show
 * the 1440 and 375 states next to each other without changing the viewport.
 */
(function () {
  'use strict';

  const PT = window.ProductTop || (typeof ProductTop !== 'undefined' ? ProductTop : null);
  const PG = window.ProductGallery || (typeof ProductGallery !== 'undefined' ? ProductGallery : null);
  const PM = window.PurchaseModule || (typeof PurchaseModule !== 'undefined' ? PurchaseModule : null);
  if (!PT || !PG || !PM) return;

  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let seq = 0;

  /* Product Top has no icon helper of its own: the gallery's registry is the one that
     carries the C3 vectors, so a trail chevron is drawn with the same masked span the
     gallery uses. Without it the trail silently lost its chevrons. */
  const VECTORS = {
    'chevron-right': "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M9%206L15%2012L9%2018'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e",
    /* The drawer triggers carry a plus in the product mockup, not a chevron. */
    'plus-md': "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M12%205V19M5%2012H19'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'/%3e%3c/svg%3e"
    /* Exact filled-heart state exported from the mock's Button Link instance. */
    ,'heart-filled': "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M3.1%209.4C1.8%207.2%202.6%204.4%204.8%203.1C7.2%201.7%209.2%202.9%2010.8%205C12.5%202.9%2014.4%201.7%2016.8%203.1C19%204.4%2019.8%207.2%2018.5%209.4C17.2%2011.6%2013.3%2015.8%2010.8%2017.5C8.3%2015.8%204.4%2011.6%203.1%209.4Z'%20fill='black'/%3e%3c/svg%3e",
    'share-01': "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M7.33%2011H6.5A2.5%202.5%200%200%200%204%2013.5V17A2.5%202.5%200%200%200%206.5%2019.5H16.5A2.5%202.5%200%200%200%2019%2017V13.5A2.5%202.5%200%200%200%2016.5%2011H15.67M11.5%2014.5V4.5M11.5%204.5L8.17%207.83M11.5%204.5L14.83%207.83'%20stroke='black'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e"
  };
  const ic = (name, size) => {
    if (!VECTORS[name] && PG && typeof PG.icon === 'function') {
      try { return PG.icon(name, { size: size || 'sm' }); } catch (_) {}
    }
    const vector = VECTORS[name];
    if (!vector) return '';
    const px = size === 'md' ? 24 : size === 'sm' ? 20 : 16;
    return '<span class="c3-icon c3-icon--noPointerEvents" style="--c3-icon-width:' + px + 'px" aria-hidden="true">'
      + '<span class="c3-image c3-image--type--public c3-image--background c3-icon__icon" style="-webkit-mask-image:url(&quot;' + vector + '&quot;);mask-image:url(&quot;' + vector + '&quot;);"></span></span>';
  };

  function badge(o, size) {
    const look = o.look || (o.sale ? 'secondary' : 'outlined');
    const palette = o.palette || (o.sale ? 'asparagus' : 'neutral');
    const cls = ['c3-badge', 'c3-badge--overlap--static', 'c3-badge--' + look,
      'c3-badge--size--' + (size || 'md'), 'c3-palette', 'c3-palette--' + palette].join(' ');
    return '<span class="' + cls + '"><span class="c3-badge__label">' + esc(o.text || o.label || '') + '</span></span>';
  }

  /* ---------- Product Gallery · adaptive (same photos in all layouts) ----------
     Desktop: hero (3:2) + three square tiles (the 4th is hidden above 1280).
     Tablet 1024: hero + 2 × 2 tiles.  Below 1024: one swipeable 360 px slide
     with the pagination dots over the bottom edge. */
  function flowTile(img, opts, i, hero, badgeSize) {
    const video = img.video === true;
    const badges = (opts.badges || []).map(b => badge(b, badgeSize)).join('');
    return `<figure class="pgf__cell${hero ? ' pgf__cell--hero' : ''}${video ? ' is-video' : ''}">`
      + (img.src
        ? `<img class="pgf__img" src="${esc(img.src)}"${img.srcset ? ` srcset="${esc(img.srcset)}" sizes="${esc(img.sizes || '(max-width: 767px) 100vw, min(50vw, 680px)')}"` : ''} alt="${esc(img.alt || '')}" loading="lazy">`
        : `<div class="pgf__img pgf__img--empty"></div>`)
      + (video
        ? `<span class="pg__play" aria-hidden="true"><svg viewBox="0 0 40 44" width="20" height="22" focusable="false"><path d="M2 2.5v39L37.5 22 2 2.5Z" fill="currentColor"/></svg></span>`
        : '')
      + (hero && badges ? `<span class="pgf__badges"${opts.hideBadges ? ' hidden' : ''}>${badges}</span>` : '')
      + `</figure>`;
  }

  function flow(d = {}, o = {}) {
    const limit = (o.limit || 5);
    const images = (d.images || []).filter(Boolean).slice(0, limit);
    if (!images.length) return '';
    const opts = Object.assign({}, o, { badges: d.badges || o.badges || [] });
    const deskBadge = opts.badge || 'md';
    const mobBadge = opts.badgeMobile || 'sm';
    const hero = images[0];
    const rest = images.slice(1);
    /* Desktop hero carries the first photo at the 3:2 proportion of the Figma
       Hero Image (848x565 at 1800): it grows with the column width, not cropped
       to a square. Only the mobile slider keeps the 360 px square crop. */
    const grid = `<div class="pgf__grid">`
      + flowTile(hero, opts, 0, true, deskBadge)
      + (rest.length ? `<div class="pgf__line">${rest.map((im, i) => flowTile(im, opts, i + 1, false, deskBadge)).join('')}</div>` : '')
      + `</div>`;
    const mobile = images;
    const slides = mobile.map((im, i) => `<div class="pgf__slide">${flowTile(im, opts, i, i === 0, mobBadge)}</div>`).join('');
    const dots = images.length > 1
      ? `<div class="pgf__dots" role="tablist" aria-label="Gallery images">`
        + images.map((_, i) => `<button type="button" class="pgf__dot" role="tab" aria-selected="${i === 0}" aria-label="Image ${i + 1}" data-pgf-dot="${i}"></button>`).join('')
        + `</div>`
      : '';
    return `<div class="pgf" data-pgf tabindex="0"${o.hideBadges ? ' data-gallery-badges="hidden"' : ''}>${grid}`
      + `<div class="pgf__slider"><div class="pgf__track" data-pgf-track tabindex="0" role="group" aria-label="Product gallery">${slides}</div>${dots}</div>`
      + `</div>`;
  }

  PG.flow = flow;

  function bindGallery(g) {
    if (!g || g.__pgfBound) return;
    g.__pgfBound = true;
    /* Desktop: the gallery is a focus target that flips the hero slot through the
       same photo set (first picture, 20% larger, fills the column under the header).
       Mobile keeps the horizontal swipe slider; this never consumes horizontal keys. */
    const desktopMQ = window.matchMedia('(min-width: 1024px)');
    const grid = g.querySelector('.pgf__grid');
    const cells = grid ? Array.from(grid.querySelectorAll('.pgf__cell')) : [];
    const top = g.closest('.ptop');
    const selectable = g.hasAttribute('data-pgf');
    let current = 0;
    const compose = () => {
      const mobile = desktopMQ.matches;
      g.classList.toggle('pgf--fill', mobile);
      g.classList.toggle('pgf--showing-card', current > 0);
      g.hidden = mobile && current > 0;
      g.querySelectorAll('.pgf__badges').forEach(b => {
        b.hidden = !mobile && (Boolean(g.dataset.galleryBadges) || (current > 0 && !b.closest('.pgf__cell--hero')));
      });
      cells.forEach((c, k) => {
        c.classList.toggle('pgf__cell--hero', mobile && k === current);
        c.style.order = mobile ? (k === current ? '0' : String(k + 1)) : '';
      });
    };
    const compare = () => {
      if (!top || cells.length < 2) return;
      const main = top.querySelector('.ptop__main');
      const cs = getComputedStyle(top), colGap = parseFloat(cs.columnGap) || 0;
      const colsOn = desktopMQ.matches && colGap > 0 && Boolean(main);
      top.classList.toggle('ptop--cols', colsOn);
      if (!colsOn) { top.classList.remove('ptop--sticky-gallery','ptop--sticky-price'); return; }
      const tx=top.getBoundingClientRect().top;
      // Compare the rendered gallery with the right column. A small tolerance
      // avoids toggling pinning when fractional layout heights round differently.
      const galleryMain=g.firstElementChild.getBoundingClientRect().height;
      const mainHeight=[...main.children].reduce((end, el) => {
        const b=el.getBoundingClientRect();
        return b.bottom > end ? b.bottom : end;
      }, tx) - tx;
      const rightShort = mainHeight + 12 < galleryMain;
      top.classList.toggle('ptop--sticky-gallery', !rightShort);
      top.classList.toggle('ptop--sticky-price', rightShort);
    };
    const applyCurrent = () => {
      if (grid && cells.length > 1 && selectable) compose();
      compare();
    };
    top?.classList.add('ptop--cols');
    if (grid && selectable) {
      g.addEventListener('click', e => {
        const cell = e.target.closest('.pgf__cell');
        if (!cell || !desktopMQ.matches || !g.classList.contains('pgf--fill')) return;
        const k = cells.indexOf(cell);
        if (k < 0 || k === current) return;
        current = k;
        applyCurrent();
      });
      g.addEventListener('keydown', e => {
        if (!desktopMQ.matches || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
        e.preventDefault();
        current = (current + (e.key === 'ArrowRight' ? 1 : -1) + cells.length) % cells.length;
        applyCurrent();
      });
      desktopMQ.addEventListener('change', applyCurrent);
      const ro = new ResizeObserver(compare);
      ro.observe(g); ro.observe(top.querySelector('.ptop__main'));
    }
    applyCurrent();
    const track = g.querySelector('[data-pgf-track]');
    const dots = Array.from(g.querySelectorAll('[data-pgf-dot]'));
    if (!track) return;
    const sync = () => {
      if (!dots.length) return;
      const w = Math.max(1, track.clientWidth);
      const i = Math.max(0, Math.min(dots.length - 1, Math.round(track.scrollLeft / w)));
      dots.forEach((d, k) => {
        d.setAttribute('aria-selected', String(k === i));
        d.tabIndex = k === i ? 0 : -1;
      });
      if (selectable && current !== i) {
        current = i;
        applyCurrent();
      }
    };
    dots.forEach((d, i) => d.addEventListener('click', () => {
      track.scrollTo({ left: i * track.clientWidth, behavior: 'instant' });
      sync();
    }));
    let raf = 0;
    track.addEventListener('scroll', () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(sync);
    }, { passive: true });
    track.addEventListener('keydown', e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      const i = Math.max(0, Math.min(dots.length - 1,
        Math.round(track.scrollLeft / Math.max(1, track.clientWidth)) + (e.key === 'ArrowRight' ? 1 : -1)));
      track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
      sync();
    });
    window.addEventListener('resize', sync, { passive: true });
    sync();
  }

  function links(d) {
    return `<button type="button" class="pt__link c3-text c3-font--body--sm">${ic('heart-filled', 'sm')}${esc(d.favoriteLabel || 'In Favorites')}</button>`
      + `<button type="button" class="pt__link c3-text c3-font--body--sm">${ic('share-01', 'sm')}Share</button>`;
  }

  /* C3Breadcrumbs — the same as the catalog Category Head (10169:42787): the trail
     is 64 high (16 above/below around 32 px item boxes = 6 + 20 line + 6), labels
     16/20 medium, secondary colour, last step is not a link. */
  function breadcrumbs(items) {
    return `<nav class="c3-breadcrumbs" aria-label="Breadcrumb">`
      + items.map((it, i) => {
        const last = i === items.length - 1;
        return last
          ? `<span class="c3-breadcrumbItem c3-breadcrumbItem--readonly"><span class="c3-breadcrumbItem__label c3-text c3-font--label--md" aria-current="page">${esc(it)}</span></span>`
          : `<a class="c3-breadcrumbItem" href="#"><span class="c3-breadcrumbItem__label c3-text c3-font--label--md">${esc(it)}</span>`
            + ic('chevron-right', 'xs') + `</a>`;
      }).join('')
      + `</nav>`;
  }

  function titleBlock(d, level, lks) {
    const tag = level || 'h2';
    return `<div class="ptop__titleblock">`
      + `<div class="ptop__top-actions">${lks}</div>`
      + (d.category ? `<p class="ptop__cat c3-text c3-font--body--md">${esc(d.category)}</p>` : '')
      + `<${tag} class="ptop__title c3-font--heading--xs">${esc(d.title || '')}</${tag}>`
      + (d.sku ? `<div class="ptop__sku-mobile"><span class="c3-text c3-font--body--md">${esc(d.sku)}</span>`
        + `<button type="button" class="pt__sku-copy" aria-label="Copy SKU">${ic('copy', 'xs')}</button></div>` : '')
      + `</div>`;
  }

  function metaBlock(d, lks) {
    if (!d.note && !d.sku) return '';
    return `<div class="ptop__meta pt__meta">`
      + (d.sku ? `<span class="pt__sku c3-text c3-font--body--md">${esc(d.sku)}`
        + `<button type="button" class="pt__sku-copy" aria-label="Copy SKU">${ic('copy', 'xs')}</button></span>` : '')
      + (d.sku ? `<span class="pt__divider" aria-hidden="true"></span>` : '')
      + (d.note ? `<span class="pt__note c3-text c3-font--body--sm">${esc(d.note)}</span>` : '')
      + `<span class="pt__links">${lks}</span></div>`;
  }

  function introBlock(d) {
    const list = Array.isArray(d.synopsis) ? d.synopsis : (d.synopsis ? [d.synopsis] : []);
    if (!list.length) return '';
    return `<div class="ptop__intro">`
      + list.map(p => `<p class="c3-text c3-font--body--lg">${p}</p>`).join('')
      + `</div>`;
  }

  function paramsBlock(d) {
    if (!d.params || !d.params.length) return '';
    return `<div class="ptop__params">${d.params.map(PT.param).join('')}</div>`;
  }

  function priceBlock(d) {
    if (!d.price) return '';
    return `<div class="ptop__price"><div class="ptop__price-line">`
      + `<span class="pm-block__amount c3-font--heading--sm">${esc(d.price)}</span>`
      + (d.points ? PM.points({ label: d.points }) : '')
      + `</div>`
      + (d.priceNote ? `<span class="pm-block__desc c3-text c3-font--body--sm">${esc(d.priceNote)}</span>` : '')
      + `</div>`;
  }

  function drawerTabs(tabs, uid) {
    if (!tabs || !tabs.length) return '';
    return `<div class="ptop__tabs">` + tabs.map((t, i) => {
      const key = t.id || ('tab' + i);
      const templateId = uid + 'Drawer' + i;
      return `<button type="button" class="ptop__tab" data-ptop-drawer="${esc(key)}"`
        + ` data-ptop-drawer-title="${esc(t.title || '')}"`
        + ` data-ptop-drawer-template="${esc(templateId)}"`
        + ` aria-haspopup="dialog" aria-expanded="false">`
        + `<span class="pt-acc__body"><span class="pt-acc__title c3-text c3-font--body--md">${esc(t.title || '')}</span>`
        + (t.caption ? `<span class="pt-acc__cap c3-text c3-font--body--xs">${esc(t.caption)}</span>` : '')
        + `</span><span class="pt-acc__ico">${ic('plus-md', 'md')}</span></button>`
        + (t.html ? `<template id="${esc(templateId)}">${t.html}</template>` : '');
    }).join('') + `</div>`;
  }

  function detailsBlock(d, uid) {
    const disclaimer = d.disclaimer
      ? `<p class="c3-text c3-font--body--sm">${esc(d.disclaimer)}</p>`
        + (d.disclaimerNote ? `<p class="c3-text c3-font--body--xs">${esc(d.disclaimerNote)}</p>` : '')
      : '';
    if (!disclaimer && !(d.tabs && d.tabs.length)) return '';
    const tabs = drawerTabs(d.tabs, uid);
    return `<div class="ptop__info">`
      + (disclaimer ? `<div class="ptop__disclaimer-mobile">${disclaimer}</div>` : '')
      + tabs
      + (disclaimer ? `<div class="ptop__disclaimer">${disclaimer}</div>` : '')
      + `</div>`;
  }

  function render(o = {}) {
    const d = o.data || {};
    const lks = links(d);
    const uid = 'ptop' + (++seq);
    const gallery = o.gallery ? flow(o.gallery, o.gallery.options || {}) : (o.galleryHtml || '');
    /* Same trail as the Catalog Category Head: 64 high (16 + 32 item + 16) and
       16/20 medium labels. On a page it hangs 49 px under the bar; on the stand
       (no site header in the preview) it sits at the top of the Product Top. */
    const crumbs = d.crumbs && d.crumbs.length
      ? `<div class="ptop__crumbs">${breadcrumbs(d.crumbs)}</div>` : '';
    const buy = d.prices !== false
      ? `<div class="ptop__buy">${PM.purchaseBlock({ type: 'cart', value: d.value ?? 1, items: d.prices })
          .replace(/<div class="pm-count" data-pm-count>[\s\S]*?<\/div>/, '')
          .replace(/<div class="pm-prices"[^>]*>[\s\S]*?(?=<div class="pm-block__bottom")/, '')}</div>`
      : '';
    return `<div class="ptop-host"><div class="ptop" data-ptop>`
      + `<div class="ptop__main">${crumbs}<div class="ptop__header">`
      + titleBlock(d, o.level, lks)
      + `</div></div>`
      + `<div class="ptop__gallery">${gallery}</div>`
      + `<div class="ptop__main"><div class="ptop__header">`
      + paramsBlock(d)
      + priceBlock(d)
      + buy
      + introBlock(d)
      + (d.rating !== undefined ? `<div class="ptop__rating">${PT.rating({ value: d.rating, caption: d.caption })}</div>` : '')
      + metaBlock(d, lks)
      + detailsBlock(d, uid)
      + `<span class="ptop__info-mount"></span>`
      + `</div></div></div></div>`;
  }

  PT.render = render;

  let activeDrawerTrigger = null;
  let drawerCloseBound = false;

  function bindDrawer(trigger) {
    if (!trigger || trigger.__ptopDrawerBound) return;
    trigger.__ptopDrawerBound = true;
    trigger.addEventListener('click', () => {
      const top = trigger.closest('.ptop');
      /* The sheet host lives in the page's document, not inside Product Top: above
         1024 the component is hidden behind its tablet layout, and a sheet mounted there
         never opens. */
      const host = document.querySelector('#ppInfoSheet, [data-info-mount]');
      const tpl = document.getElementById(trigger.dataset.ptopDrawerTemplate || '');
      if (!host || !tpl) return;
      if (activeDrawerTrigger && activeDrawerTrigger !== trigger) {
        activeDrawerTrigger.setAttribute('aria-expanded', 'false');
      }
      activeDrawerTrigger = trigger;
      trigger.setAttribute('aria-expanded', 'true');
      /* The sheet reads its copy from `data-info-text`: the template's markup is handed
         over as text, the same way the catalog's Read more does it. */
      const title = trigger.dataset.ptopDrawerTitle || '';
      const html = tpl.innerHTML;
      host.dataset.infoTitle = title;
      host.dataset.infoText = html;
      host.dataset.infoHtml = html;
      document.dispatchEvent(new CustomEvent('catalog:info-open', { detail: { host } }));
    });
  }

  function bindDrawerClose() {
    if (drawerCloseBound) return;
    drawerCloseBound = true;
    document.addEventListener('catalog:info-closed', () => {
      const trigger = activeDrawerTrigger;
      activeDrawerTrigger = null;
      if (!trigger) return;
      trigger.setAttribute('aria-expanded', 'false');
      /* The sheet reports the close before C3Window removes its exit transition.
         Put focus back on the trigger once that modal layer is actually gone. */
      const focusWhenClosed = () => {
        if (document.querySelector('.sortSheet--info')) {
          setTimeout(focusWhenClosed, 100);
          return;
        }
        if (trigger.isConnected) trigger.focus();
      };
      setTimeout(focusWhenClosed, 50);
    });
  }

  const originalBind = PT.bind;
  PT.bind = function (root) {
    if (originalBind) originalBind(root);
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('[data-pgf]').forEach(bindGallery);
    root.querySelectorAll('[data-ptop-drawer]').forEach(bindDrawer);
    bindDrawerClose();
  };
})();
