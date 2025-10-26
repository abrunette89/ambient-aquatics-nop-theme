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

// Main JavaScript file for BlankCustom theme
(function() {
    'use strict';
    
    // Theme initialization
    function initTheme() {
        console.log('BlankCustom theme loaded');
        
        // Add your custom JavaScript here
        initMobileMenu();
        initScrollEffects();
        initComingSoon();
    }
    
    // Mobile menu functionality
    function initMobileMenu() {
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        const nav = document.querySelector('.nav');
        
        if (mobileToggle && nav) {
            mobileToggle.addEventListener('click', function() {
                nav.classList.toggle('active');
            });
        }
    }
    
    // Scroll effects
    function initScrollEffects() {
        window.addEventListener('scroll', function() {
            const header = document.querySelector('.header');
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
    
    // Coming Soon page functionality
    function initComingSoon() {
        const button = document.querySelector('.btn-notify');
        const emailInput = document.querySelector('input[type="email"]');
        
        if (button && emailInput) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const email = emailInput.value.trim();
                
                if (email && isValidEmail(email)) {
                    // Show success message
                    showNotification('Thank you! We\'ll notify you when we launch.', 'success');
                    emailInput.value = '';
                    
                    // Optional: Send email to your backend
                    // submitEmail(email);
                } else {
                    showNotification('Please enter a valid email address.', 'error');
                    emailInput.focus();
                }
            });
            
            // Add enter key support
            emailInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    button.click();
                }
            });
        }
        
        // Initialize floating animations
        initFloatingAnimations();
    }
    
    // Email validation helper
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Notification system
    function showNotification(message, type) {
        // Remove existing notifications
        const existingNotif = document.querySelector('.notification');
        if (existingNotif) {
            existingNotif.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            color: white;
            font-family: 'Oxygen', sans-serif;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 400px;
        `;
        
        if (type === 'success') {
            notification.style.background = 'linear-gradient(135deg, #41EAD4, #20b2aa)';
        } else {
            notification.style.background = 'linear-gradient(135deg, #FF0022, #B91372)';
        }
        
        // Add to page
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Add close functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(400px)';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }
    
    // Initialize floating animations for background elements
    function initFloatingAnimations() {
        const floatingElements = document.querySelectorAll('.absolute > div[class*="animate-"]');
        floatingElements.forEach((el, index) => {
            el.style.animationDelay = (index * 0.5) + 's';
            
            // Add random subtle movement
            const randomDelay = Math.random() * 2;
            const randomDuration = 4 + Math.random() * 4; // 4-8 seconds
            
            el.style.animationDelay = randomDelay + 's';
            el.style.animationDuration = randomDuration + 's';
        });
    }
    
    // Optional: Function to submit email to backend
    function submitEmail(email) {
        // Example implementation - replace with your actual endpoint
        fetch('/api/newsletter/subscribe', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email: email })
        })
        .then(response => response.json())
        .then(data => {
            console.log('Email submitted successfully:', data);
        })
        .catch(error => {
            console.error('Error submitting email:', error);
        });
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTheme);
    } else {
        initTheme();
    }
})();

// Store closed steady GSAP animation
// This script expects GSAP (gsap + ScrollTrigger if needed) to already be loaded on the page.
// It targets the `.uc-content` card inside the store-closed page and applies a subtle, continuous breathing glow + slow vertical bob.

;(function () {
  if (typeof window === 'undefined') return;
  if (!window.gsap) return; // GSAP not present

  try {
    const el = document.querySelector('.uc-content');
    if (!el) return;

    // subtle box/glow pulse (breathing)
    gsap.to(el, {
      boxShadow: '0 18px 48px rgba(0,0,0,0.35), 0 0 36px rgba(62, 189, 120, 0.18)',
      duration: 1.8,
      ease: 'power1.inOut',
      repeat: -1,
      yoyo: true,
      // start from a slightly dimmer state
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

    // slight hue/brightness shift using CSS filter if supported
    gsap.to(el, {
      filter: 'brightness(1.05) drop-shadow(0 0 18px rgba(62, 189, 120, 0.12))',
      duration: 3.6,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      overwrite: true
    });
  } catch (e) {
    // fail silently
    console.error('store-closed-anim error', e);
  }
})();
