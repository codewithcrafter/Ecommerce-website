/**
 * Scroll Reveal Animations, Animated Counters & Page Transitions
 */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    document.body.classList.add('page-ready');

    const revealNodes = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealNodes.length) {
      const revealObserver = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      revealNodes.forEach(function (el) {
        const siblings = el.parentElement ? el.parentElement.querySelectorAll('.reveal') : [];
        const index = Array.prototype.indexOf.call(siblings, el);
        if (index >= 0) el.style.setProperty('--reveal-delay', Math.min(index * 70, 280) + 'ms');
        revealObserver.observe(el);
      });
    } else {
      revealNodes.forEach(function (el) {
        el.classList.add('revealed');
      });
    }

    // Animated Counters
    const counters = document.querySelectorAll('[data-counter]');
    function animateCounter(el) {
      const target = parseInt(el.getAttribute('data-counter'), 10) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1100;
      const start = performance.now();

      function frame(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.round(target * eased);
        el.textContent = val + suffix;
        if (progress < 1) {
          requestAnimationFrame(frame);
        } else {
          el.textContent = target + suffix;
        }
      }
      requestAnimationFrame(frame);
    }

    if ('IntersectionObserver' in window && counters.length) {
      const counterObserver = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach(function (c) {
        counterObserver.observe(c);
      });
    } else {
      counters.forEach(animateCounter);
    }
  });
})();
