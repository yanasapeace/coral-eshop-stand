// Original cached Product Description, with a wrapper for the product page's older mount.
if(typeof document!=='undefined'){
 const mountPageDescription=()=>{const mount=document.getElementById('ppDescription');if(!mount||mount.querySelector('.pd-host'))return;const inner=mount.firstElementChild;if(!inner?.classList.contains('pd'))return;const wrapper=document.createElement('div');wrapper.className='pd-host';wrapper.dataset.pdDevice='auto';mount.replaceChildren(wrapper);wrapper.append(inner)};
 document.addEventListener('DOMContentLoaded',mountPageDescription);new MutationObserver(mountPageDescription).observe(document.documentElement,{childList:true,subtree:true});
}
/* Product Description — public module for the stand and the product page.
 * Figma: RFD - Product Page - ES 2.0, Product Description (11793:117971).
 * Child components are composed here; the public surface is parallel to PurchaseModule.
 */
(function (root) {
  const escape = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = (name, size, cls) => {
    if (root.C3) {
      try { return root.C3.icon(name, cls ? { size, cls } : { size }); } catch {}
    }
    if (!vectors[name]) throw new Error('Unknown C3 icon: ' + name);
    const asset = 'data:image/svg+xml,' + encodeURIComponent(vectors[name]);
    const pixel = { xs: 16, md: 24, lg: 32 }[size] || 24;
    return `<span class="c3-icon c3-icon--noPointerEvents pd__c3-icon${cls ? ' ' + cls : ''}" style="--c3-icon-width:${pixel}px;--pd-mask:url(&#34;${asset}&#34;)" aria-hidden="true"><span class="c3-icon__icon pd__mask-icon" style="-webkit-mask-image:url(&quot;${asset}&quot;);mask-image:url(&quot;${asset}&quot;)"><svg class="pd__mask-fallback" viewBox="0 0 24 24" fill="none" focusable="false"><use href="#pd-c3-${escape(name)}"></use></svg></span></span>`;
  };
  /* Official @coralclub/c3 vector assets. The product-page sprite is a fallback
   * for browsers which do not support SVG foreignObjects in CSS masks. */
  const vectors = {
    browser: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 10L21 10M18 7H18.01M6 21H18C19.6569 21 21 19.6569 21 18V7C21 5.34315 19.6569 4 18 4H6C4.34315 4 3 5.34315 3 7V18C3 19.6569 4.34315 21 6 21Z" stroke="black" stroke-width="2" stroke-linecap="round"/></svg>',
    maximize: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M9 3H5C3.89543 3 3 3.89543 3 5V9M15 3H19C20.1046 3 21 3.89543 21 5V9M15 21H19C20.1046 21 21 20.1046 21 19V15M3 15V19C3 20.1046 3.89543 21 5 21H9" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    'status-dot': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z" fill="black"/></svg>'
  };
  const colors = { primary: 'neutral-primary', secondary: 'neutral-secondary' };
  const sizes = {
    md: { heading: 'heading--sm', body: 'body--md', caption: 'body--sm' },
    lg: { heading: 'heading--md', body: 'body--md', caption: 'body--md' },
    xl: { heading: 'heading--lg', body: 'body--md', caption: 'body--md' }
  };
  const leading = { md: 'xs', lg: 'sm', xl: 'lg' };

  const item = (o = {}) => {
    const label = escape(o.text);
    const content = o.detail
      ? `<p class="pd__status-text"><span class="pd__status-lead">${label}</span>${o.detail ? `<span class="pd__status-detail">${escape(o.detail)}</span>` : ''}</p>`
      : `<span class="pd__item-text c3-font--${sizes[o.size] ? sizes[o.size].body : 'body--md'}">${escape(o.text ?? '')}</span>`;
    const iconName = o.type === 'icon' || o.type === 'drawn-icon' ? (o.icon || 'browser') : o.icon;
    const framed = iconName && o.ring !== false;
    const drawn = o.type === 'drawn-icon';
    const iconBox = 'box-sizing:border-box;display:inline-flex;flex:none;align-items:center;justify-content:center;';
    const glyph = iconName ? icon(iconName, 'md', framed ? 'pd__glyph' : '') : '';
    const drawnGlyph = framed ? '<span class="c3-icon c3-icon--noPointerEvents pd__c3-icon pd__glyph" style="' + iconBox + 'width:24px;height:24px;box-sizing:border-box;margin:auto;padding:0;color:#202a32;" aria-hidden="true"><span class="pd__mask-icon" style="position:relative;display:block;width:24px;height:24px;flex:none;background:currentColor;-webkit-mask-image:url(&quot;data:image/svg+xml,' + encodeURIComponent(vectors[iconName] || vectors.browser) + '&quot;);mask-image:url(&quot;data:image/svg+xml,' + encodeURIComponent(vectors[iconName] || vectors.browser) + '&quot;);"></span></span>' : '';
    const itemClass = `pd__item${drawn ? ' pd__item--drawn' : iconName ? ' pd__item--icon' : ''}`;
    const visual = framed ? `<span class="pd__ring" aria-hidden="true" style="${iconBox}width:40px;height:40px;border-radius:50%;border:1px solid #acb9c3;background:transparent;color:#202a32;">${drawn ? drawnGlyph : glyph}</span>` : iconName ? glyph : '<span class="pd__dot" aria-hidden="true"></span>';
    const deliver = `<span class="pd__item-text c3-font--body--md" style="display:block;box-sizing:border-box;flex:1 1 auto;min-width:0;margin:0;padding:0;font-family:Inter,sans-serif;font-size:16px;font-style:normal;font-weight:400;line-height:24px;letter-spacing:-.224px;color:#202a32;">${label}</span>`;
    return `<li class="${itemClass}"${drawn ? ' style="box-sizing:border-box;display:flex;flex-wrap:nowrap;align-items:center;justify-content:flex-start;gap:12px;min-height:40px;padding:8px 0;margin:0;"' : ''} data-pd-item="${escape(o.type || (iconName ? 'icon' : 'bullet'))}"${iconName ? ` data-pd-icon="${escape(iconName)}"` : ''}>`
      + visual + (drawn ? deliver : content) + '</li>';
  };
  /* Paragraph List / List Item: shared bullet, numbered, drawn-icon and ringed-icon rows. */
  const list = (o = {}, kind) => {
    const options = Array.isArray(o) || typeof o === 'string' ? { items: o, kind } : o;
    const rows = options.items || [];
    return `<ul class="pd__list c3-list" data-pd-list="${escape(options.kind || kind || 'bullet')}">`
      + rows.map((row, index) => {
        const itemOptions = typeof row === 'string' ? { text: row } : { ...row };
        if (!itemOptions.type && !itemOptions.icon && (options.kind || kind) === 'icon') itemOptions.icon = options.icon || 'browser';
        if (options.kind === 'number' || itemOptions.type === 'number') return item({ ...itemOptions, type: 'number', text: `${options.start ?? 1 + index}. ${itemOptions.text || ''}` });
        return item(itemOptions);
      }).join('') + '</ul>';
  };

  const title = (o = {}) => {
    const size = sizes[o.size] ? o.size : 'lg';
    const heading = sizes[size].heading;
    return `<h2 class="pd__title c3-font--${heading}" data-pd-title data-pd-leading="${leading[size]}"${o.size ? ` data-pd-size="${escape(size)}"` : ''}>${escape(o.title)}</h2>`;
  };
  const text = (o = {}) => {
    const state = o.state === 'secondary' ? 'secondary' : 'primary';
    const size = sizes[o.size] ? o.size : 'lg';
    /* A blank line in the copy is a paragraph break inside Paragraph Text. */
    const copy = String(o.text ?? '').trim().split(/\r?\n[ \t]*\r?\n|\r\n\r\n/).filter(line => line.trim()).map(line => escape(line).replace(/\r?\n/g, '<br>')).join('</p><p class="pd__text c3-text c3-font--' + sizes[size].body + '" data-pd-paragraph-text data-pd-leading="' + leading[size] + '" data-pd-state="' + state + '" style="color:rgb(var(--c3-st-content-foreground-color-' + colors[state] + '))">');
    return `<p class="pd__text c3-text c3-font--${sizes[size].body}" data-pd-paragraph-text data-pd-leading="${leading[size]}" data-pd-state="${state}" style="color:rgb(var(--c3-st-content-foreground-color-${colors[state]}))">${copy}</p>`;
  };
  /* Status list under a paragraph (11793:117971;3967:34713); a single lead is not a second paragraph. */
  const statusList = (rows = []) => '<ul class="pd__statuses c3-list">' + rows.map(row => {
    const ic = icon('status-dot', 'xs', 'pd__status-dot');
    return `<li class="pd__status-row"><span class="pd__status-mark">${ic}</span><p class="pd__status-text"><span class="pd__status-lead">${escape(row.lead)}</span>${row.detail ? `<span class="pd__status-detail">${escape(row.detail)}</span>` : ''}</p></li>`;
  }).join('') + '</ul>';

  function paragraph(o = {}) {
    // Supplementary icon-only specimen rows have no caption in the product payload.
    const gray = o.state === 'secondary';
    const listKind = o.kind || 'bullet';
    return `<section class="pd__p" data-pd-paragraph data-pd-device="${escape(o.device || 'desctop')}"${gray ? ' data-pd-state="secondary"' : ''}${o.header === false ? ' data-pd-header="false"' : ''}${o.number ? ` data-pd-number="${escape(o.number)}"` : ''}>`
      + (o.title && typeof o.title==='string' && o.title.trim() && o.header !== false ? title({ title: o.title, size: o.size }) : '')
      + ''
      + (o.text ? text({ text: o.text, size: o.body === 'lg' ? 'lg' : o.size, state: gray ? 'secondary' : 'primary' }) : '')
      + (o.afterText ? statusList(o.afterText) : '')
      + (o.list ? list(o.list, listKind) : '')
      + (Number(o.number) > 0 ? `<p class="pd__number c3-font--${sizes[o.size] ? sizes[o.size].heading : 'heading--md'}">${escape(o.number)}</p>` : '')
      + '</section>';
  }

  function features(o = {}) {
    return `<aside class="pd__float"><div class="pd__card">`
      + (o.src ? `<img src="${escape(o.src)}" alt="${escape(o.alt || '')}" loading="lazy">` : '')
      + '<span class="pd__scrim" aria-hidden="true"></span><div class="pd__card-body">'
      + `<p class="pd__card-title c3-font--heading--sm">${escape(o.title)}</p>`
      + `<ul class="pd__feats c3-list">${(o.items || []).map(item => `<li class="pd__feat c3-text c3-font--body--md">${icon(o.icon || 'maximize', 'lg')}${escape(item)}</li>`).join('')}</ul></div></div></aside>`;
  }

  /* Product Description — devices follow both the width of the mount and the page
   * reference: the Figma component alone does not change variant automatically. */
  function render(o = {}) {
    const data = o.data || o;
    const kind = o.device || data.device;
    // Normalize optional specimen captions only; preserve paragraph copy and original styles.
    // Preserve optional payload fields while omitting empty rows and captions.
    const paragraphs = data.paragraphs || [];
    const rendered = [];
    for(const p of paragraphs){
      if(!p)continue;
      if(p.header === false && !p.title && !p.text && !p.list && !p.afterText)continue;
      const html=paragraph(typeof p==='string'?{text:p}:p);
      if(html)rendered.push(html);
    }
    const content=rendered.join('');
 
    return `<div class="pd-host" data-pd-device="${escape(kind || 'auto')}"${o.artboard ? ' data-pd-artboard="true"' : ''}><div class="pd${data.features ? '' : ' pd--text'}">`
      + `<div class="pd__col">${rendered.join('')}</div>`
      + (data.features ? features(data.features) : '') + '</div></div>';
  }

  const ProductDescription = Object.freeze({ render, paragraph, statusList, list, item, title, text, features });
  root.ProductDescription = ProductDescription;
})(typeof window === 'undefined' ? globalThis : window);
