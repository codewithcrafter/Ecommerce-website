/**
 * Main Interactive Behaviors — Navigation, FAQ, 5-Second Popup Enquiry,
 * Frontend Validation, and WhatsApp / Mailto Enquiry Dispatch
 */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    const D = window.STUDIO_DATA || {};
    const site = D.site || { phone: '8767595464', email: 'lightyagami678@gmail.com', whatsappNumber: '918767595464' };
    const esc = (window.STUDIO_UI && window.STUDIO_UI.esc) || function (s) { return String(s || ''); };

    // 1. Sticky Header Shadow
    const header = document.getElementById('siteHeader');
    if (header) {
      window.addEventListener(
        'scroll',
        function () {
          header.classList.toggle('scrolled', window.scrollY > 12);
        },
        { passive: true }
      );
    }

    // 2. Mobile Menu & Dropdown Toggle
    const mobileBtn = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('primaryNavMenu');
    if (mobileBtn && navMenu) {
      function closeMobileMenu() {
        navMenu.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileBtn.setAttribute('aria-label', 'Open navigation menu');
        navMenu.querySelectorAll('.nav-item.has-dropdown.open').forEach(function (item) {
          item.classList.remove('open');
          const link = item.querySelector('.nav-link');
          if (link) link.setAttribute('aria-expanded', 'false');
        });
      }

      mobileBtn.addEventListener('click', function () {
        const open = !navMenu.classList.contains('open');
        if (open) navMenu.classList.add('open');
        else closeMobileMenu();
        mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        mobileBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      });

      navMenu.querySelectorAll('a').forEach(function (link) {
        if (link.classList.contains('nav-link') && link.parentElement.classList.contains('has-dropdown')) return;
        link.addEventListener('click', function () {
          if (window.innerWidth <= 1024) closeMobileMenu();
        });
      });

      document.addEventListener('click', function (event) {
        if (
          window.innerWidth <= 1024 &&
          navMenu.classList.contains('open') &&
          !navMenu.contains(event.target) &&
          !mobileBtn.contains(event.target)
        ) {
          closeMobileMenu();
        }
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && navMenu.classList.contains('open')) {
          closeMobileMenu();
          mobileBtn.focus();
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth > 1024 && navMenu.classList.contains('open')) closeMobileMenu();
      });
    }

    document.querySelectorAll('.nav-item.has-dropdown').forEach(function (item) {
      const link = item.querySelector(':scope > .nav-link');
      const dropdown = item.querySelector(':scope > .nav-dropdown');
      if (!link || !dropdown) return;
      let closeTimer = null;

      function setDesktopOpen(shouldOpen) {
        clearTimeout(closeTimer);
        item.classList.toggle('is-open', shouldOpen);
        if (window.innerWidth > 1024) {
          link.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
        }
      }

      function scheduleDesktopClose() {
        clearTimeout(closeTimer);
        closeTimer = setTimeout(function () {
          setDesktopOpen(false);
        }, 160);
      }

      item.addEventListener('mouseenter', function () {
        if (window.innerWidth > 1024) setDesktopOpen(true);
      });

      item.addEventListener('mouseleave', function () {
        if (window.innerWidth > 1024) scheduleDesktopClose();
      });

      dropdown.addEventListener('mouseenter', function () {
        if (window.innerWidth > 1024) setDesktopOpen(true);
      });

      dropdown.addEventListener('mouseleave', function () {
        if (window.innerWidth > 1024) scheduleDesktopClose();
      });

      item.addEventListener('focusin', function () {
        if (window.innerWidth > 1024) setDesktopOpen(true);
      });

      item.addEventListener('focusout', function (event) {
        if (window.innerWidth > 1024 && !item.contains(event.relatedTarget)) {
          setDesktopOpen(false);
        }
      });

      link.addEventListener('click', function (event) {
        if (window.innerWidth <= 1024) {
          event.preventDefault();
          const open = item.classList.toggle('open');
          link.setAttribute('aria-expanded', open ? 'true' : 'false');
        }
      });

      document.addEventListener('click', function (event) {
        if (window.innerWidth > 1024 && item.classList.contains('is-open') && !item.contains(event.target)) {
          setDesktopOpen(false);
        }
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && item.classList.contains('is-open')) {
          setDesktopOpen(false);
          link.focus();
        }
      });
    });

    // 3. FAQ Accordion (delegated so dynamically rendered FAQs work cleanly)
    document.addEventListener('click', function (e) {
      const btn = e.target.closest('.faq-question');
      if (!btn) return;
      const item = btn.closest('.faq-item');
      const answer = item ? item.querySelector('.faq-answer') : null;
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item.open').forEach(function (other) {
        other.classList.remove('open');
        const oa = other.querySelector('.faq-answer');
        if (oa) oa.style.maxHeight = null;
        const ob = other.querySelector('.faq-question');
        if (ob) ob.setAttribute('aria-expanded', 'false');
        const oi = other.querySelector('.faq-icon');
        if (oi) oi.textContent = '+';
      });

      if (!isOpen && answer) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        const icon = btn.querySelector('.faq-icon');
        if (icon) icon.textContent = '−';
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });

    // 4. Popup Enquiry Modal (appears after 5 seconds, once per session)
    const popupModal = document.getElementById('popupEnquiryModal');
    const popupClose = document.getElementById('popupEnquiryClose');
    const POPUP_KEY = 'atelier_delhi_popup_seen';

    function openPopup() {
      if (!popupModal) return;
      popupModal.classList.add('open');
      popupModal.setAttribute('aria-hidden', 'false');
      try {
        sessionStorage.setItem(POPUP_KEY, '1');
      } catch (err) { }
    }

    function closePopup() {
      if (!popupModal) return;
      popupModal.classList.remove('open');
      popupModal.setAttribute('aria-hidden', 'true');
    }

    if (popupModal) {
      let alreadySeen = false;
      try {
        alreadySeen = sessionStorage.getItem(POPUP_KEY) === '1';
      } catch (err) { }

      if (!alreadySeen) {
        setTimeout(openPopup, 5000);
      }

      if (popupClose) popupClose.addEventListener('click', closePopup);
      popupModal.addEventListener('click', function (e) {
        if (e.target === popupModal) closePopup();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closePopup();
      });
    }

    document.querySelectorAll('[data-open-enquiry]').forEach(function (trigger) {
      trigger.addEventListener('click', function (e) {
        if (popupModal) {
          e.preventDefault();
          openPopup();
        }
      });
    });

    // 5. Client-Side Form Validation + WhatsApp / Mailto Enquiry Dispatch
    document.addEventListener('submit', function (e) {
      const form = e.target.closest('form[data-enquiry-form="true"]');
      if (!form) return;
      e.preventDefault();

      const statusBox = form.querySelector('.form-feedback');
      const hpField = form.querySelector('input[name="website_url"]');
      if (hpField && hpField.value.trim() !== '') {
        return;
      }

      const getValue = function (name) {
        const field = form.elements.namedItem(name);
        return field ? field.value.trim() : '';
      };
      const formType = form.getAttribute('data-form-type') || '';
      const contactOnly = formType === 'contact';
      const bookingOnly = formType === 'booking';
      const callbackOnly = formType === 'callback';
      const projectOnly = formType === 'quick-project';
      const simpleForm = contactOnly || bookingOnly || callbackOnly || projectOnly;
      const fullName = getValue('full_name');
      const email = getValue('email');
      const phone = getValue('phone');
      const company = getValue('company_name');
      const budget = getValue('project_budget');
      const service = getValue('photography_service');
      const category = getValue('product_category');
      const skuCount = parseInt(getValue('number_of_products') || '0', 10);
      const prefDate = getValue('preferred_date');
      const details = getValue(contactOnly ? 'message' : 'project_details');

      const errors = [];
      if (fullName.length < 2) errors.push('Please enter your full name.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email address.');
      if (phone.replace(/\D/g, '').length < 8) errors.push('Please enter a valid phone number (at least 8 digits).');
      if (contactOnly && !details) errors.push('Please enter a message.');
      if (projectOnly && !service) errors.push('Please select a photography service.');
      if (projectOnly && !details) errors.push('Please enter your project details.');
      if (!simpleForm) {
        if (!service) errors.push('Please select a photography service.');
        if (!category) errors.push('Please select a product category.');
        if (!skuCount || skuCount < 1) errors.push('Number of products must be at least 1.');
      }

      if (errors.length > 0) {
        if (statusBox) {
          statusBox.innerHTML = '<div class="alert alert-error">' + esc(errors.join(' ')) + '</div>';
        }
        form.reportValidity();
        return;
      }

      const summaryLines = [
        'Hello ' + site.brandName + ' Team,',
        '',
        callbackOnly
          ? 'New Free Callback Request:'
          : projectOnly
            ? 'New Quick Project Enquiry:'
            : contactOnly
              ? 'New Website Contact:'
              : bookingOnly ? 'New Studio Booking Request:' : 'New Product Photoshoot Enquiry:',
        '• Full Name: ' + fullName,
        '• Email: ' + email,
        '• Phone: ' + phone
      ];
      if (contactOnly) {
        summaryLines.push('• Brand Name: ' + (company || 'N/A'));
        summaryLines.push('• Message: ' + details);
      } else if (bookingOnly) {
        summaryLines.push('• Brand Name: ' + (company || 'N/A'));
        summaryLines.push('• Message / Project Details: ' + (details || 'Not specified'));
      } else if (callbackOnly) {
        summaryLines.push('• Request: Please call me back for a free strategy consultation.');
      } else if (projectOnly) {
        summaryLines.push(
          '• Company: ' + (company || 'Not specified'),
          '• Service: ' + service,
          '• Budget: ' + (budget || 'Not specified'),
          '• Project Details: ' + details
        );
      } else {
        summaryLines.push(
          '• Company: ' + (company || 'N/A'),
          '• Budget: ' + (budget || 'Not specified'),
          '• Service: ' + service,
          '• Category: ' + category,
          '• Number of Products (SKUs): ' + skuCount,
          '• Preferred Date: ' + (prefDate || 'Flexible'),
          '• Project Details: ' + (details || 'N/A')
        );
      }
      const messageBody = summaryLines.join('\n');

      const waUrl = 'https://wa.me/' + encodeURIComponent(site.whatsappNumber) + '?text=' + encodeURIComponent(messageBody);
      const mailSubject = contactOnly
        ? 'Website Contact: ' + fullName
        : bookingOnly
          ? 'Studio Booking Request: ' + fullName
          : callbackOnly
            ? 'Free Callback Request: ' + fullName
            : projectOnly
              ? 'Quick Project Enquiry: ' + fullName
              : 'Photoshoot Enquiry: ' + service + ' (' + skuCount + ' SKUs) — ' + fullName;
      const mailUrl = 'mailto:' + encodeURIComponent(site.email) + '?subject=' + encodeURIComponent(mailSubject) + '&body=' + encodeURIComponent(messageBody);

      const submitter = e.submitter || form.querySelector('button[type="submit"]');
      const channel = submitter ? submitter.getAttribute('data-channel') : 'whatsapp';

      const confirmationMarkup =
        '<div class="alert alert-success">' +
        '<strong>' + (callbackOnly ? 'Callback request ready!' : projectOnly ? 'Project enquiry ready!' : simpleForm ? (bookingOnly ? 'Booking request ready!' : 'Message ready!') : 'Enquiry validated!') + '</strong> ' +
        (simpleForm
          ? 'Your ' + (callbackOnly ? 'callback request' : projectOnly ? 'project enquiry' : bookingOnly ? 'booking request' : 'message') + ' is ready to send to our Delhi studio:'
          : 'Your shoot brief is ready to send directly to our Delhi studio:') + '<br>' +
        '<div style="display:flex;flex-wrap:wrap;gap:.55rem;margin-top:.75rem;">' +
        '<a class="btn btn-primary btn-sm" href="' + waUrl + '" target="_blank" rel="noopener noreferrer">Open WhatsApp Chat &rarr;</a>' +
        '<a class="btn btn-outline btn-sm" href="' + mailUrl + '">Open Email Client &rarr;</a>' +
        '</div></div>';

      const payload = {};
      new FormData(form).forEach(function (value, key) { payload[key] = String(value); });
      payload.form_type = form.classList.contains('service-hero-short-form') ? 'service-short' : (formType || 'lead');
      payload.page_url = window.location.pathname;
      const endpoint = window.location.pathname.indexOf('/product-photography-agency/') === 0
        ? '/product-photography-agency/api/submit-enquiry.php' : 'api/submit-enquiry.php';
      const tokenEndpoint = endpoint.replace('submit-enquiry.php', 'csrf-token.php');
      // Open the chosen action synchronously, before the async save, to satisfy popup blockers.
      const waWindow = channel === 'email' ? null : window.open('about:blank', '_blank');
      if (statusBox) statusBox.innerHTML = '<div class="alert alert-success"><strong>Saving your enquiry</strong></div>';
      fetch(tokenEndpoint, { credentials: 'same-origin', cache: 'no-store' })
        .then(function (response) { if (!response.ok) throw new Error('CSRF token request failed'); return response.json(); })
        .then(function (csrf) {
          return fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf.token },
            body: JSON.stringify(payload), credentials: 'same-origin'
          });
        })
        .then(function (response) { if (!response.ok) throw new Error('Enquiry could not be saved'); return response.json(); })
        .then(function () {
          if (statusBox) statusBox.innerHTML = confirmationMarkup;
          if (channel === 'email') window.location.href = mailUrl;
          else if (waWindow) waWindow.location.href = waUrl;
        })
        .catch(function () {
          if (waWindow) waWindow.close();
          if (statusBox) statusBox.innerHTML = '<div class="alert alert-error">We could not save your enquiry. Please try again in a moment.</div>';
        });
    });
  });
})();
