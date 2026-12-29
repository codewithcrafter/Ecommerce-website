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
        if (filter === 'all') {
          item.style.display = item.hasAttribute('data-featured-hidden') ? 'none' : '';
        } else {
          item.style.display = cat === filter ? '' : 'none';
        }
      });
    });

    // 1b. Services Group Filtering (services.html)
    document.addEventListener('click', function (e) {
      const btn = e.target.closest('.filter-pill[data-service-filter]');
      if (!btn) return;
      const group = btn.getAttribute('data-service-filter');
      document.querySelectorAll('.filter-pill[data-service-filter]').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      document.querySelectorAll('[data-service-group]').forEach(function (card) {
        const itemGroup = card.getAttribute('data-service-group');
        card.style.display = group === 'all' || itemGroup === group ? '' : 'none';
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

    // 4. Prevent unwanted cropping or stretching on portrait photos across frames
    function markOrientation(img) {
      if (!img || !img.naturalWidth || !img.naturalHeight) return;
      const isPortrait = img.naturalHeight > img.naturalWidth * 1.05;
      img.classList.toggle('is-portrait', isPortrait);
      const frame = img.closest('.blog-lead-image, .blog-inline-image, .service-overview-image, .service-showcase-media');
      if (frame) frame.classList.toggle('has-portrait-img', isPortrait);
    }

    function observeImageOrientations(scope) {
      (scope || document)
        .querySelectorAll('.card-media img, .blog-card-image img, .blog-lead-image img, .blog-inline-image img, .service-showcase-media img, .service-overview-image img')
        .forEach(function (img) {
          if (img.complete) {
            markOrientation(img);
          } else {
            img.addEventListener('load', function () {
              markOrientation(img);
            }, { once: true });
          }
        });
    }

    observeImageOrientations(document);

    const dynamicGrids = document.querySelectorAll('#portfolio-grid-mount, #services-grid-mount, #blog-grid-mount');
    if (dynamicGrids.length && window.MutationObserver) {
      const mo = new MutationObserver(function (mutations) {
        mutations.forEach(function (m) {
          if (m.target) observeImageOrientations(m.target);
        });
      });
      dynamicGrids.forEach(function (grid) { mo.observe(grid, { childList: true }); });
    }

    // 5. Before / After Interactive Comparison Slider
    document.querySelectorAll('[data-ba-slider]').forEach(function (wrapper) {
      const range = wrapper.querySelector('.ba-range');
      const afterImg = wrapper.querySelector('.ba-img');
      const beforeLayer = wrapper.querySelector('.ba-before-layer');
      const beforeImg = beforeLayer ? beforeLayer.querySelector('img') : null;
      const handle = wrapper.querySelector('.ba-handle');

      function syncWidth() {
        if (beforeImg && wrapper.offsetWidth > 0 && wrapper.offsetHeight > 0) {
          beforeImg.style.width = wrapper.offsetWidth + 'px';
          beforeImg.style.height = wrapper.offsetHeight + 'px';
        }
      }

      function updateSlider(val) {
        const pct = Math.max(0, Math.min(100, Number(val)));
        if (beforeLayer) beforeLayer.style.width = pct + '%';
        if (handle) handle.style.left = pct + '%';
      }

      syncWidth();
      if (afterImg && !afterImg.complete) afterImg.addEventListener('load', syncWidth, { once: true });
      if (beforeImg && !beforeImg.complete) beforeImg.addEventListener('load', syncWidth, { once: true });
      if (window.ResizeObserver) {
        new ResizeObserver(syncWidth).observe(wrapper);
      }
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
