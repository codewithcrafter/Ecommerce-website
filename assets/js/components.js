/**
 * Shared UI Components Renderer (Navbar, Footer, Lightbox, 5s Popup Modal, WhatsApp & Forms)
 * Zero backend required — runs cleanly via VS Code Live Server or static hosting.
 */
(function () {
  function esc(str) {
    const div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
  }

  function socialSvg(platform) {
    switch (String(platform).toLowerCase()) {
      case 'instagram':
        return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
      case 'facebook':
        return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>';
      case 'linkedin':
        return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>';
      case 'youtube':
        return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none"/></svg>';
      case 'whatsapp':
      default:
        return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';
    }
  }

  function renderEnquiryFormMarkup(options) {
    const D = window.STUDIO_DATA;
    const fid = options.id || 'enquiryForm';
    const pre = options.preselectedService || '';
    const compact = Boolean(options.compact);
    if (options.variant === 'contact' || options.variant === 'booking') {
      const bookingForm = options.variant === 'booking';
      const formType = bookingForm ? 'booking' : 'contact';
      const fieldsMarkup = bookingForm
        ? (
          '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_name">Full Name *</label>' +
          '<input class="form-control" type="text" id="' + esc(fid) + '_name" name="full_name" required minlength="2" maxlength="120" autocomplete="name" placeholder="Your full name"></div>' +
          '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_phone">Phone Number *</label>' +
          '<input class="form-control" type="tel" id="' + esc(fid) + '_phone" name="phone" required minlength="8" maxlength="30" autocomplete="tel" placeholder="e.g. 9876543210"></div>' +
          '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_email">Email Address *</label>' +
          '<input class="form-control" type="email" id="' + esc(fid) + '_email" name="email" required maxlength="150" autocomplete="email" placeholder="you@brand.com"></div>' +
          '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_company">Brand Name</label>' +
          '<input class="form-control" type="text" id="' + esc(fid) + '_company" name="company_name" maxlength="150" autocomplete="organization" placeholder="Your brand or business"></div>' +
          '<div class="form-group full"><label class="form-label" for="' + esc(fid) + '_details">Message / Project Details</label>' +
          '<textarea class="form-control" id="' + esc(fid) + '_details" name="project_details" rows="5" maxlength="3000" placeholder="Tell us about your products and shoot requirements..."></textarea></div>'
        )
        : (
          '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_name">Full Name *</label>' +
          '<input class="form-control" type="text" id="' + esc(fid) + '_name" name="full_name" required minlength="2" maxlength="120" autocomplete="name" placeholder="Your full name"></div>' +
          '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_email">Email Address *</label>' +
          '<input class="form-control" type="email" id="' + esc(fid) + '_email" name="email" required maxlength="150" autocomplete="email" placeholder="you@brand.com"></div>' +
          '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_phone">Phone Number *</label>' +
          '<input class="form-control" type="tel" id="' + esc(fid) + '_phone" name="phone" required minlength="8" maxlength="30" autocomplete="tel" placeholder="e.g. 9876543210"></div>' +
          '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_company">Brand Name</label>' +
          '<input class="form-control" type="text" id="' + esc(fid) + '_company" name="company_name" maxlength="150" autocomplete="organization" placeholder="Your brand or business"></div>' +
          '<div class="form-group full"><label class="form-label" for="' + esc(fid) + '_message">Message *</label>' +
          '<textarea class="form-control" id="' + esc(fid) + '_message" name="message" rows="5" required maxlength="3000" placeholder="Tell us about your products, goals, or shoot requirements..."></textarea></div>'
        );
      return (
        '<form id="' + esc(fid) + '" class="simple-enquiry-form" data-enquiry-form="true" data-form-type="' + formType + '" novalidate>' +
        '<div class="hp-field" aria-hidden="true">' +
        '<label for="' + esc(fid) + '_hp">Leave blank</label>' +
        '<input type="text" id="' + esc(fid) + '_hp" name="website_url" tabindex="-1" autocomplete="off">' +
        '</div>' +
        '<div class="form-feedback" aria-live="polite"></div>' +
        '<div class="form-grid">' +
        fieldsMarkup +
        '<div class="simple-enquiry-actions form-group full">' +
        '<button type="submit" data-channel="whatsapp" class="btn btn-primary btn-magnetic">Send via WhatsApp &rarr;</button>' +
        '<button type="submit" data-channel="email" class="btn btn-outline btn-magnetic">Send via Email</button>' +
        '</div></div></form>'
      );
    }

    const today = new Date().toISOString().split('T')[0];

    const serviceOptions = D.services
      .map(function (s) {
        const sel = pre === s.title || pre === s.slug ? ' selected' : '';
        return '<option value="' + esc(s.title) + '"' + sel + '>' + esc(s.title) + '</option>';
      })
      .join('');

    return (
      '<form id="' + esc(fid) + '" data-enquiry-form="true" novalidate>' +
      '<div class="hp-field" aria-hidden="true">' +
      '<label for="' + esc(fid) + '_hp">Leave blank</label>' +
      '<input type="text" id="' + esc(fid) + '_hp" name="website_url" tabindex="-1" autocomplete="off">' +
      '</div>' +
      '<div class="form-feedback" aria-live="polite"></div>' +
      '<div class="form-grid">' +
      '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_name">Full Name *</label>' +
      '<input class="form-control" type="text" id="' + esc(fid) + '_name" name="full_name" required minlength="2" maxlength="120" placeholder="Your full name"></div>' +
      '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_email">Email Address *</label>' +
      '<input class="form-control" type="email" id="' + esc(fid) + '_email" name="email" required maxlength="150" placeholder="you@brand.com"></div>' +
      '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_phone">Phone Number *</label>' +
      '<input class="form-control" type="tel" id="' + esc(fid) + '_phone" name="phone" required minlength="8" maxlength="30" placeholder="e.g. 9876543210"></div>' +
      '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_company">Company / Brand Name</label>' +
      '<input class="form-control" type="text" id="' + esc(fid) + '_company" name="company_name" maxlength="150" placeholder="Brand or store name"></div>' +
      '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_budget">Project Budget</label>' +
      '<select class="form-control" id="' + esc(fid) + '_budget" name="project_budget">' +
      '<option value="">Select estimated budget</option>' +
      '<option value="Under ₹25,000">Under ₹25,000</option>' +
      '<option value="₹25,000 - ₹50,000">₹25,000 - ₹50,000</option>' +
      '<option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>' +
      '<option value="₹1,00,000+">₹1,00,000+</option>' +
      '<option value="Custom Quote">Custom Quote</option>' +
      '</select></div>' +
      '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_service">Photography Service *</label>' +
      '<select class="form-control" id="' + esc(fid) + '_service" name="photography_service" required>' +
      '<option value="">Select a service</option>' + serviceOptions +
      '</select></div>' +
      '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_cat">Product Category *</label>' +
      '<select class="form-control" id="' + esc(fid) + '_cat" name="product_category" required>' +
      '<option value="">Select product category</option>' +
      '<option value="Cosmetics & Skincare">Cosmetics &amp; Skincare</option>' +
      '<option value="Jewellery & Watches">Jewellery &amp; Watches</option>' +
      '<option value="Fashion & Apparel">Fashion &amp; Apparel</option>' +
      '<option value="Food & Beverages">Food &amp; Beverages</option>' +
      '<option value="Consumer Electronics">Consumer Electronics</option>' +
      '<option value="Lifestyle & Home">Lifestyle &amp; Home</option>' +
      '<option value="E-Commerce Catalog">E-Commerce Catalog</option>' +
      '<option value="Luxury Goods">Luxury Goods</option>' +
      '<option value="Other Commercial SKUs">Other Commercial SKUs</option>' +
      '</select></div>' +
      '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_count">Number of Products (SKUs) *</label>' +
      '<input class="form-control" type="number" id="' + esc(fid) + '_count" name="number_of_products" required min="1" max="50000" value="10"></div>' +
      '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_date">Preferred Shoot Date</label>' +
      '<input class="form-control" type="date" id="' + esc(fid) + '_date" name="preferred_date" min="' + esc(today) + '"></div>' +
      '<div class="form-group full"><label class="form-label" for="' + esc(fid) + '_details">Project Details</label>' +
      '<textarea class="form-control" id="' + esc(fid) + '_details" name="project_details" rows="' + (compact ? '2' : '4') + '" placeholder="Share marketplace targets (Amazon/Shopify), angle count, props, or video reel requirements..."></textarea></div>' +
      '<div class="form-group full" style="display:flex;flex-direction:row;flex-wrap:wrap;gap:.65rem;">' +
      '<button type="submit" data-channel="whatsapp" class="btn btn-primary btn-magnetic" style="flex:1;min-width:190px;">Send via WhatsApp &rarr;</button>' +
      '<button type="submit" data-channel="email" class="btn btn-outline btn-magnetic" style="flex:1;min-width:170px;">Send via Email</button>' +
      '</div></div></form>'
    );
  }

  window.STUDIO_UI = {
    esc: esc,
    socialSvg: socialSvg,
    renderEnquiryFormMarkup: renderEnquiryFormMarkup
  };

  const D = window.STUDIO_DATA;
  const activeNav = document.body.getAttribute('data-nav') || '';

  const headerHost = document.getElementById('site-header-mount');
  if (headerHost && D) {
    const socialPills = D.site.socialLinks
      .filter(function (s) { return s.platform !== 'whatsapp'; })
      .map(function (s) {
        return '<a class="social-pill" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(s.label) + '" title="' + esc(s.label) + '">' + socialSvg(s.platform) + '</a>';
      })
      .join('');

    const serviceDropdownLinks = D.services
      .map(function (srv) {
        return '<a class="dropdown-link" href="service-details.html?slug=' + encodeURIComponent(srv.slug) + '" role="menuitem"><strong>' + esc(srv.title) + '</strong><span>' + esc(srv.badge) + '</span></a>';
      })
      .join('');

    headerHost.innerHTML =
      '<div class="top-strip">' +
      '<div class="container top-strip-inner">' +
      '<div class="top-contact-links">' +
      '<a href="tel:' + esc(D.site.phone) + '" aria-label="Call Studio">' +
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg> ' +
      esc(D.site.phone) + '</a>' +
      '<a href="mailto:' + esc(D.site.email) + '" aria-label="Email Studio">' +
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg> ' +
      esc(D.site.email) + '</a>' +
      '<span>New Delhi Commercial Studio</span>' +
      '</div>' +
      '<div class="top-social-row" aria-label="Social media channels">' + socialPills + '</div>' +
      '</div></div>' +
      '<header class="site-header" id="siteHeader">' +
      '<div class="container navbar">' +
      '<a href="index.html" class="brand-logo" aria-label="' + esc(D.site.brandName) + ' Home">' +
      '<span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></span>' +
      '<span class="brand-text">' + esc(D.site.brandName) + '<small>Delhi Product Studio</small></span>' +
      '</a>' +
      '<nav aria-label="Primary Navigation"><ul class="nav-menu" id="primaryNavMenu">' +
      '<li class="nav-item"><a class="nav-link ' + (activeNav === 'home' ? 'active' : '') + '" href="index.html">Home</a></li>' +
      '<li class="nav-item"><a class="nav-link ' + (activeNav === 'about' ? 'active' : '') + '" href="about.html">About</a></li>' +
      '<li class="nav-item"><a class="nav-link ' + (activeNav === 'studio' ? 'active' : '') + '" href="studio.html">Our Studio</a></li>' +
      '<li class="nav-item"><a class="nav-link ' + (activeNav === 'portfolio' ? 'active' : '') + '" href="portfolio.html">Portfolio</a></li>' +
      '<li class="nav-item has-dropdown"><a class="nav-link ' + (activeNav === 'services' ? 'active' : '') + '" href="services.html" aria-haspopup="true" aria-expanded="false">Services <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg></a>' +
      '<div class="nav-dropdown" role="menu"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:.75rem;padding-bottom:.6rem;border-bottom:1px solid var(--border-subtle);"><strong style="font-size:.85rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.05em;">Commercial Services</strong><a href="services.html" class="link-arrow" style="font-size:.84rem;">View All Services &rarr;</a></div>' +
      '<div class="dropdown-grid">' + serviceDropdownLinks + '</div></div></li>' +
      '<li class="nav-item"><a class="nav-link ' + (activeNav === 'blog' ? 'active' : '') + '" href="blog.html">Blog</a></li>' +
      '<li class="nav-item"><a class="nav-link ' + (activeNav === 'contact' ? 'active' : '') + '" href="contact.html">Contact</a></li>' +
      '</ul></nav>' +
      '<div class="nav-actions">' +
      '<a href="booking.html" class="btn btn-primary btn-sm btn-magnetic btn-book-header">Book a Photoshoot</a>' +
      '<button type="button" class="mobile-toggle" id="mobileMenuToggle" aria-label="Open navigation menu" aria-controls="primaryNavMenu" aria-expanded="false">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
      '</button></div></div></header>';
  }

  const footerHost = document.getElementById('site-footer-mount');
  if (footerHost && D) {
    const footerSocials = D.site.socialLinks
      .map(function (s) {
        return '<a class="social-pill" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(s.label) + '" title="' + esc(s.label) + '">' + socialSvg(s.platform) + '</a>';
      })
      .join('');

    const footerServiceLinks = D.services
      .map(function (srv) {
        return '<li><a href="service-details.html?slug=' + encodeURIComponent(srv.slug) + '">' + esc(srv.title) + '</a></li>';
      })
      .join('');

    footerHost.innerHTML =
      '<footer class="site-footer"><div class="container"><div class="footer-grid">' +
      '<div><a href="index.html" class="brand-logo" style="margin-bottom:1rem;">' +
      '<span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></span>' +
      '<span class="brand-text">' + esc(D.site.brandName) + '<small>Product Photography Agency in Delhi</small></span></a>' +
      '<p style="font-size:.92rem;max-width:34ch;margin:0 0 1.2rem;">Commercial photography, white-background e-commerce catalogs, macro jewellery, fashion lookbooks, and studio product reels produced in New Delhi.</p>' +
      '<div class="top-social-row">' + footerSocials + '</div></div>' +
      '<div><h4 class="footer-title">Studio Navigation</h4><ul class="footer-links">' +
      '<li><a href="index.html">Home</a></li>' +
      '<li><a href="about.html">About</a></li>' +
      '<li><a href="studio.html">Our Studio</a></li>' +
      '<li><a href="portfolio.html">Portfolio &amp; Gallery</a></li>' +
      '<li><a href="services.html">All Services</a></li>' +
      '<li><a href="blog.html">Blog &amp; Guides</a></li>' +
      '<li><a href="booking.html">Book a Photoshoot</a></li>' +
      '<li><a href="contact.html">Contact</a></li>' +
      '</ul></div>' +
      '<div><h4 class="footer-title">Photography Services</h4><ul class="footer-links">' + footerServiceLinks + '</ul></div>' +
      '<div><h4 class="footer-title">Delhi Studio Contact</h4><ul class="footer-links">' +
      '<li><strong>Phone:</strong> <a href="tel:' + esc(D.site.phone) + '">' + esc(D.site.phone) + '</a></li>' +
      '<li><strong>Email:</strong> <a href="mailto:' + esc(D.site.email) + '">' + esc(D.site.email) + '</a></li>' +
      '<li><strong>Location:</strong> ' + esc(D.site.location) + '</li>' +
      '<li><strong>Hours:</strong> ' + esc(D.site.hours) + '</li>' +
      '<li style="margin-top:.6rem;"><a href="booking.html" class="btn btn-primary btn-sm btn-magnetic">Request Custom Estimate</a></li>' +
      '</ul></div></div>' +
      '<div class="footer-bottom"><span>&copy; 2026 ' + esc(D.site.brandName) + ' &mdash; Product Photography Agency in Delhi. All rights reserved.</span>' +
      '<div style="display:flex;gap:1.25rem;"><a href="sitemap.xml">XML Sitemap</a><a href="robots.txt">Robots.txt</a></div></div></div></footer>' +
      '<a class="whatsapp-float" href="https://wa.me/' + esc(D.site.whatsappNumber) + '?text=' + encodeURIComponent('Hello, I would like to enquire about a product photoshoot in Delhi.') + '" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">' +
      socialSvg('whatsapp') + '<span>WhatsApp Studio</span></a>' +
      '<div class="modal-backdrop" id="galleryLightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Image preview">' +
      '<div class="lightbox-card"><button type="button" class="modal-close" id="lightboxClose" aria-label="Close preview">&times;</button>' +
      '<img id="lightboxImage" src="" alt=""><div class="lightbox-caption"><strong id="lightboxTitle"></strong><span id="lightboxCategory" style="font-size:.85rem;color:var(--accent);font-weight:700;"></span></div></div></div>' +
      '<div class="modal-backdrop" id="videoLightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Video preview">' +
      '<div class="lightbox-card video-lightbox-card"><button type="button" class="modal-close" id="videoLightboxClose" aria-label="Close video preview">&times;</button>' +
      '<video id="videoLightboxPlayer" controls playsinline autoplay></video></div></div>' +
      '<div class="modal-backdrop" id="popupEnquiryModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="popupEnquiryHeading">' +
      '<div class="modal-card popup-modal-card"><button type="button" class="modal-close" id="popupEnquiryClose" aria-label="Close enquiry popup">&times;</button>' +
      '<div class="popup-creative-panel">' +
      '<span class="eyebrow">Creative Studio Booking</span>' +
      '<h3>Turn your products into scroll-stopping visuals.</h3>' +
      '<p>Cosmetics, jewellery, fashion, food, electronics and lifestyle shoots—planned around your brand.</p>' +
      '<div class="popup-contact-row"><a href="tel:' + esc(D.site.phone) + '">' + esc(D.site.phone) + '</a><a href="mailto:' + esc(D.site.email) + '">' + esc(D.site.email) + '</a></div>' +
      '</div>' +
      '<div class="popup-form-panel">' +
      '<span class="eyebrow">Quick Shoot Estimate</span>' +
      '<h3 id="popupEnquiryHeading">Plan Your Product Photoshoot</h3>' +
      '<p>Share a few details and continue through WhatsApp or email.</p>' +
      renderEnquiryFormMarkup({ id: 'popupEnquiryForm', compact: true }) +
      '</div>' +
      '</div></div>';
  }

  // Mount any page-level form containers declared via data-mount-enquiry-form
  document.querySelectorAll('[data-mount-enquiry-form]').forEach(function (el) {
    el.innerHTML = renderEnquiryFormMarkup({
      id: el.getAttribute('data-mount-enquiry-form'),
      preselectedService: el.getAttribute('data-preselected-service') || '',
      compact: el.getAttribute('data-compact') === 'true',
      variant: el.getAttribute('data-form-variant') || ''
    });
  });
})();
