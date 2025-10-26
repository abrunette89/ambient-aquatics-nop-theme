/**
 * Minimal header script: mobile menu open/close only.
 * Header auto-hide/GSAP removed per request.
 */
(function() {
    'use strict';

    // Open mobile menu (works with jQuery or vanilla)
    window.openMobileMenu = function() {
        if (window.jQuery) {
            window.jQuery('.hamburger').addClass('active');
            window.jQuery('#mobileMenu').addClass('active');
            window.jQuery('.mobile-menu-overlay').addClass('active');
            window.jQuery('body').css('overflow', 'hidden');
            return;
        }
        var ham = document.querySelector('.hamburger');
        var menu = document.getElementById('mobileMenu');
        var overlay = document.querySelector('.mobile-menu-overlay');
        if (ham) ham.classList.add('active');
        if (menu) menu.classList.add('active');
        if (overlay) overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    // Close mobile menu (works with jQuery or vanilla)
    window.closeMobileMenu = function() {
        if (window.jQuery) {
            window.jQuery('.hamburger').removeClass('active');
            window.jQuery('#mobileMenu').removeClass('active');
            window.jQuery('.mobile-menu-overlay').removeClass('active');
            window.jQuery('body').css('overflow', '');
            return;
        }
        var ham = document.querySelector('.hamburger');
        var menu = document.getElementById('mobileMenu');
        var overlay = document.querySelector('.mobile-menu-overlay');
        if (ham) ham.classList.remove('active');
        if (menu) menu.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    // ESC to close mobile menu
    function onReady(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
    onReady(function() {
        window.addEventListener('keydown', function(e) {
            var key = e.key || e.keyCode;
            if (key === 'Escape' || key === 'Esc' || key === 27) {
                var menu = document.getElementById('mobileMenu');
                var isActive = false;
                if (menu) isActive = (menu.classList && menu.classList.contains('active')) || (window.jQuery && window.jQuery(menu).hasClass('active'));
                if (isActive) window.closeMobileMenu();
            }
        });
    });

})();
