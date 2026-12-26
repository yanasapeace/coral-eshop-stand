/* Product certificates — RFD Product Page ES 2.0, section 13321:659708.
 * Banner fills its available section width at 768/960/1120/1240/1440/1640 px.
 * Only this container's size and independent C3 tokens control the responsive layout. */
(function () {
  'use strict';

  const host = document.getElementById('ppCertificates');
  if (!host) return;

  host.classList.add('product-certificates');
  host.innerHTML = `
    <section class="product-certificates__surface c3-section" aria-labelledby="certificates-title">
      <img class="product-certificates__photo" alt="" width="1920" height="540" loading="lazy" decoding="async"
           src="../assets/product-top/certificates.webp">
      <div class="product-certificates__copy c3-header c3-header--tag--h2">
        <h2 id="certificates-title" class="product-certificates__title c3-header__label">This product has been clinically\u00a0certified</h2>
        <a class="product-certificates__link c3-button c3-button--size--md c3-button--link" href="#product-certificates" aria-controls="product-certificates">
          <span class="c3-button__label">See certificates</span>
        </a>
      </div>
    </section>`;
  host.addEventListener('click', function (event) {
    if (event.target.closest('a, button')) event.preventDefault();
  });
})();
