/**
 * Scroll Reveal Animations, Animated Counters & Page Transitions
 */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    document.body.classList.add('page-ready');

    const revealNodes = document.querySelectorAll('.reveal');
    function isNearViewport(el) {
      const rect = el.getBoundingClientRect();
      return rect.top <= window.innerHeight + 160;
    }

    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: '0px 0px 120px 0px' }
      );

      function observeRevealNode(el) {
        if (el.classList.contains('revealed')) return;
        const siblings = el.parentElement ? el.parentElement.querySelectorAll('.reveal') : [];
        const index = Array.prototype.indexOf.call(siblings, el);
        if (index >= 0) el.style.setProperty('--reveal-delay', Math.min(index * 55, 220) + 'ms');
        if (isNearViewport(el)) {
          window.requestAnimationFrame(function () {
            el.classList.add('revealed');
          });
        } else {
          revealObserver.observe(el);
        }
      }

      revealNodes.forEach(observeRevealNode);

      if (window.MutationObserver) {
        const mo = new MutationObserver(function (mutations) {
          mutations.forEach(function (m) {
            m.addedNodes.forEach(function (node) {
              if (node.nodeType !== 1) return;
              if (node.classList && node.classList.contains('reveal')) observeRevealNode(node);
              if (node.querySelectorAll) node.querySelectorAll('.reveal').forEach(observeRevealNode);
            });
          });
        });
        mo.observe(document.body, { childList: true, subtree: true });
      }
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
