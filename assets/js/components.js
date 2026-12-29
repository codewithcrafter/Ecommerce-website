/**
 * Shared UI Components Renderer (Navbar, Footer, Lightbox, 5s Popup Modal, WhatsApp & Forms)
 * Zero backend required — runs cleanly via VS Code Live Server or static hosting.
 */
(function () {
  const ROOT = '/product-photography-agency/';

  function url(path) {
    if (!path || path === './' || path === '/' || path === 'index.html' || path === '/index.html') return ROOT;
    if (/^(?:https?:|mailto:|tel:|#|data:)/i.test(path)) return path;
    return ROOT + path.replace(/^\/+/, '').replace(/\/+([?#]|$)/, '$1');
  }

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

  function serviceIcon(name) {
    const start = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
    const icons = {
      camera: '<path d="M4 7h3l1.5-2h7L17 7h3v12H4z"/><circle cx="12" cy="13" r="3"/>',
      bag: '<path d="M4 8h16l-1 12H5L4 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
      hanger: '<path d="M12 5a2 2 0 1 0-2-2"/><path d="M12 5v4l-8 7c-.8.7-.3 2 0 2h16c.3 0 .8-1.3 0-2l-8-7"/>',
      gem: '<path d="M6 3h12l4 6-10 12L2 9l4-6z"/><path d="M2 9h20M6 3l3 6 3 12 3-12 3-6"/>',
      utensils: '<path d="M7 3v7M4 3v4a3 3 0 0 0 6 0V3M7 10v11M17 3v18M17 3c-2 2-3 5-3 8h3"/>',
      home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/>',
      rotate: '<path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2"/>',
      sparkles: '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3z"/><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14z"/>',
      image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/>'
    };
    return start + (icons[name] || icons.camera) + '</svg>';
  }

  function renderEnquiryFormMarkup(options) {
    const D = window.STUDIO_DATA;
    const fid = options.id || 'enquiryForm';
    const pre = options.preselectedService || '';
    const compact = Boolean(options.compact);
    if (options.variant === 'quick-project') {
      const serviceOptions = D.services
        .map(function (service) {
          return '<option value="' + esc(service.title) + '">' + esc(service.title) + '</option>';
        })
        .join('');
      return (
        '<form id="' + esc(fid) + '" class="quick-project-form" data-enquiry-form="true" data-form-type="quick-project" novalidate>' +
        '<div class="hp-field" aria-hidden="true">' +
        '<label for="' + esc(fid) + '_hp">Leave blank</label>' +
        '<input type="text" id="' + esc(fid) + '_hp" name="website_url" tabindex="-1" autocomplete="off">' +
        '</div>' +
        '<div class="form-feedback" aria-live="polite"></div>' +
        '<div class="form-grid">' +
        '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_name">Full Name <span aria-hidden="true">*</span></label>' +
        '<input class="form-control" type="text" id="' + esc(fid) + '_name" name="full_name" required minlength="2" maxlength="120" autocomplete="name" placeholder="Enter your full name"></div>' +
        '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_phone">Phone Number <span aria-hidden="true">*</span></label>' +
        '<input class="form-control" type="tel" id="' + esc(fid) + '_phone" name="phone" required minlength="8" maxlength="30" autocomplete="tel" inputmode="tel" placeholder="e.g. 9876543210"></div>' +
        '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_email">Email <span aria-hidden="true">*</span></label>' +
        '<input class="form-control" type="email" id="' + esc(fid) + '_email" name="email" required maxlength="150" autocomplete="email" placeholder="you@brand.com"></div>' +
        '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_company">Company Name</label>' +
        '<input class="form-control" type="text" id="' + esc(fid) + '_company" name="company_name" maxlength="150" autocomplete="organization" placeholder="Your company or brand"></div>' +
        '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_service">Service Required <span aria-hidden="true">*</span></label>' +
        '<select class="form-control" id="' + esc(fid) + '_service" name="photography_service" required><option value="">Choose a service</option>' + serviceOptions + '</select></div>' +
        '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_budget">Budget Range</label>' +
        '<select class="form-control" id="' + esc(fid) + '_budget" name="project_budget"><option value="">Select a budget range</option>' +
        '<option value="Under ₹25,000">Under ₹25,000</option><option value="₹25,000 - ₹50,000">₹25,000 - ₹50,000</option>' +
        '<option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option><option value="₹1,00,000+">₹1,00,000+</option>' +
        '<option value="Prefer to discuss">Prefer to discuss</option></select></div>' +
        '<div class="form-group full"><label class="form-label" for="' + esc(fid) + '_details">Project Details <span aria-hidden="true">*</span></label>' +
        '<textarea class="form-control" id="' + esc(fid) + '_details" name="project_details" required rows="5" maxlength="3000" placeholder="Tell us about your products, goals and shoot requirements..."></textarea></div>' +
        '<div class="simple-enquiry-actions form-group full">' +
        '<button type="submit" class="btn quick-project-submit" data-channel="whatsapp">Send via WhatsApp <span aria-hidden="true">&rarr;</span></button>' +
        '<button type="submit" class="btn btn-outline" data-channel="email">Send via Email</button></div>' +
        '</div></form>'
      );
    }
    if (options.variant === 'callback') {
      return (
        '<form id="' + esc(fid) + '" class="strategy-call-form" data-enquiry-form="true" data-form-type="callback" novalidate>' +
        '<div class="hp-field" aria-hidden="true">' +
        '<label for="' + esc(fid) + '_hp">Leave blank</label>' +
        '<input type="text" id="' + esc(fid) + '_hp" name="website_url" tabindex="-1" autocomplete="off">' +
        '</div>' +
        '<div class="form-feedback" aria-live="polite"></div>' +
        '<div class="form-grid">' +
        '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_name">Full Name <span aria-hidden="true">*</span></label>' +
        '<input class="form-control" type="text" id="' + esc(fid) + '_name" name="full_name" required minlength="2" maxlength="120" autocomplete="name" placeholder="Enter your full name"></div>' +
        '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_email">Email Address <span aria-hidden="true">*</span></label>' +
        '<input class="form-control" type="email" id="' + esc(fid) + '_email" name="email" required maxlength="150" autocomplete="email" placeholder="Enter your email address"></div>' +
        '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_phone">Contact Number <span aria-hidden="true">*</span></label>' +
        '<input class="form-control" type="tel" id="' + esc(fid) + '_phone" name="phone" required minlength="8" maxlength="30" autocomplete="tel" inputmode="tel" placeholder="Enter your contact number"></div>' +
        '<div class="form-group full"><button type="submit" class="btn strategy-call-submit" data-channel="whatsapp">Request Free Callback <span aria-hidden="true">&rarr;</span></button></div>' +
        '</div></form>'
      );
    }
    if (options.variant === 'service-hero') {
      return (
        '<form id="' + esc(fid) + '" class="simple-enquiry-form service-hero-short-form" data-enquiry-form="true" data-form-type="booking" novalidate>' +
        '<div class="hp-field" aria-hidden="true">' +
        '<label for="' + esc(fid) + '_hp">Leave blank</label>' +
        '<input type="text" id="' + esc(fid) + '_hp" name="website_url" tabindex="-1" autocomplete="off">' +
        '</div>' +
        (pre ? '<input type="hidden" name="photography_service" value="' + esc(pre) + '">' : '') +
        '<div class="form-feedback" aria-live="polite"></div>' +
        '<div class="form-grid">' +
        '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_name">Full Name *</label>' +
        '<input class="form-control" type="text" id="' + esc(fid) + '_name" name="full_name" required minlength="2" maxlength="120" autocomplete="name" placeholder="Your name"></div>' +
        '<div class="form-group"><label class="form-label" for="' + esc(fid) + '_phone">Phone Number *</label>' +
        '<input class="form-control" type="tel" id="' + esc(fid) + '_phone" name="phone" required minlength="8" maxlength="30" autocomplete="tel" placeholder="e.g. 9876543210"></div>' +
        '<div class="form-group full"><label class="form-label" for="' + esc(fid) + '_email">Email Address *</label>' +
        '<input class="form-control" type="email" id="' + esc(fid) + '_email" name="email" required maxlength="150" autocomplete="email" placeholder="you@brand.com"></div>' +
        '<div class="form-group full"><label class="form-label" for="' + esc(fid) + '_details">SKU Count / Brief *</label>' +
        '<input class="form-control" type="text" id="' + esc(fid) + '_details" name="project_details" required minlength="3" maxlength="300" placeholder="e.g. 15 skincare bottles, white BG + lifestyle"></div>' +
        '<div class="simple-enquiry-actions form-group full">' +
        '<button type="submit" data-channel="whatsapp" class="btn btn-primary btn-magnetic">WhatsApp Quote &rarr;</button>' +
        '<button type="submit" data-channel="email" class="btn btn-outline btn-magnetic">Email Quote</button>' +
        '</div></div></form>'
      );
    }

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
          '<div class="form-group full"><label class="form-label" for="' + esc(fid) + '_details">' + (compact ? 'Project Details' : 'Message / Project Details') + '</label>' +
          '<textarea class="form-control" id="' + esc(fid) + '_details" name="project_details" rows="' + (compact ? '3' : '5') + '" maxlength="3000" placeholder="Tell us about your products and shoot requirements..."></textarea></div>'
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
          '<div class="form-group full"><label class="form-label" for="' + esc(fid) + '_message">' + (compact ? 'Project Note *' : 'Message *') + '</label>' +
          '<textarea class="form-control" id="' + esc(fid) + '_message" name="message" rows="' + (compact ? '2' : '5') + '" required maxlength="3000" placeholder="Tell us about your products, SKU count, or shoot goals..."></textarea></div>'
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
    ROOT: ROOT,
    url: url,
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

    const serviceMenuGroups = ['Product & Catalog', 'Creative Shoots', 'Post-Production'];
    const serviceDropdownMarkup = serviceMenuGroups
      .map(function (group) {
        const links = D.services
          .filter(function (srv) { return srv.menuGroup === group; })
          .map(function (srv) {
            return '<a class="dropdown-link" href="' + url('services/' + encodeURIComponent(srv.slug)) + '" role="menuitem"><span class="service-menu-icon">' + serviceIcon(srv.icon) + '</span><strong>' + esc(srv.title) + '</strong></a>';
          })
          .join('');
        return '<section class="service-menu-group"><h3>' + esc(group) + '</h3><div class="service-menu-links">' + links + '</div></section>';
      })
      .join('');

    headerHost.innerHTML =
      '<div class="top-strip">' +
      '<div class="container top-strip-inner">' +
      '<div class="top-contact-links">' +
      '<a href="tel:' + esc(D.site.phone) + '">' +
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg> ' +
      esc(D.site.phone) + '</a>' +
      '<a href="mailto:' + esc(D.site.email) + '">' +
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg> ' +
      esc(D.site.email) + '</a>' +
      '<span class="top-studio-label">New Delhi Commercial Studio</span>' +
      '</div>' +
      '<div class="top-social-row" aria-label="Social media channels">' + socialPills + '</div>' +
      '</div></div>' +
      '<header class="site-header" id="siteHeader">' +
      '<div class="container navbar">' +
      '<a href="' + url('/') + '" class="brand-logo">' +
      '<span class="brand-mark" aria-hidden="true"><img src="' + url('assets/images/visualnest-mark.svg') + '" width="30" height="30" alt=""></span>' +
      '<span class="brand-text">' + esc(D.site.brandName) + '<small>Delhi Product Studio</small></span>' +
      '</a>' +
      '<nav aria-label="Primary Navigation"><ul class="nav-menu" id="primaryNavMenu">' +
      '<li class="nav-item"><a class="nav-link ' + (activeNav === 'home' ? 'active' : '') + '" href="' + url('/') + '">Home</a></li>' +
      '<li class="nav-item"><a class="nav-link ' + (activeNav === 'about' ? 'active' : '') + '" href="' + url('about') + '">About</a></li>' +
      '<li class="nav-item"><a class="nav-link ' + (activeNav === 'studio' ? 'active' : '') + '" href="' + url('studio') + '">Our Studio</a></li>' +
      '<li class="nav-item"><a class="nav-link ' + (activeNav === 'portfolio' ? 'active' : '') + '" href="' + url('portfolio') + '">Portfolio</a></li>' +
      '<li class="nav-item has-dropdown"><a class="nav-link ' + (activeNav === 'services' ? 'active' : '') + '" href="' + url('services') + '" aria-haspopup="true" aria-expanded="false">Services <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg></a>' +
      '<div class="nav-dropdown" role="menu"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:.75rem;padding-bottom:.6rem;border-bottom:1px solid var(--border-subtle);"><strong style="font-size:.85rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.05em;">Commercial Services</strong><a href="' + url('services') + '" class="link-arrow" style="font-size:.84rem;">View All Services &rarr;</a></div>' +
      '<div class="service-menu-groups">' + serviceDropdownMarkup + '</div></div></li>' +
      '<li class="nav-item"><a class="nav-link ' + (activeNav === 'blog' ? 'active' : '') + '" href="' + url('blog') + '">Blog</a></li>' +
      '<li class="nav-item"><a class="nav-link ' + (activeNav === 'contact' ? 'active' : '') + '" href="' + url('contact') + '">Contact</a></li>' +
      '</ul></nav>' +
      '<div class="nav-actions">' +
      '<a href="' + url('contact') + '" class="btn btn-primary btn-sm btn-magnetic btn-book-header">Book a Photoshoot</a>' +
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
        return '<li><a href="' + url('services/' + encodeURIComponent(srv.slug)) + '">' + esc(srv.title) + '</a></li>';
      })
      .join('');

    footerHost.innerHTML =
      '<footer class="site-footer"><div class="container"><div class="footer-grid">' +
      '<div><a href="' + url('/') + '" class="brand-logo" style="margin-bottom:1rem;">' +
      '<span class="brand-mark" aria-hidden="true"><img src="' + url('assets/images/visualnest-mark.svg') + '" width="30" height="30" alt=""></span>' +
      '<span class="brand-text">' + esc(D.site.brandName) + '<small>Product Photography Agency in Delhi</small></span></a>' +
      '<p style="font-size:.92rem;max-width:34ch;margin:0 0 1.2rem;">Commercial photography, white-background e-commerce catalogs, macro jewellery, fashion lookbooks, and studio product reels produced in New Delhi.</p>' +
      '<div class="top-social-row">' + footerSocials + '</div></div>' +
      '<div><h4 class="footer-title">Studio Navigation</h4><ul class="footer-links">' +
      '<li><a href="' + url('/') + '">Home</a></li>' +
      '<li><a href="' + url('about') + '">About</a></li>' +
      '<li><a href="' + url('studio') + '">Our Studio</a></li>' +
      '<li><a href="' + url('portfolio') + '">Portfolio &amp; Gallery</a></li>' +
      '<li><a href="' + url('services') + '">All Services</a></li>' +
      '<li><a href="' + url('blog') + '">Blog &amp; Guides</a></li>' +
      '<li><a href="' + url('contact') + '">Book a Photoshoot</a></li>' +
      '<li><a href="' + url('contact') + '">Contact</a></li>' +
      '</ul></div>' +
      '<div><h4 class="footer-title">Photography Services</h4><ul class="footer-links">' + footerServiceLinks + '</ul></div>' +
      '<div><h4 class="footer-title">Delhi Studio Contact</h4><ul class="footer-links">' +
      '<li><strong>Phone:</strong> <a href="tel:' + esc(D.site.phone) + '">' + esc(D.site.phone) + '</a></li>' +
      '<li><strong>Email:</strong> <a href="mailto:' + esc(D.site.email) + '">' + esc(D.site.email) + '</a></li>' +
      '<li><strong>Location:</strong> ' + esc(D.site.location) + '</li>' +
      '<li><strong>Hours:</strong> ' + esc(D.site.hours) + '</li>' +
      '<li style="margin-top:.6rem;"><a href="' + url('contact') + '" class="btn btn-primary btn-sm btn-magnetic">Request Custom Estimate</a></li>' +
      '</ul></div></div>' +
      '<div class="footer-bottom"><span>&copy; 2026 ' + esc(D.site.brandName) + ' &mdash; Product Photography Agency in Delhi. All rights reserved.</span>' +
      '<div style="display:flex;gap:1.25rem;"><a href="' + url('sitemap.xml') + '">XML Sitemap</a><a href="' + url('robots.txt') + '">Robots.txt</a></div></div></div></footer>' +
      '<div class="floating-actions-stack">' +
      '<button type="button" class="float-action-btn float-top-btn" id="backToTopBtn" aria-label="Back to top" title="Back to top">' +
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>' +
      '</button>' +
      '<a class="float-action-btn float-whatsapp-btn" href="https://wa.me/' + esc(D.site.whatsappNumber) + '?text=' + encodeURIComponent('Hello, I would like to enquire about a product photoshoot in Delhi.') + '" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="WhatsApp Studio">' +
      socialSvg('whatsapp') +
      '</a>' +
      '<a class="float-action-btn float-call-btn" href="tel:' + esc(D.site.phone) + '" aria-label="Call ' + esc(D.site.phone) + '" title="Call ' + esc(D.site.phone) + '">' +
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>' +
      '</a>' +
      '</div>' +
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
      renderEnquiryFormMarkup({ id: 'popupEnquiryForm', compact: true, variant: 'booking' }) +
      '</div>' +
      '</div></div>';
  }

  // Mount any page-level form containers declared via data-mount-enquiry-form
  const bookingParams = document.body.getAttribute('data-nav') === 'booking'
    ? new URLSearchParams(window.location.search)
    : null;
  const bookingSlug = bookingParams ? bookingParams.get('service') : '';
  const bookingCategory = bookingParams ? bookingParams.get('category') : '';
  const bookingProject = bookingParams ? bookingParams.get('project') : '';
  const bookingService = D && D.services.find(function (service) {
    return service.slug === bookingSlug || service.title === bookingSlug;
  });
  const bookingNote = bookingProject
    ? 'Interested in a similar shoot to: ' + bookingProject + (bookingCategory ? ' (' + bookingCategory + ')' : '')
    : (bookingCategory ? 'Interested in ' + bookingCategory + ' photography.' : (bookingService ? 'Interested in ' + bookingService.title + '.' : ''));

  document.querySelectorAll('[data-mount-enquiry-form]').forEach(function (el) {
    el.innerHTML = renderEnquiryFormMarkup({
      id: el.getAttribute('data-mount-enquiry-form'),
      preselectedService: el.getAttribute('data-preselected-service') || (bookingService && bookingService.title) || '',
      compact: el.getAttribute('data-compact') === 'true',
      variant: el.getAttribute('data-form-variant') || ''
    });
    if (bookingNote && el.getAttribute('data-mount-enquiry-form') === 'bookingEnquiryForm') {
      const notesInput = el.querySelector('textarea[name="project_details"]');
      if (notesInput && !notesInput.value) {
        notesInput.value = bookingNote;
      }
    }
  });
})();
