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
