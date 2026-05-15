<style>
  /* =========================================
     CUSTOM FONT FOR TEXT CONTENT ONLY
     ========================================= */

  [data-automation-id="CanvasZone"] p,
  [data-automation-id="CanvasZone"] div,
  [data-automation-id="CanvasZone"] a,
  [data-automation-id="CanvasZone"] li,
  [data-automation-id="CanvasZone"] td,
  [data-automation-id="CanvasZone"] th,
  [data-automation-id="CanvasZone"] label,
  [data-automation-id="CanvasZone"] input,
  [data-automation-id="CanvasZone"] textarea,
  [data-automation-id="CanvasZone"] button,
  [data-automation-id="CanvasZone"] h1,
  [data-automation-id="CanvasZone"] h2,
  [data-automation-id="CanvasZone"] h3,
  [data-automation-id="CanvasZone"] h4,
  [data-automation-id="CanvasZone"] h5,
  [data-automation-id="CanvasZone"] h6,
  [data-automation-id="CanvasZone"] span:not(.ms-Icon):not([class*="ms-Icon--"]) {
    font-family: 'FKGrotesk-Regular', sans-serif !important;
  }

  /* =========================================
     PRESERVE SHAREPOINT / FLUENT ICONS
     ========================================= */

  [data-automation-id="CanvasZone"] .ms-Icon,
  [data-automation-id="CanvasZone"] [class*="ms-Icon--"],
  [data-automation-id="CanvasZone"] .fa,
  [data-automation-id="CanvasZone"] .fas,
  [data-automation-id="CanvasZone"] .far,
  [data-automation-id="CanvasZone"] .fab,
  [data-automation-id="CanvasZone"] i,
  [data-automation-id="CanvasZone"] svg {
    font-family: "FabricMDL2Icons" !important;
  }

  /* =========================================
     FIX ICONS USING ::before
     ========================================= */

  [data-automation-id="CanvasZone"] .ms-Icon::before,
  [data-automation-id="CanvasZone"] [class*="ms-Icon--"]::before {
    font-family: "FabricMDL2Icons" !important;
  }

  /* =========================================
     QUICK LINKS ICON FIX
     ========================================= */

  [data-automation-id="CanvasZone"] [data-automationid="quick-links"] span,
  [data-automation-id="CanvasZone"] [class*="quickLinks"] span,
  [data-automation-id="CanvasZone"] [class*="quick-links"] span,
  [data-automation-id="CanvasZone"] [class*="quicklinks"] span {
    font-family: "FabricMDL2Icons" !important;
  }
</style>

<script>
(function () {

  const FONT = "'FKGrotesk-Regular', sans-serif";

  const ICON_SELECTORS = [
    '.ms-Icon',
    '[class*="ms-Icon--"]',
    '.fa',
    '.fas',
    '.far',
    '.fab',
    'i',
    'svg',
    '[data-automationid="quick-links"] span',
    '[class*="quickLinks"] span',
    '[class*="quick-links"] span',
    '[class*="quicklinks"] span'
  ];

  function isIcon(el) {
    return ICON_SELECTORS.some(selector => {
      try {
        return el.matches(selector) || el.closest(selector);
      } catch (e) {
        return false;
      }
    });
  }

  function applyFont() {

    const canvas = document.querySelector('[data-automation-id="CanvasZone"]');

    if (!canvas) return;

    canvas.querySelectorAll('*').forEach(el => {

      if (isIcon(el)) {
        el.style.setProperty(
          'font-family',
          'FabricMDL2Icons',
          'important'
        );
        return;
      }

      el.style.setProperty(
        'font-family',
        FONT,
        'important'
      );

    });
  }

  applyFont();

  const observer = new MutationObserver(() => {
    applyFont();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  [500, 1000, 2000, 3000].forEach(delay => {
    setTimeout(applyFont, delay);
  });

})();
</script>