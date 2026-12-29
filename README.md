# VisualNest Studio — Product Photography Agency Website (Static HTML5, CSS3 & Vanilla JS)

A commercial **Product Photography Agency in Delhi** multi-page website, with an optional PHP/MySQL backend for enquiries and administration. The frontend is retained; the backend runs locally with XAMPP.


## XAMPP installation

1. Keep the project at `C:\xampp\htdocs\product-photography-agency`.
2. Open `C:\xampp\xampp-control.exe`; start **Apache** and **MySQL**.
3. Visit `http://localhost/product-photography-agency/install.php` and select **Check connection and install**. This creates the database and any missing tables without deleting records. A lock file protects the installer afterward.
4. Create the first admin at `http://localhost/product-photography-agency/admin/setup.php`, then sign in at `http://localhost/product-photography-agency/admin/login.php`.
5. Open the dashboard at `http://localhost/product-photography-agency/admin/dashboard.php`. phpMyAdmin is at `http://localhost/phpmyadmin/`.

XAMPP connection settings were checked from `C:\xampp\mysql\bin\my.ini` and phpMyAdmin's config: host `127.0.0.1`, port `3306`, user `root`, blank password. These values are in `includes/config.php`. If you change the MySQL account, update that single file. PHP needs `pdo_mysql`, `fileinfo`, and `mbstring` enabled; rewrite rules need Apache `mod_rewrite` and `AllowOverride All`.

The public form endpoint stores contact-page forms in `contacts` and other enquiry/booking forms in `leads`, then preserves the selected WhatsApp/email action. Forms use a server-issued CSRF token plus the existing honeypot. Published admin posts appear in the existing journal listing and detail layouts through `api/blogs.php`; if the database is unavailable, the original static journal remains as a fallback. Blog image uploads are limited to JPEG, PNG and WebP up to 5 MB.

The schema contains `admin_users`, `blogs`, `contacts`, and `leads`. The installer also migrates old admin credentials from the legacy `admins` table with `INSERT IGNORE`, leaving the old table and records intact. The tables are independent, so no foreign keys are required.
## Features

- **Three Light-Only Themes (Zero Dark Mode)**
  - **White & Blue** (Default)
  - **White & Emerald Green**
  - **White & Royal Purple**
  - Instant theme switcher in the header persisted in `localStorage`.
- **Interactive Frontend Effects**
  - Native hand pointer for clickable elements and text cursor for editable fields
  - Magnetic buttons, image hover zoom, scroll reveal animations, and animated counters
  - Interactive **Before & After** retouching comparison slider
  - Filterable portfolio gallery with full-screen lightbox modal
  - Responsive HTML5 video showreel & studio reels with poster images
  - 5-second delayed session-once popup enquiry modal with close button
  - Floating WhatsApp quick-chat button (`8767595464`)
- **Dedicated Photography Service Pages**
  - Individual pages for product, e-commerce, fashion, jewellery, food, lifestyle, 360-degree, retouching, and white-background photography.
  - Each page has a responsive two-column hero with service information and a five-field enquiry form, followed by service-specific benefits, a four-step production process, detailed guidance, deliverables, expandable FAQs, and enquiry CTAs.
- **Studio Journal**
  - A filterable editorial listing and standalone guides for marketplace image planning, reflective product lighting, and clear product imagery.
  - Each guide has a responsive two-column hero with article information and a five-field enquiry form, followed by a clickable table of contents below the lead image, long-form sections, supporting images, FAQs, related articles, and enquiry CTAs.
- **Grouped Service Navigation**
  - The Services dropdown groups catalog, creative-shoot and post-production work, with a relevant inline icon and direct link for each service.
- **VisualNest Studio Branding**
  - Site-wide VisualNest Studio naming and a custom SVG brand mark in the shared header and footer.
- **Core HTML5 Pages**
  - `index.html`, `about.html`, `studio.html`, `portfolio.html`, `services.html`, `service-details.html` (legacy links redirect to dedicated pages), `blog.html`, `blog-details.html` (legacy article links redirect), `marketplace-image-checklist.html`, `lighting-reflective-products.html`, `product-images-and-returns.html`, `contact.html`, `booking.html`
- **Editable Data & Enquiry Dispatch (`assets/js/data.js`)**
  - Edit `window.STUDIO_DATA` in `assets/js/data.js` to customize phone, email, social media URLs (`Instagram`, `Facebook`, `LinkedIn`, `YouTube`, `WhatsApp`), services, portfolio projects, blogs, FAQs, and verified testimonials.
  - All enquiry and booking forms perform Vanilla JavaScript validation and dispatch structured shoot briefs directly via **WhatsApp (`wa.me/918767595464`)** and **Email (`mailto:lightyagami678@gmail.com`)**.

## Local development

VS Code Live Server serves static files and does not execute PHP. Use XAMPP Apache and MySQL for local development:

1. Keep the project at `C:\xampp\htdocs\product-photography-agency`.
2. Start Apache and MySQL in the XAMPP Control Panel.
3. Open `http://localhost/product-photography-agency/`.
4. Clean service and blog URLs use Apache `mod_rewrite`; ensure `mod_rewrite` and `AllowOverride All` are enabled.
