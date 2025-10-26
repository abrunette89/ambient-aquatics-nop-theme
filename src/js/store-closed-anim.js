// Store closed steady GSAP animation
// Uses the theme's brand color (via CSS custom properties when available)
// and respects the user's prefers-reduced-motion setting.
;(function () {
  if (typeof window === 'undefined') return;

  // accessibility: respect reduced motion
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  if (!window.gsap) return; // GSAP not present

  try {
    const el = document.querySelector('.uc-content');
    if (!el) return;

    // Helper: read a CSS variable from :root and fallback to a hex
    const cssRoot = getComputedStyle(document.documentElement || document.body);
    let brand = (cssRoot.getPropertyValue('--brand-500') || cssRoot.getPropertyValue('--brand') || cssRoot.getPropertyValue('--brand-primary') || '').trim();

    // fallback if CSS var not present
    if (!brand) {
      brand = '#409cff'; // theme fallback (matches $brand in SCSS)
    }

    // normalize hex -> rgba helper
    function hexToRgba(hex, alpha) {
      if (!hex) return `rgba(64,156,255,${alpha})`;
      hex = hex.trim();
      // if already rgb/rgba return with replaced alpha
      if (/^rgba?\(/i.test(hex)) {
        // return rgb/rgba string but ensure rgba with alpha
        const nums = hex.replace(/[^0-9.,]/g, '').split(',').map(n => n.trim());
        const r = nums[0]||64, g = nums[1]||156, b = nums[2]||255;
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
      }
      // remove #
      if (hex.charAt(0) === '#') hex = hex.slice(1);
      if (hex.length === 3) {
        hex = hex.split('').map(c => c + c).join('');
      }
      const int = parseInt(hex, 16);
      const r = (int >> 16) & 255;
      const g = (int >> 8) & 255;
      const b = int & 255;
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    const brandGlow = hexToRgba(brand, 0.18);
    const brandGlowStrong = hexToRgba(brand, 0.55);
    const brandDrop = hexToRgba(brand, 0.12);

    // subtle box/glow pulse (breathing) - GSAP manages the glow now
    gsap.to(el, {
      boxShadow: `0 18px 48px rgba(0,0,0,0.35), 0 0 36px ${brandGlow}`,
      duration: 1.8,
      ease: 'power1.inOut',
      repeat: -1,
      yoyo: true,
      overwrite: true
    });

    // soft vertical bob
    gsap.to(el, {
      y: 6,
      duration: 3.6,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      overwrite: true
    });

    // slight brightness + drop-shadow using brand color
    gsap.to(el, {
      filter: `brightness(1.05) drop-shadow(0 0 18px ${brandDrop})`,
      duration: 3.6,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      overwrite: true
    });
  } catch (e) {
    // fail silently but surface to console for debugging
    console.error('store-closed-anim error', e);
  }
})();
