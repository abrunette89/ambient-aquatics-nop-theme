// Small runtime to power .liquid-btn effect
(function(){
  try {
    if (typeof window === 'undefined') return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const buttons = document.querySelectorAll('.liquid-btn');
    if (!buttons || buttons.length === 0) return;

    buttons.forEach(btn => {
      // mark idle by default so we can fade highlights
      btn.classList.add('is-idle');

      const update = (e) => {
        const rect = btn.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        btn.style.setProperty('--liquid-x', x + '%');
        btn.style.setProperty('--liquid-y', y + '%');
        btn.classList.remove('is-idle');
      };

      const handleLeave = () => {
        btn.classList.add('is-idle');
      };

      btn.addEventListener('pointermove', update);
      btn.addEventListener('pointerenter', update);
      btn.addEventListener('pointerleave', handleLeave);
    });
  } catch (e) {
    console.error('liquid-btn init error', e);
  }
})();
