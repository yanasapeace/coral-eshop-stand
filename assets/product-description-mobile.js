/* Product Description · Device=Mobile — public renderer for the mobile composition.
 * Figma: RFD Product Page ES 2.0, Product Description 11793:117231 (instance Device=Mobile).
 *
 * This module is deliberately separate from product-description.js: it owns its own
 * markup (`pdm__*`), never touches the desktop block, and can be added or removed from a
 * page without changing a single desktop rule. What it shares is only the ringed icon
 * of the drawn-icon rows (`ProductDescription.icon`, from the desktop module) and the
 * C3 icon function itself.
 *
 *   const html = ProductDescriptionMobile.render({ paragraphs, features });
 *
 *   features: { title, items[], icon, mobile: { src, alt, sources: [{ type, srcset }] } }
 *   paragraphs: [{ title, text, list: [string | { text }], kind: 'bullet' | 'drawn' }]
 */
(function (root) {
  const escape = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Product Features · Mobile draws its rows with the C3 `maximize` asset (List Item,
     Type=Icon): four corner brackets, 2px stroke, 24 in a 32 box. The page's icon
     registry does not carry it, so the official path is inlined here — nothing else in
     the page is asked for it. */
  const MAXIMIZE = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M9 3H5C3.89543 3 3 3.89543 3 5V9M15 3H19C20.1046 3 21 3.89543 21 5V9M15 21H19C20.1046 21 21 20.1046 21 19V15M3 15V19C3 20.1046 3.89543 21 5 21H9" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const maskIcon = (svg, px) => {
    const asset = 'data:image/svg+xml,' + encodeURIComponent(svg);
    return `<span class="c3-icon c3-icon--noPointerEvents pdm__c3-icon" style="--c3-icon-width:${px}px" aria-hidden="true"><span class="pdm__mask" style="-webkit-mask-image:url(&quot;${asset}&quot;);mask-image:url(&quot;${asset}&quot;)"></span></span>`;
  };

  const icon = (name, size) => {
    if (name === 'maximize') return maskIcon(MAXIMIZE, { xs: 16, md: 24, lg: 32 }[size] || 24);
    if (root.C3) {
      try { return root.C3.icon(name, { size }); } catch {}
    }
    /* The stand keeps its C3 registry behind window.CoralSection; the page loads it. */
    const shared = (root.CoralSection && (root.CoralSection.C3 || root.CoralSection.C3Icon)) || root.C3;
    if (shared) {
      try { return shared.icon(name, { size }); } catch {}
    }
    return '';
  };

  /* Product Features · Mobile: the photo is a 375×480 band with one linear overlay. */
  function banner(f = {}) {
    const art = f.mobile || f;
    const sources = art.sources || [];
    const media = sources.length
      ? `<picture>${sources.map(s => `<source type="${escape(s.type)}" srcset="${escape(s.srcset)}">`).join('')}<img src="${escape(art.src)}" alt="${escape(art.alt || '')}" loading="lazy" decoding="async"></picture>`
      : `<img src="${escape(art.src)}" alt="${escape(art.alt || '')}" loading="lazy" decoding="async">`;
    return `<aside class="pdm__banner">`
      + media
      + '<span class="pdm__scrim" aria-hidden="true"></span>'
      + '<div class="pdm__banner-body">'
      + `<p class="pdm__banner-title">${escape(f.title)}</p>`
      + `<ul class="pdm__feats">${(f.items || []).map(item => `<li class="pdm__feat">${icon(f.icon || 'maximize', 'lg')}${escape(item)}</li>`).join('')}</ul>`
      + '</div></aside>';
  }

  /* Paragraph, Device=Mobile: title, then text or a list of rows. */
  function paragraph(p = {}) {
    const kind = p.kind || 'bullet';
    const rows = (p.list || []).map(row => {
      const item = typeof row === 'string' ? { text: row } : row;
      if (item.type === 'drawn-icon' || item.type === 'drawn') {
        /* Same glyph the desktop ringed row uses: the official C3 `maximize` asset. */
        const ring = icon(item.icon || 'maximize', 'md');
        return `<li class="pdm__p-item pdm__p-item--drawn"><span class="pdm__p-ring" aria-hidden="true">${ring}</span><span class="pdm__p-item-text">${escape(item.text)}</span></li>`;
      }
      return `<li class="pdm__p-item"><span class="pdm__p-dot" aria-hidden="true"></span><span class="pdm__p-item-text">${escape(item.text)}</span></li>`;
    }).join('');
    return `<section class="pdm__p" data-pdm-paragraph data-pdm-kind="${escape(kind)}">`
      + (p.title && p.header !== false ? `<h2 class="pdm__p-title">${escape(p.title)}</h2>` : '')
      + (p.text ? `<p class="pdm__p-text">${escape(p.text).replace(/\r?\n/g, '<br>')}</p>` : '')
      + (rows ? `<ul class="pdm__p-list">${rows}</ul>` : '')
      + '</section>';
  }

  function render(o = {}) {
    const d = o.data || o;
    const copy = (d.paragraphs || []).map(p => paragraph(typeof p === 'string' ? { text: p } : p)).join('');
    return `<div class="pdm" data-pdm-device="mobile">`
      + (d.features ? banner(d.features) : '')
      + `<div class="pdm__copy">${copy}</div>`
      + '</div>';
  }

  const ProductDescriptionMobile = Object.freeze({ render, banner, paragraph });
  root.ProductDescriptionMobile = ProductDescriptionMobile;
})(typeof window === 'undefined' ? globalThis : window);
