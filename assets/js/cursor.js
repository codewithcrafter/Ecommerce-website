/**
 * Custom Circular Cursor, Smooth Follower, Media Scaling & Magnetic Buttons
 * Disabled automatically on touch devices and reduced-motion preferences.
 */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!finePointer || reducedMotion) {
      return;
    }

    const ring = document.createElement('div');
    ring.className = 'custom-cursor-ring';
    ring.setAttribute('aria-hidden', 'true');

    const dot = document.createElement('div');
    dot.className = 'custom-cursor-dot';
    dot.setAttribute('aria-hidden', 'true');

    document.body.appendChild(ring);
    document.body.appendChild(dot);
    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let animationFrame = null;

    window.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        visible = true;
      }
      if (animationFrame === null) animationFrame = requestAnimationFrame(tick);
    });

    document.addEventListener('mouseleave', function () {
      ring.style.opacity = '0';
      dot.style.opacity = '0';
    });

    document.addEventListener('mouseenter', function () {
      ring.style.opacity = '0.82';
      dot.style.opacity = '1';
    });

    function tick() {
      animationFrame = null;
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = 'translate3d(' + ringX + 'px, ' + ringY + 'px, 0) translate(-50%, -50%)';
      dot.style.transform = 'translate3d(' + (mouseX - 3.5) + 'px, ' + (mouseY - 3.5) + 'px, 0)';
      if (Math.abs(mouseX - ringX) > 0.1 || Math.abs(mouseY - ringY) > 0.1) {
        animationFrame = requestAnimationFrame(tick);
      }
    }

    // Interactive cursor state over buttons vs media
    document.addEventListener('mouseover', function (e) {
      const target = e.target;
      if (target.closest('img, .card-media, .video-frame, .ba-wrapper')) {
        ring.classList.add('is-hover-media');
        ring.classList.remove('is-hover-btn');
      } else if (target.closest('a, button, .btn, .filter-pill')) {
        ring.classList.add('is-hover-btn');
        ring.classList.remove('is-hover-media');
      } else {
        ring.classList.remove('is-hover-btn', 'is-hover-media');
      }
    });

    // Magnetic button pull effect
    document.querySelectorAll('.btn-magnetic').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        const rect = btn.getBoundingClientRect();
        const relX = (e.clientX - rect.left - rect.width / 2) * 0.18;
        const relY = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = 'translate3d(' + relX.toFixed(1) + 'px, ' + relY.toFixed(1) + 'px, 0)';
      });
      btn.addEventListener('mouseleave', function () {
        btn.style.transform = '';
      });
    });
  });
})();
