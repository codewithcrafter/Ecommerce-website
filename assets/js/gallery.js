/**
 * Portfolio Category Filters (delegated), Image Lightbox & Before/After Comparison Slider
 */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    // 1. Portfolio Category Filtering (delegated)
    document.addEventListener('click', function (e) {
      const btn = e.target.closest('.filter-pill[data-filter]');
      if (!btn) return;
      const filter = btn.getAttribute('data-filter');
      document.querySelectorAll('.filter-pill[data-filter]').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      document.querySelectorAll('[data-category]').forEach(function (item) {
        const cat = item.getAttribute('data-category');
        item.style.display = filter === 'all' || cat === filter ? '' : 'none';
      });
    });

    // 2. Image Lightbox Modal
    const lightbox = document.getElementById('galleryLightbox');
    const lbImg = document.getElementById('lightboxImage');
    const lbTitle = document.getElementById('lightboxTitle');
    const lbCat = document.getElementById('lightboxCategory');
    const lbClose = document.getElementById('lightboxClose');

    function closeLightbox() {
      if (lightbox) {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
      }
    }

    document.addEventListener('click', function (e) {
      const trigger = e.target.closest('[data-lightbox-src]');
      if (!trigger || !lightbox || !lbImg) return;
      e.preventDefault();
      lbImg.src = trigger.getAttribute('data-lightbox-src');
      lbImg.alt = trigger.getAttribute('data-lightbox-title') || 'Product photography preview';
      if (lbTitle) lbTitle.textContent = trigger.getAttribute('data-lightbox-title') || '';
      if (lbCat) lbCat.textContent = trigger.getAttribute('data-lightbox-cat') || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lightbox) {
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeLightbox();
    });

    if (lbImg) {
      lbImg.addEventListener('click', function () {
        lbImg.classList.toggle('zoomed');
      });
    }

    const videoLightbox = document.getElementById('videoLightbox');
    const videoPlayer = document.getElementById('videoLightboxPlayer');
    const videoClose = document.getElementById('videoLightboxClose');

    function closeVideoLightbox() {
      if (videoLightbox) videoLightbox.classList.remove('open');
      if (videoLightbox) videoLightbox.setAttribute('aria-hidden', 'true');
      if (videoPlayer) {
        videoPlayer.pause();
        videoPlayer.removeAttribute('src');
        videoPlayer.load();
      }
    }

    document.addEventListener('click', function (e) {
      const trigger = e.target.closest('[data-video-src]');
      if (!trigger || !videoLightbox || !videoPlayer) return;
      videoPlayer.src = trigger.getAttribute('data-video-src');
      videoPlayer.play().catch(function () {});
      videoLightbox.classList.add('open');
      videoLightbox.setAttribute('aria-hidden', 'false');
    });
    if (videoClose) videoClose.addEventListener('click', closeVideoLightbox);
    if (videoLightbox) {
      videoLightbox.addEventListener('click', function (e) {
        if (e.target === videoLightbox) closeVideoLightbox();
      });
    }

    // 3. Before / After Interactive Comparison Slider
    document.querySelectorAll('[data-ba-slider]').forEach(function (wrapper) {
      const range = wrapper.querySelector('.ba-range');
      const beforeLayer = wrapper.querySelector('.ba-before-layer');
      const beforeImg = beforeLayer ? beforeLayer.querySelector('img') : null;
      const handle = wrapper.querySelector('.ba-handle');

      function syncWidth() {
        if (beforeImg) {
          beforeImg.style.width = wrapper.offsetWidth + 'px';
        }
      }

      function updateSlider(val) {
        const pct = Math.max(0, Math.min(100, Number(val)));
        if (beforeLayer) beforeLayer.style.width = pct + '%';
        if (handle) handle.style.left = pct + '%';
      }

      syncWidth();
      window.addEventListener('resize', syncWidth);
      if (range) {
        updateSlider(range.value || 50);
        range.addEventListener('input', function () {
          updateSlider(range.value);
        });
      }
    });
  });
})();
