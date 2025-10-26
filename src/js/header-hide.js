// Header auto-hide on scroll: hides header when scrolling down, shows when scrolling up.
// Uses GSAP if available for smooth easing; falls back to simple CSS transform.
// Respects prefers-reduced-motion and avoids hiding when the mobile menu is open.
(function () {
  if (typeof window === 'undefined') return;

  // Respect reduced motion
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  var header = document.querySelector('.site-header') || document.getElementById('mainHeader');
  if (!header) return;

  var lastScroll = window.scrollY || 0;
  var ticking = false;
  var hidden = false;

  function isMobileMenuOpen() {
    var menu = document.getElementById('mobileMenu');
    var overlay = document.querySelector('.mobile-menu-overlay');
    if (menu && (menu.classList && menu.classList.contains('active'))) return true;
    if (overlay && (overlay.classList && overlay.classList.contains('active'))) return true;
    return false;
  }

  function showHeader(useGsap) {
    if (!hidden) return;
    hidden = false;
    if (useGsap && window.gsap) {
      gsap.to(header, { y: 0, duration: 0.45, ease: 'power2.out' });
    } else {
      header.style.transform = 'translateY(0)';
      header.style.transition = 'transform 0.35s ease-out';
    }
  }

  function hideHeader(useGsap) {
    if (hidden) return;
    hidden = true;
    var offset = -(header.offsetHeight || 80);
    if (useGsap && window.gsap) {
      gsap.to(header, { y: offset, duration: 0.45, ease: 'power2.out' });
    } else {
      header.style.transform = 'translateY(' + offset + 'px)';
      header.style.transition = 'transform 0.35s ease-out';
    }
  }

  function onScroll() {
    if (isMobileMenuOpen()) {
      // keep header visible while mobile menu is open
      showHeader(!!window.gsap);
      lastScroll = window.scrollY || 0;
      return;
    }

    var current = window.scrollY || 0;
    var delta = current - lastScroll;

    // small deadzone to avoid jitter
    if (Math.abs(delta) < 8) {
      ticking = false;
      return;
    }

    if (delta > 0 && current > 120) {
      // scrolling down
      hideHeader(!!window.gsap);
    } else if (delta < 0) {
      // scrolling up
      showHeader(!!window.gsap);
    }

    lastScroll = current;
    ticking = false;
  }

  function requestTick() {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }

  // init: ensure header has will-change/transform origin for smooth animation
  header.style.willChange = 'transform';
  header.style.transform = 'translateY(0)';

  // Listen for scroll
  window.addEventListener('scroll', requestTick, { passive: true });

  // Also reveal header when resizing to avoid it stuck off-screen
  window.addEventListener('resize', function () {
    showHeader(!!window.gsap);
  });

  // Expose for debugging
  window.__themeShowHeader = showHeader;
  window.__themeHideHeader = hideHeader;
})();
