
(() => {
  /* The header (its height, its full-screen menu overlay and the mobile hide-on-scroll)
     is wired by ../assets/page-header.js, which every Shop page loads — the same code
     the stand's Page builder uses. It is not repeated here. */

  /* ---------- Sticky Product Top gallery offset ----------
     page-header.js publishes the height of the visible bar in --cp-bar-h on the
     header slot (the bar collapses its upper strip while scrolling). Mirror that
     value to the document so the sticky gallery stays 24 px below the visible bar. */
  const headSlot = document.querySelector('.mp-head');
  const syncPtopHead = () => {
    if (!headSlot) return;
    const bar = parseFloat(getComputedStyle(headSlot).getPropertyValue('--cp-bar-h'));
    document.documentElement.style.setProperty('--ptop-head-h', (Number.isFinite(bar) ? bar : 105) + 'px');
  };
  if (headSlot) {
    new MutationObserver(syncPtopHead).observe(headSlot, { attributes: true, attributeFilter: ['style'] });
    addEventListener('resize', syncPtopHead, { passive: true });
    syncPtopHead();
  }

  /* ---------- Footer height ----------
     The footer is a Vue app that mounts AFTER the frame's `load` event, so a
     one-shot measurement races it: measure on load, again shortly after, then
     keep the frame in step through a ResizeObserver. */
  const footFrame = document.getElementById('mpFootFrame');
  function adoptFootHeight() {
    try {
      const doc = footFrame.contentDocument;
      if (!doc || !doc.body) return;
      const h = Math.ceil(Math.max(doc.body.scrollHeight, doc.documentElement.scrollHeight));
      if (h > 0) footFrame.style.height = h + 'px';
    } catch (_) { footFrame.style.height = '560px'; }
  }
  function watchFoot() {
    adoptFootHeight();
    setTimeout(adoptFootHeight, 400);
    try {
      const doc = footFrame.contentDocument;
      if (doc && doc.body && window.ResizeObserver) {
        new ResizeObserver(adoptFootHeight).observe(doc.body);
      }
    } catch (_) { /* the load-time measurements already applied */ }
  }
  footFrame.addEventListener('load', watchFoot);
  /* The iframe usually finishes loading BEFORE this script runs — it sits at the end
     of <body> — and a `load` listener attached now would never fire. So measure at
     once when the frame is already complete, and keep the listener for reloads. */
  if (footFrame.contentDocument && footFrame.contentDocument.readyState === 'complete') watchFoot();
  addEventListener('resize', () => { clearTimeout(adoptFootHeight._t); adoptFootHeight._t = setTimeout(adoptFootHeight, 200); });

  /* ---------- Sections ----------
     None of these sections is re-implemented here: they are the stand's own Section
     component, loaded from ../assets/section-component.js and driven by the stand's
     own PRESETS. This mirrors `render()` in index.html — the same props, in the same
     shape:

       · title / link / content / groups / stretch come straight from the preset;
       · `extra` is the builder's "more" switch: it passes the preset's extra items
         when the switch is on, and an empty list when it is off. On, here.
       · `groupOn` / `colOn` are its Col Group / Col toggles, all on;
       · `arrows` is off for Popular categories in the builder itself
         (`mk('categories', { arrows:false })`) and on for the rest.

     So the markup, the spacing and the hover all come from the component. A section
     on this page and the same section on the stand are the same code. */
  const { createSection, PRESETS } = window.CoralSection;
  const storefrontCards = window.CoralProductCards || {};

  /* Keep the Section's own cards and layout; supply the visual fields from each
     published storefront offer, in its order. Missing data falls back to the stand. */
  function placeStandProducts(hostId, title, over = {}) {
    const host = document.getElementById(hostId);
    const p = PRESETS.products;
    if (!host || !p) return;
    const sourceKey = over.source || 'products';
    const source = storefrontCards[sourceKey];
    const groups = source ? Array.from({ length: Math.ceil(source.length / 4) }, (_, i) => source.slice(i * 4, i * 4 + 4)) : p.groups;
    const fromSource = (item, gi, ci) => item && item.type === 'product' && groups[gi]?.[ci]?.type === 'product'
      ? { ...item, category: null, old: null, points: null, cart: true, ...groups[gi][ci] } : item;
    createSection(host, {
      title: title ?? p.title, link: over.link !== undefined ? over.link : p.link,
      content: source ? 'products' : p.content,
      groups: source ? groups : p.groups.map(g => g.map(fromSource)),
      stretch: p.stretch,
      extra: source ? [] : (over.extra !== undefined ? over.extra : p.extra).map(fromSource),
      showTitle: title != null, slider: false, arrows: false, cols: 4,
      groupOn: source ? groups.map(() => true) : [true, true],
      colOn: source ? groups.map(g => g.map(() => true)) : [[true, true, true, true], [true, true, true, true]],
      ...over
    });
  }

  function place(hostId, presetName, opts = {}) {
    const preset = PRESETS[presetName];
    if (!preset || !document.getElementById(hostId)) return;
    createSection(document.getElementById(hostId), {
      title: opts.title ?? preset.title, link: opts.link !== undefined ? opts.link : preset.link, content: preset.content,
      groups: preset.groups, stretch: preset.stretch,
      extra: opts.extra !== undefined ? opts.extra : (preset.extra || []),
      showTitle: opts.showTitle !== false,
      slider: opts.slider !== false,
      arrows: !!opts.arrows,
      /* `cols` is how many columns share the content width. It is not in the preset —
         the builder adds it in mk() (1 for the benefits banner, 0 = the content type's
         own count otherwise). The CSS derives --col-w from it, so leaving it out
         collapses the full-width banner into a single narrow column. */
      cols: opts.cols || 0,
      groupOn: [true, true],
      colOn: [[true, true, true, true], [true, true, true, true]]
    });
  }

  /* The stand's data carries root-relative paths ('assets/…', 'hero-vue/…'), because
     in the stand the page IS the root. This page lives one level down, so those
     resolve to pages/assets/… and 404. Rewrite them once, here, instead of editing
     the extracted data — the component and its data stay exactly as the stand has
     them, and anything already absolute is left alone. */
  const rebase = p => (!p || /^(https?:|data:|\/|\.\.\/|#)/.test(p) ? p : '../' + p);
  Object.values(PRESETS).forEach(preset => {
    preset.groups.flat().forEach(item => {
      if (!item) return;
      if (item.img) item.img = rebase(item.img);
      if (item.bg && /^assets\//.test(item.bg)) item.bg = rebase(item.bg);
    });
  });

  // Use the shared section copy, including the links on the product sections.
  const allProductsLabel = 'Show all (15)';
  PRESETS.products.link = allProductsLabel;
  placeStandProducts('ppRelated', 'They work great together', { source: 'energy' });
  placeStandProducts('ppRelatedMore', null, { source: 'digestion' });
  const button = window.CoralSection.C3.button({
    tag: 'a', label: allProductsLabel, look: 'secondary', size: 'md', roundedFull: true,
    palette: 'neutral', cls: 'pp-products-action__button', attrs: ` href="#" aria-label="${allProductsLabel}"`
  });
  window.CoralSection.createSection(document.getElementById('ppProductsAction'), {
    title: null, link: null, content: 'action', stretch: false,
    groups: [[{ type: 'action', html: button }]], extra: [],
    showTitle: false, slider: false, arrows: false, cols: 1,
    groupOn: [true, true], colOn: [[true, true, true, true], [true, true, true, true]]
  });
  /* Standard products Section carousel placed directly after the CTA button. */
  place('ppAfterAction', 'products', { title: 'Similar products', showTitle: true, slider: true, arrows: true, link: allProductsLabel });
  place('ppAfterBestsellers', 'products', { title: 'Hot this summer', showTitle: true, slider: false, arrows: false, cols: 4, link: allProductsLabel });
  place('ppAfterBestsellersMore', 'products', { showTitle: false, slider: false, arrows: false, cols: 4 });
  /* Keep the Section's controls and order, but replace its demo offers with real ones. */
  function useSiteCards(sec, offers) {
    const strip = sec?.querySelector('.sec-items');
    if (!strip || !offers.length) return;
    const originals = [...strip.children].filter(c => !c.hasAttribute('data-clone'));
    const slots = originals.flatMap(c => c.querySelector('.li') ? [c] : [...c.querySelectorAll('.li')].map(el => el.parentElement));
    const cards = strip.querySelectorAll('[data-clone] .li, .sec-col > .li');
    cards.forEach(el => el.querySelectorAll('.li__old,.li__qty').forEach(n => n.remove()));
    clearInterval(sec._cardWatch);
    const paint = el => {
      const holder=el.parentElement, key=holder.dataset.col ? Number(holder.dataset.col)-1 : slots.indexOf(holder) % slots.length;
      const card=offers[key]||offers[0], img=el.querySelector('.li__img');
      img.src=card.img; img.alt=card.name; img.removeAttribute('onload');
      el.querySelector('.li__preview').style.setProperty('--li-bg',card.bg||'#f6f6f6');
      el.querySelector('.li__name').textContent=card.name;
      el.querySelector('.li__now').textContent=window.productDisplayPrice(card.price);
      el.querySelectorAll('.li__cat,.li__old,.li__qty,.li__pts,.li__badge,.li__badges').forEach(n=>n.remove());
      if(!el.querySelector('.li__cart'))el.querySelector('.li__preview').insertAdjacentHTML('beforeend',window.CoralSection.C3.button({icon:'cart-01',look:'outlined',roundedFull:true,size:'md',aria:'Add to cart',cls:'li__cart'}));
      if(card.badges.length)el.querySelector('.li__preview').insertAdjacentHTML('beforeend','<div class="li__badges">'+card.badges.map(b=>window.CoralSection.C3.badge({label:b.text,size:'sm',look:b.sale?'secondary':'outlined',palette:b.sale?'asparagus':'neutral',cls:'li__badge'})).join('')+'</div>');
    };
    const render = () => strip.querySelectorAll('.li').forEach(paint);
    render();
    const observer = new MutationObserver(() => {
      strip.querySelectorAll('[data-clone]').forEach(k => k.querySelectorAll('.li').forEach(paint));
      observer.disconnect(); // Paint before the Section restores its scroll position.
      observer.observe(strip, {childList:true});
    });
    observer.observe(strip, {childList:true});
  }
  [[ 'ppAfterAction','digestion','energy' ], [ 'ppAfterBestsellers','energy' ], [ 'ppAfterBestsellersMore','digestion' ]].forEach(([id,...keys])=>
    useSiteCards(document.getElementById(id)?.querySelector('.sec'),keys.flatMap(key=>storefrontCards[key]||[])));
  place('ppCertificates', 'certificates', { showTitle: false, slider: false, cols: 1, arrows: false });
  /* Repeat the CTA section after the last cards, using the same C3 button and Section. */
  window.CoralSection.createSection(document.getElementById('ppProductsActionEnd'), {
    title: null, link: null, content: 'action', stretch: false,
    groups: [[{ type: 'action', html: window.CoralSection.C3.button({
      tag: 'a', label: allProductsLabel, look: 'secondary', size: 'md', roundedFull: true,
      palette: 'neutral', cls: 'pp-products-action__button', attrs: ` href="#" aria-label="${allProductsLabel}"`
    }) }]], extra: [], showTitle: false, slider: false, arrows: false, cols: 1,
    groupOn: [true, true], colOn: [[true, true, true, true], [true, true, true, true]]
  });
  /* Faq Items at the end of the product page (Figma Section 11793:117958):
     one Section, a single full-width FaqItems accordion. Reuse the shared data. */
  place('ppFaq', 'faqItems', { showTitle: true, slider: false, arrows: false, cols: 1, link: null, extra: [] });
  /* The next Section uses the same one-column shell; its content is the Chip Group component. */
  place('ppRelatedQueries', 'relatedQueries', { showTitle: false, slider: false, arrows: false, cols: 1, link: null, extra: [] });
  const relatedQueriesBlock = document.querySelector('#ppRelatedQueries .related-queries-block');
  if (relatedQueriesBlock) {
    const tag = relatedQueriesBlock.querySelector('.related-queries-block__title');
    tag.setAttribute('role', 'heading');
    tag.setAttribute('aria-level', '2');
  }

  /* ============================================================
     PRODUCT PAGE BLOCKS
     Each block below is one call into the stand's own module. The page's job is
     the data and the order — never the markup. The copy is the one the stand's
     Product Top demo already carries (index.html, PRODUCT TOP — stand), so the
     page and the stand render the same product and any difference between them
     is a real difference in the component, not in the sample text.
     ============================================================ */
  const { ProductGallery, ProductTop, ProductInfo, PurchaseModule } = window;

  /* ---------- 1–5 · Product Top ----------
     One responsive Product Top block — the gallery at the left edge and the
     whole Product Header at the right (breadcrumbs, title, synopsis, buy box,
     delivery, attributes, details, ingredients, disclaimer). At 1024 the same
     two-column layout uses the tablet gallery; below 1024 the gallery turns
     into the swipe slider and the header sits underneath it. */
  /* Gallery, title and Your price match the published collagen 2270 page:
     https://us-storefront.dev.neo.coralclub.online/shop/promarine-collagen-tripeptides-pack-2270/ */
  const MEDIA = 'https://us-storefront.dev.neo.coralclub.online/media/';
  const galleryPhoto = (alt, ...urls) => ({
    src: MEDIA + urls.at(-1), alt,
    srcset: urls.map((url, i) => `${MEDIA + url} ${[400, 480, 960][i]}w`).join(', '),
    sizes: '(max-width: 767px) 100vw, min(50vw, 680px)'
  });
  const GALLERY = [
    galleryPhoto('Promarine Collagen Tripeptides', 'bac4251dbe28f5516b198b2b5977da0b49356d8d83954076313e3d2d5e1b7a80.webp', '7d7b17b6364c5b14fae93b0a58f33bd1a2a6da910e3b791d8c3d4a84c834c37c.webp', 'b6f56c50178ae2fab8efa774fe5f43d2528e95badb92e84ba145a80390872af2.webp'),
    galleryPhoto('Promarine Collagen Tripeptides', '12c80c47b63dfdbcde37d329fb6d460cd8f9840cfb10896d5e23a4418114f9b1.webp', '1b7756445e07b6501ebf23f3698f988b0821579ec52b0d609c9b60733c575b58.webp', 'd6fdf02515b53b389741917a070ed9dfbfa2d0cf5ea098c8871f5229d584cb9a.webp'),
    galleryPhoto('Promarine Collagen Tripeptides', '7bb91fd5771a4fd9e208774e1901fa43f450e625d066cda147f10729a5b8a96e.webp', '7ee256ea85b2ca74afe5f0e248d5e5f77d44c644f3ebaaef5cfe9d806dd91602.webp', '4352b5fcf1c909681f038b01008b9dd37f6f75c76b7366255d6396cb33525333.webp'),
    galleryPhoto('Promarine Collagen Tripeptides', '9ca138354930a3a993e17bd8138bf21f061cddfb137e7dedca06fb270d0964b5.webp', '3f9b59ad5d777951f2200c09d1890fe203ed720f9d865786539322a581760639.webp', 'a589928f29f3f26ebb3e9b8f9f1617456461ce153502a22b6eecde3f8bb27d41.webp'),
    galleryPhoto('Promarine Collagen Tripeptides', '8b08800bd0b91af60f5d87ae40475e21c2b8f6c0cc1fa6c28030f7160a398ffe.webp', '4e2658f423ed06aac216303d841414da10985827e849520c9188c5e417b20fe8.webp', '94fb85ede05796a506b54242a652e3f6faf5d0436996499b0a6a2c356d538cc2.webp'),
    galleryPhoto('Promarine Collagen Tripeptides', '400b14cb4a0ee035d021527d631a7f1c065028d4d2dcbe5c802e1740a4d1f776.webp', '4d825ba88fd33d08047db54237b2b54f6b6439c26747efd47bc9cc804e215364.webp', 'a58df2b777cab30cb46205f3c7de4dd4d8760a871d34b6e8f4dde10438520ba4.webp')
  ];

  const INGREDIENT_ROWS = [
    ['Vitamin C (ascorbyl palmitate)', '50 mg', '56%'],
    ['Bamboo (Bambusa vulgaris) extract', '7.5 mg', '-'],
    ['Manganese (manganese gluconate)', '0.3 mg', '13%'],
    ['Bamboo (Bambusa vulgaris) extract', '7.5 mg', '-'],
    ['Manganese (manganese gluconate)', '0.3 mg', '13%'],
    ['Bamboo (Bambusa vulgaris) extract', '7.5 mg', '-']
  ];

  /* Product Info, Type=How to Use (Rich components 3017:21562). */
  const HOW_TO_USE = {
    steps: [
      'Take 1 capsule a day until well-being improves',
      'In 3 rows, gently wipe with a dry, fluffy cloth',
      'Paint against the grain'
    ],
    video: {
      src: '../assets/product-top/collagen-hero.webp',
      time: '00:00:15',
      alt: 'Product video'
    },
    rows: [
      { title: 'Use it when', desc: 'Your skin gets dry and you feel exhausted' },
      { title: 'Allergens', desc: 'Penicillin, aspirin' },
      { title: 'Counter Indications', desc: 'Certain cosmetic or beauty treatments might be contraindicated for pregnant or breastfeeding mothers because of potential risks to the child' }
    ]
  };

  /* Product Info, Type=Manufactoring details (Rich components 3016:23177).
     The ingredient block sits after the five main rows, as in the component. */
  const MANUFACTURING = {
    rows: [
      { icon: 'location-pin', title: 'Country of Origin', desc: 'Germany, Australia' },
      { icon: 'delivery-package-01', title: 'Shipping weight', desc: '0.61 kg' },
      { icon: 'calendar', title: 'Expiration date', desc: '2 years from the date of manufacture' },
      { icon: 'safe', title: 'Storage method', desc: 'Store in a dry place, protected from direct sunlight, out of reach of children at a temperature not exceeding +25°C. After opening, store the bottle in the refrigerator' },
      { icon: 'location-globe', title: 'Region of register', desc: 'Source' }
    ],
    listTitle: 'Ingridient list ',
    list: 'Vitamin C (ascorbyl palmitate), bamboo extract (Bambusa vulgaris), manganese (manganese gluconate).',
    factsTitle: 'Supplement Facts',
    table: {
      head: ['Amount Per Serving 1 capsule', '%DV*'],
      rows: INGREDIENT_ROWS,
      note: '* Percent Daily Values are based on a 2.000 calorie diet'
    },
    legal: 'Dietary supplement. Not a medicine.'
  };

  const PRODUCT_TOP = {
    crumbs: ['Products', 'Beauty', 'Collagen Promarine Tripeptides'],
    category: 'Emu Oil',
    title: 'Promarine Collagen Tripeptides',
    sku: '#5710',
    note: '#5710, Emu Oil',
    rating: 3.4,
    caption: '25 ratings, 12 reviews',
    synopsis: [
      'Imagine your skin looking <b>smoother</b>, your hair <b>shinier</b>, your nails <b>stronger</b> – all in just one daily vial.',
      'Thousands already trust <b>Collagen Promarine Tripeptides</b> as their go-to beauty upgrade. Quick to take, delicious in taste, and scientifically formulated – your beauty from within starts here.'
    ],
    params: [
      { label: 'Release form:', value: '2 x 500 ml' }
    ],
    price: '81.25 USD',
    points: '+16 points',
    priceNote: '2 bottles / lasts 1 month',
    value: 1,
    prices: [
      { type: 'regular', title: 'Regular Price', price: '25 250 USD', checked: true },
      { type: 'club', title: 'Club Price', note: '25% Savings', price: '20 250 USD' }
    ],
    tabs: [
      { id: 'howto', title: 'How to use', html: ProductInfo.howToUse({ data: HOW_TO_USE }) },
      { id: 'manufacturing', title: 'Manufacturing details', html: ProductInfo.manufacturing({ data: MANUFACTURING }) }
    ]
  };

  document.getElementById('ppTop').innerHTML = ProductTop.render({
    level: 'h1',
    gallery: {
      images: GALLERY,
      options: { limit: 6, hideBadges: true }
    },
    data: PRODUCT_TOP
  });

  /* ---------- 6. Product Description ----------
     Same component as the Product Description block on the stand. The outer
     insets are the shared page gutter set by .mp-sec; the block adapts its inner
     layout to the platform: card first full width on mobile / tablet, two
     columns from 1024. */
  document.getElementById('ppDescription').innerHTML = ProductDescription.render({ data: {
    paragraphs: [
      { title: 'What it gives you', kind: 'bullet', list: [
        'You want radiant, well-hydrated skin that feels plump and youthful',
        'You’re looking for stronger nails and shinier hair without extra effort',
        'You value quick absorption and visible results with advanced tripeptides',
        'You prefer a clean formula: natural flavors, lactose-free, non-GMO, pescatarian-friendly',
        'Your beauty routine on the go'
      ]},
      { title: 'Why it is convenient', kind: 'icon', list: [
        'Visible results in only 7 days',
        'Can be combined with our Ocean glow face masks'
      ]},
      { title: 'What Collagen Promarine Tripeptides does for you',
        text: 'Collagen Promarine Tripeptides delivers 15,000 mg of advanced liquid collagen enriched with hyaluronic acid, hibiscus, white currant extract, and essential vitamins – supporting beauty from the inside out.',
        afterText: [
          { lead: 'Keeps your skin plump & radiant', detail: 'Locks in hydration and helps maintain elasticity' },
          { lead: 'Supports stronger nails & shinier hair', detail: 'With biotin and B-vitamins for daily care from within' },
          { lead: 'Boosts collagen production naturally', detail: 'Vitamin C contributes to normal collagen formation for skin structure' },
          { lead: 'Notice results faster', detail: 'Tripeptides with ultra-low molecular weight ensure optimal absorption' },
          { lead: 'Simple, clean & convenient', detail: 'Easy daily use, naturally flavored, non-GMO, pescatarian-friendly' }
        ] },
      { title: 'Benefits at a glance', kind: 'bullet', list: [
        'Keeps your skin plump & radiant — locks in hydration and helps maintain elasticity',
        'Supports stronger nails & shinier hair — with biotin and B-vitamins for daily care from within',
        'Boosts collagen production naturally — vitamin C contributes to normal collagen formation',
        'Notice results faster — tripeptides with ultra-low molecular weight ensure optimal absorption',
        'Simple, clean & convenient — easy daily use, naturally flavored, non-GMO'
      ]}
    ],
    features: {
      /* Generated tropical-rainforest portrait for this card; the hero image stays unchanged. */
      src: '../assets/product-top/description-portrait-1440.webp',
      alt: 'Woman with dewy skin surrounded by lush foliage in a rainforest',
      title: 'Clean & Conscious Beauty',
      items: ['Naturally flavored & sweetened', 'Suitable for pescatarians', 'Non-GMO']
    }
  }});

  /* ---------- Behaviour ----------
     Bind once for the whole page: chips, previews, "See more", the collapsible
     rows, "Show all", the counter and the price radio group are all driven by
     the stand's own handlers, scoped to the element they are given. */
  const page = document.querySelector('main');
  ProductTop.bind(page);
  PurchaseModule.bind(page);
})();
