/* Product certificates — RFD Product Page ES 2.0, Certificate component
 * I11793:117934;2462:9679;2447:6872;2447:6848 (Section 11793:117934).
 * The component HTML is placed as the single Col of a standard one-column Section,
 * so this module only owns the component markup and exposes it to the Section renderer.
 */
(function () {
  'use strict';

  const CERTIFICATES_HTML = `
    <div class="product-certificates" aria-labelledby="certificates-title">
      <div class="product-certificates__surface">
        <img class="product-certificates__photo" alt="" width="1920" height="540" loading="lazy" decoding="async"
             src="../assets/product-top/certificate-photo.webp">
        <div class="product-certificates__copy">
          <h2 id="certificates-title" class="product-certificates__title">This product has been clinically\u00a0certified</h2>
          <button class="product-certificates__link" type="button" aria-controls="product-certificates">See certificates</button>
        </div>
      </div>
    </div>`;

  window.ProductCertificates = { html: CERTIFICATES_HTML };
})();
