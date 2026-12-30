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
  const url = UI.url || function (p) { return p; };

  function responsiveImage(src, prioritize, columns) {
    const resolved = url(src);
    const image = esc(resolved);
    const responsiveSet = /^assets\/images\/.+\.webp$/i.test(src)
      ? ' srcset="' + esc(url(src.replace(/\.webp$/i, '-480.webp'))) + ' 480w, ' + image + ' 960w"'
      : '';
    const sizes = columns === 4
      ? '(max-width: 680px) calc(100vw - 2rem), (max-width: 1100px) calc((100vw - 4rem) / 2), (max-width: 1240px) calc((100vw - 7rem) / 4), 292px'
      : '(max-width: 680px) calc(100vw - 2rem), (max-width: 960px) calc((100vw - 4.25rem) / 2), (max-width: 1240px) calc((100vw - 6rem) / 3), 381px';
    return (
      'src="' + image + '"' + responsiveSet + ' sizes="' + sizes + '" decoding="async" loading="' + (prioritize ? 'eager' : 'lazy') + '"' +
      (prioritize ? ' fetchpriority="high"' : '')
    );
  }

  function blogUrl(post) {
    return url('blog/' + encodeURIComponent(post.slug));
  }

  function renderFaqList(mount, faqs) {
    mount.innerHTML = faqs
      .map(function (faq, index) {
        const answerId = (mount.id || 'page-faq') + '-answer-' + index;
        const isFirst = index === 0;
        return (
          '<div class="faq-item reveal ' + (isFirst ? 'open' : '') + '">' +
          '<button type="button" class="faq-question" aria-expanded="' + (isFirst ? 'true' : 'false') + '" aria-controls="' + answerId + '">' +
          '<span>' + esc(faq.question) + '</span><span class="faq-icon" aria-hidden="true">' + (isFirst ? '−' : '+') + '</span></button>' +
          '<div class="faq-answer" id="' + answerId + '"' + (isFirst ? ' style="max-height:260px;"' : '') + '>' +
          '<div class="faq-answer-inner">' + esc(faq.answer) + '</div></div></div>'
        );
      })
      .join('');
  }

  function getParam(name) {
    try {
      return new URLSearchParams(window.location.search).get(name) || '';
    } catch (err) {
      return '';
    }
  }

  // 1. Compact, Aligned Services Grid (used on index.html & services.html)
  const servicesMount = document.getElementById('services-grid-mount');
  if (servicesMount) {
    servicesMount.innerHTML = D.services
      .map(function (srv, index) {
        const prioritize = index === 0 && document.body.getAttribute('data-nav') === 'services';
        return (
          '<article class="card service-card reveal" data-service-group="' + esc(srv.menuGroup || 'Studio') + '">' +
          '<div class="card-media service-list-image">' +
          '<img ' + responsiveImage(srv.image, prioritize, 3) + ' alt="' + esc(srv.title) + ' in Delhi">' +
          '<span class="card-badge">' + esc(srv.badge) + '</span>' +
          '</div>' +
          '<div class="card-body service-card-body">' +
          '<h3 class="card-title service-card-title">' + esc(srv.title) + '</h3>' +
          '<p class="card-text service-card-desc">' + esc(srv.shortDescription) + '</p>' +
          '<div class="service-card-footer">' +
          '<span class="service-card-turnaround">' + esc(srv.turnaround) + '</span>' +
          '<a class="link-arrow service-details-link" href="' + url('services/' + encodeURIComponent(srv.slug)) + '">Details &rarr;</a>' +
          '</div></div></article>'
        );
      })
      .join('');
  }

  // 1a. Services Page Table of Contents (services/)
  const serviceTocMount = document.getElementById('services-toc-mount');
  if (serviceTocMount) {
    serviceTocMount.innerHTML = D.services
      .map(function (srv, index) {
        const num = String(index + 1).padStart(2, '0');
        return (
          '<a class="services-toc-item" href="#service-' + esc(srv.slug) + '">' +
          '<span class="services-toc-num">' + num + '</span>' +
          '<div class="services-toc-meta">' +
          '<strong>' + esc(srv.title) + '</strong>' +
          '<span>' + esc(srv.menuGroup || 'Studio Service') + ' &middot; ' + esc(srv.turnaround) + '</span>' +
          '</div>' +
          '<span class="services-toc-arrow" aria-hidden="true">&rarr;</span>' +
          '</a>'
        );
      })
      .join('');
  }

  // 1b. Separate Detailed Sections for Every Service (services.html)
  const serviceSectionsMount = document.getElementById('services-sections-mount');
  if (serviceSectionsMount) {
    serviceSectionsMount.innerHTML = D.services
      .map(function (srv, index) {
        const isReversed = index % 2 === 1;
        const num = String(index + 1).padStart(2, '0');
        const features = (srv.deliverables || [])
          .map(function (item) { return '<li>' + esc(item) + '</li>'; })
          .join('');
        return (
          '<article class="card service-showcase-block reveal' + (isReversed ? ' is-reversed' : '') + '" id="service-' + esc(srv.slug) + '">' +
          '<div class="service-showcase-media">' +
          '<img ' + responsiveImage(srv.image, false, 3) + ' alt="' + esc(srv.title) + ' photography in Delhi">' +
          '<span class="card-badge">' + esc(srv.badge) + '</span>' +
          '</div>' +
          '<div class="service-showcase-content">' +
          '<div class="service-showcase-kicker">' +
          '<span class="service-showcase-num">' + num + '</span>' +
          '<span class="service-showcase-group">' + esc(srv.menuGroup || 'Studio Service') + '</span>' +
          '</div>' +
          '<h3 class="service-showcase-title">' + esc(srv.title) + '</h3>' +
          '<p class="service-showcase-desc">' + esc(srv.fullDescription) + '</p>' +
          '<ul class="service-showcase-features">' + features + '</ul>' +
          '<div class="service-showcase-footer">' +
          '<span class="service-card-turnaround">Turnaround: <strong>' + esc(srv.turnaround) + '</strong></span>' +
          '<a class="link-arrow service-details-link" href="' + url('services/' + encodeURIComponent(srv.slug)) + '">Details &rarr;</a>' +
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
    const list = D.portfolioItems;
    portfolioMount.innerHTML = list
      .map(function (item, index) {
        const prioritize = index === 0 && document.body.getAttribute('data-nav') === 'portfolio';
        const beyondFeaturedLimit = limit > 0 && index >= limit;
        return (
          '<article class="card portfolio-card reveal" data-category="' + esc(item.categorySlug) + '"' +
          (beyondFeaturedLimit ? ' data-featured-hidden="true" style="display:none;"' : '') + '>' +
          '<a href="' + esc(url(item.image)) + '" class="card-media portfolio-card-media" ' +
          'data-lightbox-src="' + esc(url(item.image)) + '" data-lightbox-title="' + esc(item.title) + '" data-lightbox-cat="' + esc(item.categoryName) + '">' +
          '<img ' + responsiveImage(item.image, prioritize, 4) + ' alt="' + esc(item.title) + '">' +
          '<span class="card-badge">' + esc(item.categoryName) + '</span></a>' +
          '<div class="card-body portfolio-card-body">' +
          '<div class="portfolio-card-meta-top">' +
          '<span class="portfolio-cat-pill">' + esc(item.categoryName) + '</span>' +
          '<span class="portfolio-client-tag">' + esc(item.client) + '</span>' +
          '</div>' +
          '<h3 class="card-title portfolio-card-title">' + esc(item.title) + '</h3>' +
          '<p class="card-text portfolio-card-desc">' + esc(item.description) + '</p>' +
          '<div class="portfolio-card-footer">' +
          '<button type="button" class="portfolio-inspect-btn" data-lightbox-src="' + esc(url(item.image)) + '" data-lightbox-title="' + esc(item.title) + '" data-lightbox-cat="' + esc(item.categoryName) + '">Inspect Shot</button>' +
          '<a href="' + url('contact?category=' + encodeURIComponent(item.categoryName) + '&project=' + encodeURIComponent(item.title)) + '" class="btn btn-soft btn-sm portfolio-book-btn">Book Similar <span aria-hidden="true">&rarr;</span></a>' +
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
          '<video muted loop playsinline preload="none" poster="' + esc(url(v.poster)) + '">' +
          '<source src="' + esc(url(v.video)) + '" type="video/mp4">' +
          '</video>' +
          '<button type="button" class="video-popup-trigger" data-video-src="' + esc(url(v.video)) + '" data-video-title="' + esc(v.title) + '" aria-label="Play ' + esc(v.title) + '">&#9654;</button>' +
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

  function mapDbPost(row) {
    if (!row || row.sections) return row;
    let faqs = [];
    try { faqs = JSON.parse(row.faqs_json || '[]') || []; } catch (e) { faqs = []; }
    const dt = row.published_at || row.created_at || '';
    const parsedDate = dt ? new Date(dt.replace(' ', 'T')) : new Date();
    const publishedFormatted = isNaN(parsedDate.getTime())
      ? ''
      : parsedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    return {
      slug: row.slug,
      categorySlug: row.category_slug || 'marketplace-guides',
      categoryName: row.category_name || 'Marketplace Guides',
      title: row.title,
      excerpt: row.excerpt || '',
      content: row.content || '',
      image: row.image_path || 'assets/images/ecommerce-white.webp',
      imageAlt: row.image_alt || row.title,
      imageCaption: row.image_caption || '',
      author: row.author_name || 'VisualNest Editorial Desk',
      authorRole: row.author_role || '',
      authorBio: row.author_bio || '',
      published: publishedFormatted,
      publishedISO: dt ? dt.slice(0, 10) : '',
      readTime: row.read_time || '5 min read',
      isFeatured: Number(row.is_featured) === 1,
      metaTitle: row.meta_title || '',
      metaDescription: row.meta_description || '',
      canonicalUrl: row.canonical_url || '',
      schemaJson: row.schema_json || '',
      schemaJsonLd: row.schema_json_ld || '',
      consultationEnabled: row.consultation_enabled === undefined ? true : Number(row.consultation_enabled) === 1,
      consultationHeading: row.consultation_heading || 'Plan your next product shoot',
      consultationDescription: row.consultation_description || 'Share a few details and our studio team will follow up to discuss the right next step.',
      consultationButton: row.consultation_button || 'Request Free Callback',
      faqs: faqs
    };
  }

  // 5. Blogs Listing & Category Filter (index.html & blog.html)
  const blogFilterMount = document.getElementById('blog-filter-mount');
  const blogMount = document.getElementById('blog-grid-mount');
  if (blogMount) {
    const featuredMount = document.getElementById('blog-featured-mount');
    const activeCat = getParam('category');
    if (blogFilterMount) {
      blogFilterMount.innerHTML =
        '<a href="' + url('blog') + '" class="filter-pill ' + (!activeCat ? 'active' : '') + '">All Topics</a>' +
        D.blogCategories
          .map(function (c) {
            return '<a href="' + url('blog?category=' + encodeURIComponent(c.slug)) + '" class="filter-pill ' + (activeCat === c.slug ? 'active' : '') + '">' + esc(c.name) + '</a>';
          })
          .join('');
    }

    function renderBlogCard(post, index) {
      const prioritize = index === 0 && document.body.getAttribute('data-nav') === 'blog';
      const postHref = blogUrl(post);
      return (
        '<article class="blog-card card reveal revealed">' +
        '<a href="' + postHref + '" class="blog-card-image">' +
        '<img ' + responsiveImage(post.image, prioritize, 3) + ' alt="' + esc(post.imageAlt || post.title) + '">' +
        '</a>' +
        '<div class="blog-card-body">' +
        '<div class="blog-card-meta"><span class="blog-category-chip">' + esc(post.categoryName) + '</span>' +
        '<span class="blog-date"><time datetime="' + esc(post.publishedISO) + '">' + esc(post.published) + '</time><span aria-hidden="true">&middot;</span>' + esc(post.readTime) + '</span></div>' +
        '<h2 class="blog-card-title"><a href="' + postHref + '">' + esc(post.title) + '</a></h2>' +
        '<p class="blog-card-excerpt">' + esc(post.excerpt) + '</p>' +
        '<div class="blog-card-footer"><span class="blog-author">' + esc(post.author) + '</span>' +
        '<a class="btn btn-primary btn-sm blog-read-more" href="' + postHref + '">Read More <span aria-hidden="true">&rarr;</span></a></div>' +
        '</div></article>'
      );
    }

    function paintBlogList(sourceBlogs) {
      const seenSlugs = Object.create(null);
      const uniqueBlogs = [];
      (sourceBlogs || []).forEach(function (b) {
        if (!b || !b.slug || seenSlugs[b.slug]) return;
        seenSlugs[b.slug] = true;
        uniqueBlogs.push(b);
      });

      const filteredBlogs = (activeCat
        ? uniqueBlogs.filter(function (b) { return b.categorySlug === activeCat; })
        : uniqueBlogs)
        .slice()
        .sort(function (a, b) {
          if ((b.isFeatured ? 1 : 0) !== (a.isFeatured ? 1 : 0)) return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
          return Date.parse(b.publishedISO || 0) - Date.parse(a.publishedISO || 0);
        });

      if (featuredMount) {
        const featuredPost = filteredBlogs.find(function (b) { return b.isFeatured; }) || null;
        featuredMount.innerHTML = featuredPost
          ? '<div class="blog-featured-label"><span class="eyebrow">Featured Story</span></div>' + renderBlogCard(featuredPost, 0).replace('blog-card card', 'blog-featured-card card')
          : '';
        const gridPosts = featuredPost
          ? filteredBlogs.filter(function (b) { return b.slug !== featuredPost.slug; })
          : filteredBlogs;
        blogMount.innerHTML = gridPosts.length
          ? gridPosts.map(function (post, index) { return renderBlogCard(post, index + 1); }).join('')
          : (!featuredPost ? '<p class="blog-empty-state">No guides match this topic yet.</p>' : '');
      } else {
        blogMount.innerHTML = filteredBlogs.slice(0, 3).map(renderBlogCard).join('');
      }
    }

    paintBlogList(D.blogs);
    fetch(url('api/blogs.php'), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && Array.isArray(data.posts) && data.posts.length) {
          paintBlogList(data.posts.map(mapDbPost));
        }
      })
      .catch(function () { });
  }

  // 6. FAQs Accordion (index.html)
  const faqMount = document.getElementById('faq-list-mount');
  if (faqMount) {
    renderFaqList(faqMount, D.faqs);
  }

  document.querySelectorAll('[data-faq-group]').forEach(function (mount) {
    const faqs = D.faqGroups && D.faqGroups[mount.getAttribute('data-faq-group')];
    if (faqs) renderFaqList(mount, faqs);
  });

  // 7. Service Details Page
  const srvDetailMount = document.getElementById('service-detail-mount');
  if (srvDetailMount) {
    const pathMatch = window.location.pathname.match(/\/services\/([^/?#]+)\/?$/i);
    const slug = document.body.getAttribute('data-service-page') || getParam('slug') || (pathMatch ? decodeURIComponent(pathMatch[1]) : '');
    const requestedService = D.services.find(function (s) { return s.slug === slug; });
    const srv = requestedService || D.services[0];

    document.title = srv.title + ' in Delhi | Ecomshoot';

    const breadcrumbName = document.getElementById('service-breadcrumb-name');
    const heroBadge = document.getElementById('service-hero-badge');
    const heroTitle = document.getElementById('service-hero-title');
    const heroDesc = document.getElementById('service-hero-desc');
    if (breadcrumbName) breadcrumbName.textContent = srv.title;
    if (heroBadge) heroBadge.textContent = srv.badge;
    if (heroTitle) heroTitle.textContent = srv.title + ' in Delhi';
    if (heroDesc) heroDesc.textContent = srv.shortDescription;

    const serviceHero = document.querySelector('.page-hero');
    if (serviceHero) serviceHero.classList.add('service-detail-hero');
    const serviceHeroContainer = serviceHero && serviceHero.querySelector('.container');
    if (serviceHeroContainer) {
      serviceHeroContainer.classList.add('service-detail-hero-grid');
      const heroCopy = document.createElement('div');
      heroCopy.className = 'service-detail-hero-copy';
      while (serviceHeroContainer.firstChild) {
        heroCopy.appendChild(serviceHeroContainer.firstChild);
      }
      serviceHeroContainer.appendChild(heroCopy);

      const ctaGroup = heroCopy.querySelector('.hero-cta-group');
      if (srv.heroSummary) {
        const summaryEl = document.createElement('p');
        summaryEl.className = 'service-hero-summary';
        summaryEl.textContent = srv.heroSummary;
        if (ctaGroup) {
          heroCopy.insertBefore(summaryEl, ctaGroup);
        } else {
          heroCopy.appendChild(summaryEl);
        }
      }

      if (Array.isArray(srv.heroHighlights) && srv.heroHighlights.length) {
        const highlightsEl = document.createElement('div');
        highlightsEl.className = 'service-hero-highlights';
        highlightsEl.innerHTML = srv.heroHighlights
          .map(function (item) {
            return (
              '<div class="service-hero-highlight">' +
              '<span class="service-hero-highlight-label">' + esc(item.label) + '</span>' +
              '<strong>' + esc(item.value) + '</strong>' +
              '</div>'
            );
          })
          .join('');
        if (ctaGroup) {
          heroCopy.insertBefore(highlightsEl, ctaGroup);
        } else {
          heroCopy.appendChild(highlightsEl);
        }
      }

      if (ctaGroup) {
        ctaGroup.innerHTML =
          '<a class="btn btn-primary btn-magnetic" href="#service-hero-form">Get a Quick Quote &rarr;</a>' +
          '<a class="btn btn-outline" href="#service-toc">Table of Contents &darr;</a>' +
          '<a class="btn btn-soft" href="tel:' + esc(D.site.phone) + '">Call ' + esc(D.site.phone) + '</a>';
      }

      const heroForm = document.createElement('aside');
      heroForm.className = 'hero-booking-card service-hero-form';
      heroForm.id = 'service-hero-form';
      heroForm.setAttribute('aria-labelledby', 'service-hero-form-title');
      heroForm.innerHTML =
        '<span class="eyebrow">Quick Shoot Enquiry</span>' +
        '<h3 id="service-hero-form-title">Plan your ' + esc(srv.title.toLowerCase()) + '</h3>' +
        '<p>Share your contact and SKU details for a studio estimate.</p>' +
        UI.renderEnquiryFormMarkup({ id: 'serviceHeroEnquiryForm', compact: true, variant: 'service-hero', preselectService: srv.title });
      serviceHeroContainer.appendChild(heroForm);
    }

    const deliverablesList = srv.deliverables
      .map(function (d) { return '<li>' + esc(d) + '</li>'; })
      .join('');
    const contentSections = srv.contentSections
      .map(function (section, idx) {
        const paragraphs = section.paragraphs
          .map(function (paragraph) { return '<p>' + esc(paragraph) + '</p>'; })
          .join('');
        const points = section.points
          .map(function (point) { return '<li>' + esc(point) + '</li>'; })
          .join('');
        const eyebrowText = section.eyebrow || ('0' + (idx + 1) + ' / Studio Guide');
        const subtitleText = section.subtitle || 'Practical production standards and preparation notes tailored for your ' + srv.title.toLowerCase() + ' brief.';
        return (
          '<section class="service-detail-section reveal" id="' + esc(section.id) + '">' +
          '<div class="section-head centered service-section-head">' +
          '<span class="eyebrow">' + esc(eyebrowText) + '</span>' +
          '<h2 class="section-title">' + esc(section.title) + '</h2>' +
          '<p class="section-subtitle">' + esc(subtitleText) + '</p>' +
          '</div>' +
          '<div class="card service-guide-card">' +
          '<div class="service-guide-prose">' + paragraphs + '</div>' +
          '<div class="service-guide-checklist">' +
          '<span class="service-guide-checklist-label">Key Execution Priorities</span>' +
          '<ul class="service-guide-points">' + points + '</ul>' +
          '</div></div></section>'
        );
      })
      .join('');
    const benefitsCards = srv.benefits
      .map(function (benefit, idx) {
        return (
          '<div class="card service-benefit-card">' +
          '<span class="service-benefit-num">0' + (idx + 1) + '</span>' +
          '<p>' + esc(benefit) + '</p>' +
          '</div>'
        );
      })
      .join('');
    const processSteps = srv.process
      .map(function (step, index) {
        return (
          '<li><span class="service-process-number">0' + (index + 1) + '</span>' +
          '<div><h3>' + esc(step.title) + '</h3><p>' + esc(step.description) + '</p></div></li>'
        );
      })
      .join('');
    const faqs = srv.faqs
      .map(function (faq, index) {
        const answerId = 'service-faq-answer-' + index;
        return (
          '<div class="faq-item reveal">' +
          '<button type="button" class="faq-question" aria-expanded="false" aria-controls="' + answerId + '">' +
          '<span>' + esc(faq.question) + '</span><span class="faq-icon" aria-hidden="true">+</span>' +
          '</button>' +
          '<div class="faq-answer" id="' + answerId + '"><div class="faq-answer-inner">' + esc(faq.answer) + '</div></div>' +
          '</div>'
        );
      })
      .join('');

    const tocEntries = [
      { id: 'overview', title: 'About ' + srv.title, meta: 'Service overview & studio focus' },
      { id: 'benefits', title: 'How It Helps Your Brand', meta: 'Commercial impact & conversion clarity' },
      { id: 'process', title: 'Our Studio Workflow', meta: 'Brief to final delivery stages' }
    ].concat(
      srv.contentSections.map(function (section) {
        return {
          id: section.id,
          title: section.title,
          meta: 'Detailed ' + srv.title.toLowerCase() + ' breakdown'
        };
      })
    ).concat([
      { id: 'deliverables', title: 'Included Deliverables', meta: 'Formats & ' + srv.turnaround + ' turnaround' },
      { id: 'faqs', title: 'Frequently Asked Questions', meta: srv.faqs.length + ' answers for your brief' },
      { id: 'service-contact', title: 'Request a Studio Quote', meta: 'Discuss SKUs & schedule dates' }
    ]);

    const tocItemsMarkup = tocEntries
      .map(function (entry, idx) {
        const num = idx < 9 ? '0' + (idx + 1) : String(idx + 1);
        return (
          '<a href="#' + esc(entry.id) + '" class="services-toc-item">' +
          '<span class="services-toc-num">' + num + '</span>' +
          '<span class="services-toc-meta"><strong>' + esc(entry.title) + '</strong><span>' + esc(entry.meta) + '</span></span>' +
          '<span class="services-toc-arrow" aria-hidden="true">&rarr;</span>' +
          '</a>'
        );
      })
      .join('');

    const serviceImage = responsiveImage(srv.image, true, 3);

    srvDetailMount.innerHTML =
      '<nav class="service-detail-toc-section reveal" id="service-toc" aria-label="Service table of contents">' +
      '<div class="section-head centered service-section-head">' +
      '<span class="eyebrow">Table of Contents</span>' +
      '<h2 class="section-title">Navigate ' + esc(srv.title) + '</h2>' +
      '<p class="section-subtitle">Jump directly to any core guide, workflow stage, deliverable checklist, or FAQ on this page.</p>' +
      '</div>' +
      '<div class="services-toc-grid">' + tocItemsMarkup + '</div>' +
      '</nav>' +
      '<div class="service-page-grid">' +
      '<article class="service-article">' +
      '<section class="service-detail-section reveal" id="overview">' +
      '<div class="section-head centered service-section-head">' +
      '<span class="eyebrow">Service Overview</span>' +
      '<h2 class="section-title">About ' + esc(srv.title) + ' in Delhi</h2>' +
      '<p class="section-subtitle">Dedicated lighting design, curated surfaces, and commercial finishing calibrated for your products.</p>' +
      '</div>' +
      '<div class="service-overview-grid card service-overview-panel">' +
      '<div class="service-overview-copy">' +
      '<p>' + esc(srv.fullDescription) + '</p>' +
      '<div class="service-overview-turnaround"><strong>Standard Turnaround:</strong> ' + esc(srv.turnaround) + '</div>' +
      '</div>' +
      '<figure class="service-overview-image card"><img ' + serviceImage +
      ' alt="' + esc(srv.title) + ' photography in Delhi"></figure></div></section>' +
      '<section class="service-detail-section reveal" id="benefits">' +
      '<div class="section-head centered service-section-head">' +
      '<span class="eyebrow">Brand Advantages</span>' +
      '<h2 class="section-title">How ' + esc(srv.title.toLowerCase()) + ' helps your brand</h2>' +
      '<p class="section-subtitle">Every image is planned around its role in the customer journey, from first impression to closer product inspection.</p>' +
      '</div>' +
      '<div class="service-benefits-grid">' + benefitsCards + '</div></section>' +
      '<section class="service-detail-section reveal" id="process">' +
      '<div class="section-head centered service-section-head">' +
      '<span class="eyebrow">Production Process</span>' +
      '<h2 class="section-title">Our 4-Stage Studio Workflow</h2>' +
      '<p class="section-subtitle">A clear brief and agreed shot list keep the session focused and the final handoff useful to your team.</p>' +
      '</div>' +
      '<ol class="service-process-list service-process-grid">' + processSteps + '</ol></section>' +
      contentSections +
      '<section class="service-detail-section reveal" id="deliverables">' +
      '<div class="section-head centered service-section-head">' +
      '<span class="eyebrow">Scope &amp; Handoff</span>' +
      '<h2 class="section-title">What Your ' + esc(srv.title) + ' Service Includes</h2>' +
      '<p class="section-subtitle">We confirm the final shot list and file specifications with you before production, then deliver the agreed work on schedule.</p>' +
      '</div>' +
      '<div class="card service-deliverables"><ul>' + deliverablesList + '</ul>' +
      '<div class="service-deliverables-footer">' +
      '<p><strong>Standard turnaround:</strong> ' + esc(srv.turnaround) + '</p>' +
      '<a class="link-arrow" href="#service-contact">Request Quote &rarr;</a>' +
      '</div></div></section>' +
      '<section class="service-detail-section reveal" id="faqs">' +
      '<div class="section-head centered service-section-head">' +
      '<span class="eyebrow">FAQs</span>' +
      '<h2 class="section-title">Frequently Asked Questions</h2>' +
      '<p class="section-subtitle">Detailed answers on briefing, studio handling, approvals, and deliverables for ' + esc(srv.title.toLowerCase()) + '.</p>' +
      '</div>' +
      '<div class="faq-list">' + faqs + '</div></section>' +
      '<section class="service-enquiry-cta reveal" id="enquiry">' +
      '<span class="eyebrow">Plan your project</span>' +
      '<h2>Ready to discuss ' + esc(srv.title.toLowerCase()) + '?</h2>' +
      '<p>Share your product list, preferred image formats, and target date. We will confirm the right shot plan and next steps.</p>' +
      '<div class="service-enquiry-actions">' +
      '<a class="btn btn-primary btn-magnetic" href="#service-hero-form">Start an Enquiry &rarr;</a>' +
      '<a class="btn btn-outline" href="tel:' + esc(D.site.phone) + '">Call ' + esc(D.site.phone) + '</a>' +
      '</div>' +
      '</section></article></div>';

    const otherMount = document.getElementById('related-services-mount');
    if (otherMount) {
      otherMount.innerHTML = D.services
        .filter(function (s) { return s.slug !== srv.slug; })
        .map(function (rel) {
          return (
            '<a href="' + url('services/' + encodeURIComponent(rel.slug)) + '" class="card reveal" style="padding:1.35rem;display:block;">' +
            '<span style="font-size:.72rem;font-weight:700;color:var(--accent);text-transform:uppercase;">' + esc(rel.badge) + '</span>' +
            '<h3 class="card-title" style="font-size:1.02rem;margin-top:.35rem;">' + esc(rel.title) + '</h3>' +
            '<span class="link-arrow" style="font-size:.84rem;">Explore &rarr;</span></a>'
          );
        })
        .join('');
    }

    const serviceContactSection = document.createElement('section');
    serviceContactSection.className = 'section section-surface service-contact-section';
    serviceContactSection.id = 'service-contact';
    serviceContactSection.innerHTML =
      '<div class="container service-contact-layout">' +
      '<div class="service-contact-copy">' +
      '<span class="eyebrow">Contact Our Studio</span>' +
      '<h2 class="section-title">Tell Us About Your Project</h2>' +
      '<p>Share your contact details and our New Delhi studio team will help you choose the right photography service and next steps.</p>' +
      '<div class="service-contact-details" aria-label="Studio contact information">' +
      '<a href="tel:' + esc(D.site.phone) + '">Call ' + esc(D.site.phone) + '</a>' +
      '<a href="mailto:' + esc(D.site.email) + '">' + esc(D.site.email) + '</a>' +
      '</div></div>' +
      '<div class="service-contact-card">' +
      '<h3>Request a Free Callback</h3>' +
      '<p>Complete the form and we will contact you shortly.</p>' +
      UI.renderEnquiryFormMarkup({ id: 'serviceDetailContactForm', variant: 'callback' }) +
      '</div></div>';
    const pageShell = document.querySelector('.page-shell');
    if (pageShell) pageShell.appendChild(serviceContactSection);
  }

  // 8. Blog Hero Callback Form (blog.html & all blog detail pages)
  const blogHeroForm = document.getElementById('strategy-call');
  if (blogHeroForm) {
    blogHeroForm.innerHTML =
      '<span class="strategy-call-eyebrow">Quick Strategy Call</span>' +
      '<h2>Plan your next product shoot</h2>' +
      '<p>Share a few details and our studio team will follow up to discuss the right next step.</p>' +
      UI.renderEnquiryFormMarkup({ id: 'blogStrategyCallForm', variant: 'callback' });
  }

  // 8b. Blog Details Page
  const blogDetailMount = document.getElementById('blog-detail-mount');
  if (blogDetailMount) {
    const pathBlogMatch = window.location.pathname.match(/\/blog\/([^/?#]+)\/?$/i);
    const slug = getParam('slug') || (pathBlogMatch ? decodeURIComponent(pathBlogMatch[1]) : '') || (D.blogs[0] && D.blogs[0].slug) || '';
    const isPreview = getParam('preview') === '1';

    function renderBlogDetail(post, relatedPosts) {
      if (!post) return;
      document.title = (post.metaTitle || post.title + ' | Ecomshoot');
      const descriptionMeta = document.querySelector('meta[name="description"]');
      const ogTitleMeta = document.querySelector('meta[property="og:title"]');
      const ogDescriptionMeta = document.querySelector('meta[property="og:description"]');
      const ogImageMeta = document.querySelector('meta[property="og:image"]');
      const canonicalMeta = document.querySelector('link[rel="canonical"]');
      if (descriptionMeta) descriptionMeta.setAttribute('content', post.metaDescription || post.excerpt);
      if (ogTitleMeta) ogTitleMeta.setAttribute('content', post.metaTitle || post.title + ' | Ecomshoot');
      if (ogDescriptionMeta) ogDescriptionMeta.setAttribute('content', post.metaDescription || post.excerpt);
      if (ogImageMeta) ogImageMeta.setAttribute('content', url(post.image));
      const canonOrigin = 'https://demo.ecomshoots.in';
      const cleanCanonUrl = canonOrigin + '/blog/' + encodeURIComponent(post.slug);
      if (canonicalMeta) canonicalMeta.setAttribute('href', (post.canonicalUrl && /^https:\/\/demo\.ecomshoots\.in\/blog\//i.test(post.canonicalUrl)) ? post.canonicalUrl : cleanCanonUrl);

      let schemaPayload = post.schemaJsonLd || '';
      if (!schemaPayload) {
        const fallbackGraph = [
          {
            '@type': 'Organization',
            '@id': canonOrigin + '/#organization',
            name: 'Ecomshoot',
            url: canonOrigin + '/',
            logo: { '@type': 'ImageObject', url: canonOrigin + '/assets/images/ecomshoot-logo.svg' },
            image: canonOrigin + '/assets/images/ecomshoot-logo.svg',
            email: D.site.email,
            telephone: '+91' + String(D.site.phone || '').replace(/\D+/g, ''),
            address: { '@type': 'PostalAddress', addressLocality: 'New Delhi', addressRegion: 'Delhi', addressCountry: 'IN' },
            areaServed: 'Delhi NCR, India'
          },
          {
            '@type': 'BreadcrumbList',
            '@id': cleanCanonUrl + '#breadcrumb',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: canonOrigin + '/' },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: canonOrigin + '/blog' },
              { '@type': 'ListItem', position: 3, name: post.title, item: cleanCanonUrl }
            ]
          },
          {
            '@type': 'BlogPosting',
            '@id': cleanCanonUrl + '#article',
            mainEntityOfPage: { '@type': 'WebPage', '@id': cleanCanonUrl },
            headline: post.title,
            description: post.metaDescription || post.excerpt || post.title,
            url: cleanCanonUrl,
            image: [canonOrigin + '/' + String(post.image || 'assets/images/hero-studio.webp').replace(/^\/+/, '')],
            datePublished: post.publishedISO || undefined,
            author: { '@type': 'Person', name: post.author || 'VisualNest Editorial Desk' },
            publisher: { '@id': canonOrigin + '/#organization' }
          }
        ];
        schemaPayload = JSON.stringify({ '@context': 'https://schema.org', '@graph': fallbackGraph }, null, 2);
      }
      document.querySelectorAll('script[type="application/ld+json"]').forEach(function (el) {
        if (el.id !== 'dynamic-blog-schema') el.remove();
      });
      let ldEl = document.getElementById('dynamic-blog-schema');
      if (!ldEl) {
        ldEl = document.createElement('script');
        ldEl.type = 'application/ld+json';
        ldEl.id = 'dynamic-blog-schema';
        document.head.appendChild(ldEl);
      }
      ldEl.textContent = schemaPayload;

      if (blogHeroForm) {
        if (post.consultationEnabled === false) {
          blogHeroForm.style.display = 'none';
        } else {
          blogHeroForm.style.display = '';
          const h2 = blogHeroForm.querySelector('h2');
          const pEl = blogHeroForm.querySelector('p');
          const submitBtn = blogHeroForm.querySelector('button[type="submit"]');
          if (h2 && post.consultationHeading) h2.textContent = post.consultationHeading;
          if (pEl && post.consultationDescription) pEl.textContent = post.consultationDescription;
          if (submitBtn && post.consultationButton) submitBtn.innerHTML = esc(post.consultationButton) + ' <span aria-hidden="true">&rarr;</span>';
        }
      }

      const bc = document.getElementById('blog-breadcrumb-cat');
      const catBadge = document.getElementById('blog-hero-cat');
      const titleEl = document.getElementById('blog-hero-title');
      const metaEl = document.getElementById('blog-hero-meta');
      if (bc) bc.textContent = post.categoryName;
      if (catBadge) catBadge.textContent = post.categoryName;
      if (titleEl) titleEl.textContent = post.title;
      if (metaEl) metaEl.innerHTML = 'By <strong>' + esc(post.author) + '</strong>' + (post.authorRole ? ' (' + esc(post.authorRole) + ')' : '') + ' &middot; ' + esc(post.published) + ' &middot; ' + esc(post.readTime);

      const blogHero = document.querySelector('.blog-detail-hero');
      const blogHeroContainer = blogHero && blogHero.querySelector('.container');
      const blogHeroCopy = blogHeroContainer && (
        blogHeroContainer.classList.contains('blog-detail-heading')
          ? blogHeroContainer
          : blogHeroContainer.querySelector('.blog-detail-heading')
      );
      if (blogHeroContainer && blogHeroCopy && !document.getElementById('blog-hero-excerpt')) {
        const heroExcerpt = document.createElement('p');
        heroExcerpt.className = 'blog-hero-excerpt';
        heroExcerpt.id = 'blog-hero-excerpt';
        heroExcerpt.textContent = post.excerpt;
        if (metaEl && metaEl.parentNode === blogHeroCopy) {
          metaEl.insertAdjacentElement('afterend', heroExcerpt);
        } else {
          blogHeroCopy.appendChild(heroExcerpt);
        }
        const heroActions = document.createElement('div');
        heroActions.className = 'hero-cta-group blog-detail-hero-actions';
        heroActions.innerHTML =
          '<a class="btn btn-primary btn-magnetic" href="#blog-reading">Read the Guide &darr;</a>' +
          '<a class="btn btn-outline" href="#strategy-call">Request a Free Callback</a>';
        blogHeroCopy.appendChild(heroActions);
      } else if (document.getElementById('blog-hero-excerpt')) {
        document.getElementById('blog-hero-excerpt').textContent = post.excerpt;
      }

      const blogReadingSection = document.querySelector('.blog-reading-section');
      if (blogReadingSection) blogReadingSection.id = 'blog-reading';

      let bodyMarkup = '';
      let tocItems = '';
      if (Array.isArray(post.sections) && post.sections.length) {
        tocItems = post.sections.map(function (section) {
          return '<li><a href="#' + esc(section.id) + '">' + esc(section.title) + '</a></li>';
        }).join('');
        bodyMarkup = post.sections.map(function (section) {
          const paragraphs = section.paragraphs.map(function (paragraph) { return '<p>' + esc(paragraph) + '</p>'; }).join('');
          const points = section.points ? '<ul class="blog-article-points">' + section.points.map(function (point) { return '<li>' + esc(point) + '</li>'; }).join('') + '</ul>' : '';
          const image = section.image ? '<figure class="blog-inline-image"><img ' + responsiveImage(section.image, false, 3) + ' alt="' + esc(section.imageAlt || '') + '"></figure>' : '';
          return '<section class="blog-article-section" id="' + esc(section.id) + '"><h2>' + esc(section.title) + '</h2>' + paragraphs + points + image + '</section>';
        }).join('');
      } else {
        const temp = document.createElement('div');
        temp.innerHTML = post.content || '';
        Array.from(temp.querySelectorAll('h2')).forEach(function (h2, idx) {
          if (!h2.id) h2.id = 'sec-' + (idx + 1);
          tocItems += '<li><a href="#' + esc(h2.id) + '">' + esc(h2.textContent) + '</a></li>';
        });
        bodyMarkup = '<section class="blog-article-section">' + temp.innerHTML + '</section>';
      }

      const faqMarkup = (post.faqs || []).map(function (faq, index) {
        const isFirst = index === 0;
        return (
          '<div class="faq-item ' + (isFirst ? 'open' : '') + '">' +
          '<button type="button" class="faq-question" aria-expanded="' + (isFirst ? 'true' : 'false') + '">' +
          '<span>' + esc(faq.question) + '</span><span class="faq-icon" aria-hidden="true">' + (isFirst ? '−' : '+') + '</span></button>' +
          '<div class="faq-answer"' + (isFirst ? ' style="max-height:260px;"' : '') + '><div class="faq-answer-inner">' + esc(faq.answer) + '</div></div>' +
          '</div>'
        );
      }).join('');

      const blogTocMarkup =
        '<nav class="blog-toc card" aria-label="On this page">' +
        '<span class="eyebrow">On this page</span><h2>Explore This Guide</h2>' +
        '<div class="blog-toc-track" aria-hidden="true"><span class="blog-toc-slider"></span></div>' +
        '<ol>' + tocItems +
        (faqMarkup ? '<li><a href="#blog-faqs">Frequently asked questions</a></li>' : '') +
        '<li><a href="#blog-enquiry">Plan a shoot</a></li>' +
        '<li><a href="#related-articles">Related articles</a></li></ol></nav>';

      blogDetailMount.innerHTML =
        '<div class="blog-reading-layout">' +
        '<article class="blog-article">' +
        '<figure class="blog-lead-image card"><img ' + responsiveImage(post.image, true, 3) + ' alt="' + esc(post.imageAlt || post.title) + '">' +
        (post.imageCaption ? '<figcaption style="padding:.65rem 1rem;font-size:.85rem;color:var(--text-muted);">' + esc(post.imageCaption) + '</figcaption>' : '') +
        '</figure>' +
        bodyMarkup +
        (faqMarkup ? '<section class="blog-article-section blog-faq-section" id="blog-faqs"><span class="eyebrow">Common questions</span><h2>Frequently asked questions</h2><div class="faq-list">' + faqMarkup + '</div></section>' : '') +
        '<section class="blog-detail-cta" id="blog-enquiry"><div class="blog-detail-cta-copy"><span class="eyebrow">Make your next shoot count</span>' +
        '<h2>Planning product photography for your brand?</h2>' +
        '<p>Tell us what you are creating and our New Delhi studio team will help shape a practical shoot plan.</p>' +
        '<div class="service-enquiry-actions"><a class="btn btn-primary btn-magnetic" href="#strategy-call">Start an Enquiry &rarr;</a>' +
        '<a class="btn btn-outline" href="tel:' + esc(D.site.phone) + '">Call ' + esc(D.site.phone) + '</a></div></div></section>' +
        '</article>' +
        '<aside class="blog-sidebar" aria-label="Article table of contents">' + blogTocMarkup + '</aside>' +
        '</div>';

      const relMount = document.getElementById('related-blogs-mount');
      if (relMount) {
        relMount.innerHTML = (relatedPosts || [])
          .filter(function (b) { return b.slug !== post.slug; })
          .map(function (r) {
            const rUrl = blogUrl(r);
            return (
              '<article class="blog-card blog-related-card card reveal revealed">' +
              '<a href="' + rUrl + '" class="blog-card-image">' +
              '<img ' + responsiveImage(r.image, false, 3) + ' alt="' + esc(r.title) + '"></a>' +
              '<div class="blog-card-body"><div class="blog-card-meta"><span class="blog-category-chip">' + esc(r.categoryName) + '</span><span class="blog-date">' + esc(r.readTime) + '</span></div>' +
              '<h3 class="blog-card-title"><a href="' + rUrl + '">' + esc(r.title) + '</a></h3>' +
              '<p class="blog-card-excerpt">' + esc(r.excerpt) + '</p>' +
              '<div class="blog-card-footer"><span class="blog-author">' + esc(r.published) + '</span><a class="btn btn-primary btn-sm blog-read-more" href="' + rUrl + '">Read More <span aria-hidden="true">&rarr;</span></a></div></div></article>'
            );
          })
          .join('');
      }

      const toc = document.querySelector('.blog-toc');
      const tocLinks = toc ? Array.from(toc.querySelectorAll('a[href^="#"]')) : [];
      const tocSlider = toc && toc.querySelector('.blog-toc-slider');
      const tocTargets = tocLinks
        .map(function (link) {
          const href = link.getAttribute('href');
          const target = href ? document.getElementById(href.slice(1)) : null;
          if (target && !target.style.scrollMarginTop) target.style.scrollMarginTop = '6.5rem';
          return target ? { link: link, target: target } : null;
        })
        .filter(Boolean);

      function setActiveTocLink(activeTarget) {
        if (!toc || !tocSlider) return;
        const activeItem = tocTargets.find(function (item) { return item.target === activeTarget; });
        if (!activeItem) return;
        tocLinks.forEach(function (link) {
          const isActive = link === activeItem.link;
          link.classList.toggle('active', isActive);
          if (isActive) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
        const linkRect = activeItem.link.getBoundingClientRect();
        const trackRect = tocSlider.parentElement.getBoundingClientRect();
        const sliderHeight = Math.max(28, linkRect.height - 10);
        const offset = linkRect.top - trackRect.top + 5;
        tocSlider.style.height = sliderHeight + 'px';
        tocSlider.style.transform = 'translateY(' + offset + 'px)';
      }

      if (tocTargets.length) {
        if (window.__blogTocScrollHandler) {
          window.removeEventListener('scroll', window.__blogTocScrollHandler);
          window.removeEventListener('resize', window.__blogTocScrollHandler);
        }
        let scrollFrame = 0;
        const updateActiveTocLink = function () {
          window.cancelAnimationFrame(scrollFrame);
          scrollFrame = window.requestAnimationFrame(function () {
            const marker = window.innerHeight * 0.28;
            let activeTarget = tocTargets[0].target;
            tocTargets.forEach(function (item) {
              if (item.target.getBoundingClientRect().top <= marker) {
                activeTarget = item.target;
              }
            });
            setActiveTocLink(activeTarget);
          });
        };
        window.__blogTocScrollHandler = updateActiveTocLink;
        window.addEventListener('scroll', updateActiveTocLink, { passive: true });
        window.addEventListener('resize', updateActiveTocLink);
        tocLinks.forEach(function (link) {
          link.addEventListener('click', function (e) {
            const href = link.getAttribute('href');
            const target = href ? document.getElementById(href.slice(1)) : null;
            if (target) {
              e.preventDefault();
              target.scrollIntoView({ behavior: 'smooth', block: 'start' });
              setActiveTocLink(target);
            }
          });
        });
        updateActiveTocLink();
      }
    }

    const fallbackPost = D.blogs.find(function (b) { return b.slug === slug; }) || D.blogs[0];
    fetch(url('api/blogs.php?slug=' + encodeURIComponent(slug) + (isPreview ? '&preview=1' : '')))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && Array.isArray(data.posts) && data.posts.length) {
          renderBlogDetail(mapDbPost(data.posts[0]), (data.related || []).map(mapDbPost));
        } else {
          renderBlogDetail(fallbackPost, D.blogs);
        }
      })
      .catch(function () {
        renderBlogDetail(fallbackPost, D.blogs);
      });
    return;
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
