/**
 * Page-Specific Dynamic Content Renderers powered by window.STUDIO_DATA
 * Populates Services, Portfolio, Videos, Blogs, Testimonials/Standards, FAQs,
 * Service Details (?slug=...), and Blog Details (?slug=...) before reveal observers attach.
 */
(function () {
  const D = window.STUDIO_DATA;
  const UI = window.STUDIO_UI;
  if (!D || !UI) return;
  const esc = UI.esc;

  function responsiveImage(src, prioritize, columns) {
    const image = esc(src);
    const sizes = columns === 4
      ? '(max-width: 680px) calc(100vw - 2rem), (max-width: 1100px) calc((100vw - 4rem) / 2), (max-width: 1240px) calc((100vw - 7rem) / 4), 292px'
      : '(max-width: 680px) calc(100vw - 2rem), (max-width: 960px) calc((100vw - 4.25rem) / 2), (max-width: 1240px) calc((100vw - 6rem) / 3), 381px';
    return (
      'src="' + image + '" srcset="' + image.replace(/\.webp$/i, '-480.webp') + ' 480w, ' + image +
      ' 960w" sizes="' + sizes + '" decoding="async" loading="' + (prioritize ? 'eager' : 'lazy') + '"' +
      (prioritize ? ' fetchpriority="high"' : '')
    );
  }

  function getParam(name) {
    try {
      return new URLSearchParams(window.location.search).get(name) || '';
    } catch (err) {
      return '';
    }
  }

  // 1. Services Grid (used on index.html & services.html)
  const servicesMount = document.getElementById('services-grid-mount');
  if (servicesMount) {
    servicesMount.innerHTML = D.services
      .map(function (srv, index) {
        const prioritize = index === 0 && document.body.getAttribute('data-nav') === 'services';
        return (
          '<article class="card reveal">' +
          '<div class="card-media">' +
          '<img ' + responsiveImage(srv.image, prioritize, 3) + ' alt="' + esc(srv.title) + ' in Delhi">' +
          '<span class="card-badge">' + esc(srv.badge) + '</span>' +
          '</div>' +
          '<div class="card-body">' +
          '<h3 class="card-title">' + esc(srv.title) + '</h3>' +
          '<p class="card-text">' + esc(srv.shortDescription) + '</p>' +
          '<div class="card-meta">' +
          '<span>Turnaround: ' + esc(srv.turnaround) + '</span>' +
          '<a class="link-arrow" href="service-details.html?slug=' + encodeURIComponent(srv.slug) + '">Details &rarr;</a>' +
          '</div></div></article>'
        );
      })
      .join('');
  }

  // 2. Portfolio Category Filters & Grid (index.html & portfolio.html)
  const filterMount = document.getElementById('portfolio-filter-mount');
  if (filterMount) {
    filterMount.innerHTML =
      '<button type="button" class="filter-pill active" data-filter="all">All Categories</button>' +
      D.portfolioCategories
        .map(function (c) {
          return '<button type="button" class="filter-pill" data-filter="' + esc(c.slug) + '">' + esc(c.name) + '</button>';
        })
        .join('');
  }

  const portfolioMount = document.getElementById('portfolio-grid-mount');
  if (portfolioMount) {
    const limit = parseInt(portfolioMount.getAttribute('data-limit') || '0', 10);
    const list = limit > 0 ? D.portfolioItems.slice(0, limit) : D.portfolioItems;
    portfolioMount.innerHTML = list
      .map(function (item, index) {
        const prioritize = index === 0 && document.body.getAttribute('data-nav') === 'portfolio';
        return (
          '<article class="card reveal" data-category="' + esc(item.categorySlug) + '">' +
          '<a href="' + esc(item.image) + '" class="card-media" style="display:block;" ' +
          'data-lightbox-src="' + esc(item.image) + '" data-lightbox-title="' + esc(item.title) + '" data-lightbox-cat="' + esc(item.categoryName) + '">' +
          '<img ' + responsiveImage(item.image, prioritize, 4) + ' alt="' + esc(item.title) + '">' +
          '<span class="card-badge">' + esc(item.categoryName) + '</span></a>' +
          '<div class="card-body">' +
          '<h3 class="card-title" style="font-size:1.02rem;">' + esc(item.title) + '</h3>' +
          '<p class="card-text" style="font-size:.86rem;margin-bottom:.6rem;">' + esc(item.description) + '</p>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;font-size:.78rem;">' +
          '<span style="color:var(--text-muted);font-weight:600;">' + esc(item.client) + '</span>' +
          '<a href="booking.html" class="link-arrow" style="font-size:.82rem;">Book Similar &rarr;</a>' +
          '</div></div></article>'
        );
      })
      .join('');
  }

  // 3. Video Showcase Grid (index.html & portfolio.html)
  const videoMount = document.getElementById('video-grid-mount');
  if (videoMount) {
    videoMount.innerHTML = D.videos
      .map(function (v) {
        return (
          '<article class="video-card reveal">' +
          '<div class="video-frame">' +
          '<video muted loop playsinline preload="none" poster="' + esc(v.poster) + '">' +
          '<source src="' + esc(v.video) + '" type="video/mp4">' +
          '</video>' +
          '<button type="button" class="video-popup-trigger" data-video-src="' + esc(v.video) + '" data-video-title="' + esc(v.title) + '" aria-label="Play ' + esc(v.title) + '">&#9654;</button>' +
          '</div>' +
          '<div class="card-body">' +
          '<span style="font-size:.76rem;font-weight:700;color:var(--accent);text-transform:uppercase;">' + esc(v.category) + '</span>' +
          '<h3 class="card-title" style="margin-top:.3rem;">' + esc(v.title) + '</h3>' +
          '<p class="card-text" style="margin:0;">' + esc(v.description) + '</p>' +
          '</div></article>'
        );
      })
      .join('');
  }

  // 4. Testimonials or Verified Studio Standards (index.html)
  const testMount = document.getElementById('testimonials-mount');
  if (testMount) {
    if (D.testimonials && D.testimonials.length > 0) {
      testMount.innerHTML = D.testimonials
        .map(function (t) {
          const stars = '&#9733;'.repeat(Math.max(1, Math.min(5, t.rating || 5)));
          return (
            '<article class="card reveal" style="padding:1.75rem;">' +
            '<div style="color:var(--accent);font-weight:800;margin-bottom:.75rem;">' + stars + '</div>' +
            '<p class="card-text" style="font-size:.98rem;color:var(--text-primary);">"' + esc(t.quote) + '"</p>' +
            '<div style="padding-top:.85rem;border-top:1px solid var(--border-subtle);">' +
            '<strong style="display:block;">' + esc(t.clientName) + '</strong>' +
            '<span style="font-size:.83rem;color:var(--text-muted);">' + esc([t.clientRole, t.company].filter(Boolean).join(' · ')) + '</span>' +
            '</div></article>'
          );
        })
        .join('');
    } else {
      testMount.innerHTML =
        '<article class="card reveal" style="padding:1.75rem;">' +
        '<h3 class="card-title">Tailored Light Architecture</h3>' +
        '<p class="card-text" style="margin:0;">Every material—frosted glass, brushed aluminum, fine gold, or matte packaging—is lit with custom scrims and negative fill for natural form.</p>' +
        '</article>' +
        '<article class="card reveal" style="padding:1.75rem;">' +
        '<h3 class="card-title">Calibrated Color Fidelity</h3>' +
        '<p class="card-text" style="margin:0;">Color-checker targets and calibrated monitors keep apparel swatches, cosmetics shades, and brand packaging accurate from camera to checkout.</p>' +
        '</article>' +
        '<article class="card reveal" style="padding:1.75rem;">' +
        '<h3 class="card-title">Marketplace &amp; Brand Ready</h3>' +
        '<p class="card-text" style="margin:0;">All final assets ship with clean sRGB profiles, crisp web sizing, and authentic visual standards without fabricated claims.</p>' +
        '</article>';
    }
  }

  // 5. Blogs Listing & Category Filter (index.html & blog.html)
  const blogFilterMount = document.getElementById('blog-filter-mount');
  const blogMount = document.getElementById('blog-grid-mount');
  if (blogMount) {
    const activeCat = getParam('category');
    if (blogFilterMount) {
      blogFilterMount.innerHTML =
        '<a href="blog.html" class="filter-pill ' + (!activeCat ? 'active' : '') + '">All Topics</a>' +
        D.blogCategories
          .map(function (c) {
            return '<a href="blog.html?category=' + encodeURIComponent(c.slug) + '" class="filter-pill ' + (activeCat === c.slug ? 'active' : '') + '">' + esc(c.name) + '</a>';
          })
          .join('');
    }

    const filteredBlogs = activeCat
      ? D.blogs.filter(function (b) { return b.categorySlug === activeCat; })
      : D.blogs;

    blogMount.innerHTML = filteredBlogs
      .map(function (post, index) {
        const prioritize = index === 0 && document.body.getAttribute('data-nav') === 'blog';
        return (
          '<article class="card reveal">' +
          '<a href="blog-details.html?slug=' + encodeURIComponent(post.slug) + '" class="card-media" style="display:block;">' +
          '<img ' + responsiveImage(post.image, prioritize, 3) + ' alt="' + esc(post.title) + '">' +
          '<span class="card-badge">' + esc(post.categoryName) + '</span></a>' +
          '<div class="card-body">' +
          '<h3 class="card-title"><a href="blog-details.html?slug=' + encodeURIComponent(post.slug) + '">' + esc(post.title) + '</a></h3>' +
          '<p class="card-text">' + esc(post.excerpt) + '</p>' +
          '<div class="card-meta"><span>' + esc(post.published) + ' &middot; ' + esc(post.readTime) + '</span>' +
          '<a class="link-arrow" href="blog-details.html?slug=' + encodeURIComponent(post.slug) + '">Read Guide &rarr;</a></div>' +
          '</div></article>'
        );
      })
      .join('');
  }

  // 6. FAQs Accordion (index.html)
  const faqMount = document.getElementById('faq-list-mount');
  if (faqMount) {
    faqMount.innerHTML = D.faqs
      .map(function (f, idx) {
        const isFirst = idx === 0;
        return (
          '<div class="faq-item reveal ' + (isFirst ? 'open' : '') + '">' +
          '<button type="button" class="faq-question" aria-expanded="' + (isFirst ? 'true' : 'false') + '">' +
          '<span>' + esc(f.question) + '</span><span class="faq-icon" aria-hidden="true">+</span></button>' +
          '<div class="faq-answer"' + (isFirst ? ' style="max-height:260px;"' : '') + '>' +
          '<div class="faq-answer-inner">' + esc(f.answer) + '</div></div></div>'
        );
      })
      .join('');
  }

  // 7. Service Details Page (service-details.html?slug=...)
  const srvDetailMount = document.getElementById('service-detail-mount');
  if (srvDetailMount) {
    const slug = getParam('slug');
    const srv = D.services.find(function (s) { return s.slug === slug; }) || D.services[0];
    document.title = srv.title + ' in Delhi | Product Photography Agency in Delhi';

    const breadcrumbName = document.getElementById('service-breadcrumb-name');
    const heroBadge = document.getElementById('service-hero-badge');
    const heroTitle = document.getElementById('service-hero-title');
    const heroDesc = document.getElementById('service-hero-desc');
    if (breadcrumbName) breadcrumbName.textContent = srv.title;
    if (heroBadge) heroBadge.textContent = srv.badge;
    if (heroTitle) heroTitle.textContent = srv.title + ' in Delhi';
    if (heroDesc) heroDesc.textContent = srv.shortDescription;

    const deliverablesList = srv.deliverables
      .map(function (d) { return '<li>&#10003; ' + esc(d) + '</li>'; })
      .join('');

    srvDetailMount.innerHTML =
      '<div class="reveal">' +
      '<div class="card" style="margin-bottom:2rem;"><div class="card-media" style="aspect-ratio:16/11;">' +
      '<img src="' + esc(srv.image) + '" alt="' + esc(srv.title) + ' in Delhi" decoding="async" fetchpriority="high"></div></div>' +
      '<h2 class="section-title" style="font-size:1.65rem;margin-bottom:.85rem;">About This Studio Service</h2>' +
      '<p style="color:var(--text-secondary);font-size:1.02rem;line-height:1.75;margin-bottom:1.75rem;">' + esc(srv.fullDescription) + '</p>' +
      '<div class="card" style="padding:1.6rem;background-color:var(--bg-surface);">' +
      '<h3 style="margin:0 0 .9rem;font-size:1.15rem;">What You Receive</h3>' +
      '<ul style="list-style:none;padding:0;margin:0;display:grid;gap:.6rem;color:var(--text-primary);">' + deliverablesList + '</ul>' +
      '<div style="margin-top:1.2rem;padding-top:1rem;border-top:1px solid var(--border-subtle);font-size:.9rem;color:var(--text-secondary);">' +
      '<strong>Standard Turnaround:</strong> ' + esc(srv.turnaround) + '</div></div></div>' +
      '<div class="reveal"><div class="hero-booking-card">' +
      '<span class="eyebrow" style="margin-bottom:.65rem;">Book This Service</span>' +
      '<h3>Request ' + esc(srv.title) + ' Quote</h3>' +
      '<p>Tell us about your SKUs and preferred shoot date in New Delhi.</p>' +
      UI.renderEnquiryFormMarkup({ id: 'serviceBookingForm', preselectedService: srv.title, compact: false }) +
      '</div></div>';

    const otherMount = document.getElementById('related-services-mount');
    if (otherMount) {
      otherMount.innerHTML = D.services
        .filter(function (s) { return s.slug !== srv.slug; })
        .map(function (rel) {
          return (
            '<a href="service-details.html?slug=' + encodeURIComponent(rel.slug) + '" class="card reveal" style="padding:1.35rem;display:block;">' +
            '<span style="font-size:.72rem;font-weight:700;color:var(--accent);text-transform:uppercase;">' + esc(rel.badge) + '</span>' +
            '<h3 class="card-title" style="font-size:1.02rem;margin-top:.35rem;">' + esc(rel.title) + '</h3>' +
            '<span class="link-arrow" style="font-size:.84rem;">Explore &rarr;</span></a>'
          );
        })
        .join('');
    }
  }

  // 8. Blog Details Page (blog-details.html?slug=...)
  const blogDetailMount = document.getElementById('blog-detail-mount');
  if (blogDetailMount) {
    const slug = getParam('slug');
    const post = D.blogs.find(function (b) { return b.slug === slug; }) || D.blogs[0];
    document.title = post.title + ' | Product Photography Agency in Delhi';

    const bc = document.getElementById('blog-breadcrumb-cat');
    const catBadge = document.getElementById('blog-hero-cat');
    const titleEl = document.getElementById('blog-hero-title');
    const metaEl = document.getElementById('blog-hero-meta');
    if (bc) bc.textContent = post.categoryName;
    if (catBadge) catBadge.textContent = post.categoryName;
    if (titleEl) titleEl.textContent = post.title;
    if (metaEl) metaEl.innerHTML = 'By <strong>' + esc(post.author) + '</strong> &middot; ' + esc(post.published) + ' &middot; ' + esc(post.readTime);

    blogDetailMount.innerHTML =
      '<div class="card" style="margin-bottom:2.25rem;"><div class="card-media" style="aspect-ratio:16/9;">' +
      '<img src="' + esc(post.image) + '" alt="' + esc(post.title) + '" decoding="async" fetchpriority="high"></div></div>' +
      '<div class="blog-article-body" style="font-size:1.05rem;line-height:1.8;color:var(--text-secondary);">' +
      post.content + '</div>';

    const relMount = document.getElementById('related-blogs-mount');
    if (relMount) {
      relMount.innerHTML = D.blogs
        .filter(function (b) { return b.slug !== post.slug; })
        .map(function (r) {
          return (
            '<article class="card reveal">' +
            '<a href="blog-details.html?slug=' + encodeURIComponent(r.slug) + '" class="card-media" style="display:block;">' +
            '<img ' + responsiveImage(r.image, false, 3) + ' alt="' + esc(r.title) + '"></a>' +
            '<div class="card-body"><h3 class="card-title" style="font-size:1.04rem;">' +
            '<a href="blog-details.html?slug=' + encodeURIComponent(r.slug) + '">' + esc(r.title) + '</a></h3>' +
            '<span style="font-size:.82rem;color:var(--text-muted);">' + esc(r.readTime) + '</span></div></article>'
          );
        })
        .join('');
    }
  }

  // 9. Contact Page Direct Channels & Socials (contact.html)
  const contactChannelsMount = document.getElementById('contact-channels-mount');
  if (contactChannelsMount) {
    const socialPills = D.site.socialLinks
      .map(function (s) {
        return '<a class="social-pill" style="width:40px;height:40px;" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(s.label) + '" title="' + esc(s.label) + '">' + UI.socialSvg(s.platform) + '</a>';
      })
      .join('');

    contactChannelsMount.innerHTML =
      '<div class="card" style="padding:1.75rem;">' +
      '<h2 class="card-title" style="font-size:1.3rem;">Direct Studio Channels</h2>' +
      '<p class="card-text">Speak directly with our production coordinator for shoot scheduling, sample shipping, and pricing estimates.</p>' +
      '<div style="display:grid;gap:.9rem;margin-top:1rem;">' +
      '<div><span style="font-size:.78rem;text-transform:uppercase;color:var(--text-muted);font-weight:700;display:block;">Phone Number</span>' +
      '<a href="tel:' + esc(D.site.phone) + '" style="font-size:1.15rem;font-weight:800;color:var(--accent);">' + esc(D.site.phone) + '</a></div>' +
      '<div><span style="font-size:.78rem;text-transform:uppercase;color:var(--text-muted);font-weight:700;display:block;">Email Address</span>' +
      '<a href="mailto:' + esc(D.site.email) + '" style="font-size:1.05rem;font-weight:700;color:var(--text-primary);">' + esc(D.site.email) + '</a></div>' +
      '<div><span style="font-size:.78rem;text-transform:uppercase;color:var(--text-muted);font-weight:700;display:block;">Studio Location &amp; Hours</span>' +
      '<span>' + esc(D.site.location) + ' &middot; ' + esc(D.site.hours) + '</span></div></div>' +
      '<div style="display:flex;gap:.75rem;flex-wrap:wrap;margin-top:1.5rem;">' +
      '<a href="https://wa.me/' + esc(D.site.whatsappNumber) + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Chat on WhatsApp</a>' +
      '<a href="tel:' + esc(D.site.phone) + '" class="btn btn-outline btn-sm">Call Studio</a>' +
      '</div></div>' +
      '<div class="card" style="padding:1.75rem;background-color:var(--bg-surface);">' +
      '<h3 class="card-title">Follow Our Studio Channels</h3>' +
      '<div class="top-social-row" style="margin-top:.75rem;">' + socialPills + '</div></div>';
  }
})();
