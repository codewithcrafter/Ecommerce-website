/**
 * Static Website Data Store (HTML5 + CSS3 + Vanilla JS Edition)
 * Edit phone, email, social media URLs, services, portfolio, blogs, FAQs, and testimonials here.
 */
window.STUDIO_DATA = {
  site: {
    brandName: 'VisualNest Studio',
    tagline: 'Product Photography Agency in Delhi',
    phone: '8767595464',
    email: 'lightyagami678@gmail.com',
    whatsappNumber: '918767595464',
    location: 'New Delhi, India',
    hours: 'Mon - Sat: 10:00 AM - 7:00 PM IST',
    defaultTheme: 'dark-creative',
    // Editable Social Media Links (replace base URLs with your official studio profiles anytime)
    socialLinks: [
      { platform: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/' },
      { platform: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/' },
      { platform: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/' },
      { platform: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/' },
      { platform: 'whatsapp', label: 'WhatsApp', url: 'https://wa.me/918767595464' }
    ]
  },

  services: [
    {
      title: 'Product Photography',
      slug: 'product-photography',
      badge: 'Studio Photography',
      menuGroup: 'Product & Catalog',
      icon: 'camera',
      shortDescription: 'Considered studio images that bring out a product’s materials, finish, packaging and distinctive details.',
      heroSummary: 'Built for D2C brands, skincare lines, fragrances, hardware, and packaged consumer goods needing crisp commercial visuals. Every frame is shaped with custom surfaces, calibrated strobes, and live tethered review in our New Delhi studio.',
      heroHighlights: [
        { label: 'Ideal For', value: 'D2C Launches, Packaging & Ads' },
        { label: 'Capture Setup', value: 'Tethered Studio Strobe & Surfaces' },
        { label: 'Deliverables', value: 'WebP, sRGB JPEG & Print Crops' },
        { label: 'Turnaround', value: '3–5 Business Days' }
      ],
      fullDescription: 'A strong product image makes quality easy to see. We plan each studio shoot around the character of the item, shaping light and composition to reveal its form, finish and important details. Tethered review keeps the team aligned on set, while careful editing prepares a cohesive image set for product pages, catalogs and campaign use.',
      deliverables: [
        'Tethered high-resolution studio capture',
        'Custom acrylic, stone & matte set styling',
        'Color-calibrated ICC profile matching',
        'Multi-aspect exports for web, print & ads'
      ],
      process: [
        { title: 'Define the image brief', description: 'Confirm product details, target channels, hero angles, close-ups, backgrounds, and final crop requirements.' },
        { title: 'Prepare product and set', description: 'Clean and position each item, then shape surfaces and lighting around its material and packaging.' },
        { title: 'Capture and review', description: 'Photograph the approved views with tethered checks for focus, reflections, labels, and composition.' },
        { title: 'Retouch and deliver', description: 'Polish selected frames, preserve true-to-product color, and export files in the agreed formats.' }
      ],
      turnaround: '3-5 Business Days',
      image: 'assets/images/srv-product.webp',
      benefits: [
        'Help shoppers judge finish, texture, and construction clearly.',
        'Create a consistent visual language across storefronts and campaigns.',
        'Plan useful hero, supporting, and close-detail views as one shoot.',
        'Keep packaging information and important product details readable.'
      ],
      contentSections: [
        {
          id: 'planning',
          title: 'Plan each frame around the product',
          paragraphs: [
            'A useful product image answers a shopper’s questions before they ask: what is it made from, how large is it, and how does it work? We begin by reviewing your product, audience, channel requirements, reference images, and the details that need to be visible.',
            'The shot list then defines the hero angle, supporting views, close-ups, and any packaging or in-use frames. This keeps the session focused and gives every image a clear job across your product page, catalog, and campaign.'
          ],
          points: ['Share product dimensions, variants, and reference imagery before the shoot.', 'Flag reflective, transparent, or finely textured surfaces so lighting can be planned.', 'Agree on crops, backgrounds, and channel specifications in the shot list.']
        },
        {
          id: 'production',
          title: 'A controlled studio capture',
          paragraphs: [
            'Products are cleaned and prepared before being positioned against a selected surface or background. Light is shaped to describe the form and material without obscuring important labels, edges, or finishes.',
            'Tethered capture allows composition and focus to be checked at working size while the set is still in place. If a detail needs a different angle or a label needs more legibility, the shot plan can be reviewed before production moves on.'
          ],
          points: ['Consistent camera position and lighting for related products.', 'Careful attention to label orientation, reflections, and contact shadows.', 'A focused capture plan for hero, detail, and supporting views.']
        },
        {
          id: 'delivery',
          title: 'Files prepared for real storefront use',
          paragraphs: [
            'Selected frames are retouched for dust, small surface distractions, and balanced color while preserving the product’s real appearance. The final crop and background are checked against the agreed brief.',
            'Delivery is organized by product and view, with web-ready files and larger exports where requested. Your brief can specify marketplace dimensions, naming conventions, and any alternate crops needed by your team.'
          ],
          points: ['Web and print exports can be scoped to your channels.', 'Consistent naming makes multi-angle and variant sets easier to manage.', 'Standard turnaround: 3–5 business days after the shoot, subject to project scope.']
        }
      ],
      faqs: [
        { question: 'What should I send before a product photography session?', answer: 'Share the products, dimensions, SKU or variant list, target channels, reference images, and any packaging or label details that must be legible. We use these to plan angles, surfaces, and lighting.' },
        { question: 'Can you photograph products with reflective or transparent finishes?', answer: 'Yes. Mention glass, polished metal, glossy packaging, or transparent components in your brief so the set and light modifiers can be planned for those materials.' },
        { question: 'Can I request specific image sizes and crops?', answer: 'Yes. Include platform requirements and the intended placements in the shot list. We can plan the framing and export sizes around the agreed specifications.' },
        { question: 'How can our brand team review shots while the shoot is happening?', answer: 'We run tethered capture workstations so you can review lighting, label clarity, and framing either on-site in our New Delhi studio or via shared remote proofs during production.' },
        { question: 'Do I receive commercial usage rights and multi-aspect crops?', answer: 'Yes. Every approved image comes with full commercial brand usage rights across websites, marketplaces, performance ads, and print collateral, exported in your agreed aspect ratios.' }
      ]
    },
    {
      title: 'E-Commerce Photography',
      slug: 'ecommerce-photography',
      badge: 'High Volume',
      menuGroup: 'Product & Catalog',
      icon: 'bag',
      shortDescription: 'Repeatable catalog photography for growing SKU ranges, online stores and marketplace listings.',
      heroSummary: 'Designed for high-volume sellers on Amazon, Flipkart, Nykaa, Myntra, and Shopify who need strict frame-to-frame uniformity. We lock camera geometry, exposure ratios, and ICC color profiles so 10 or 500 SKUs look cohesive.',
      heroHighlights: [
        { label: 'Ideal For', value: 'Amazon, Flipkart, Nykaa & Shopify' },
        { label: 'Capture Setup', value: 'Repeatable Reference Grid' },
        { label: 'Deliverables', value: 'SKU-Named Angles & Close-Ups' },
        { label: 'Turnaround', value: '2–4 Business Days' }
      ],
      fullDescription: 'A growing catalog needs a dependable visual standard. We organize products into practical shoot groups, agree on framing and required views, then capture each item against a consistent background and lighting reference. Final images are checked and named by SKU, with dimensions and file formats prepared to the channel specifications you provide.',
      deliverables: [
        'Front, back, 45-degree & macro detail angles',
        'Amazon, Flipkart & Shopify ready dimensions',
        'Consistent camera height & lighting ratios across SKUs',
        'WebP & sRGB JPEG batch delivery'
      ],
      process: [
        { title: 'Map the SKU batch', description: 'Review variants, required views, supplied channel rules, and naming conventions before production.' },
        { title: 'Approve a reference setup', description: 'Photograph a representative sample and confirm scale, framing, background, and shadow treatment.' },
        { title: 'Capture and quality-check', description: 'Work through the SKU list in organized groups, checking focus, alignment, labels, and consistency.' },
        { title: 'Export listing-ready files', description: 'Retouch the batch, apply agreed dimensions and formats, and organize each file by SKU and view.' }
      ],
      turnaround: '2-4 Business Days',
      image: 'assets/images/srv-ecommerce.webp',
      benefits: [
        'Present a consistent catalog across product families and variants.',
        'Make product details easier to scan in search and listing grids.',
        'Organize image sets around SKU, angle, and channel requirements.',
        'Scale a repeatable visual standard as the catalog grows.'
      ],
      contentSections: [
        {
          id: 'planning',
          title: 'Build a repeatable catalog shot list',
          paragraphs: [
            'Catalog photography works best when each SKU follows the same visual rules. Before capture, we confirm the product groups, required views, background, output dimensions, and any marketplace image standards supplied by your team.',
            'A representative sample can be used to agree on framing and lighting before the wider batch is photographed. This creates a reference for camera height, product scale, shadow treatment, and spacing across the set.'
          ],
          points: ['Group products by size, finish, and styling needs.', 'Specify front, back, side, detail, and packaging views for each group.', 'Provide current marketplace or retailer specifications with the brief.']
        },
        {
          id: 'production',
          title: 'Consistent capture across SKUs',
          paragraphs: [
            'Products are photographed against the agreed background with repeatable camera placement and light. Each frame is checked for alignment, focus, dust, and visible product information so the catalog remains orderly from first SKU to last.',
            'Variant sets can be sequenced together to help keep color, scale, and crop consistent. Any exceptions—such as a larger item or a reflective finish—are noted in the shot plan rather than forced into a setup that does not suit it.'
          ],
          points: ['Repeatable framing and lighting references for each product group.', 'Quality checks for focus, orientation, labels, and crop consistency.', 'Separate treatment for SKUs that need a different scale or setup.']
        },
        {
          id: 'delivery',
          title: 'Organized files for product listings',
          paragraphs: [
            'Final images are edited and exported to the dimensions and formats agreed before the shoot. Folder and filename conventions can follow your SKU list to make handoff to an e-commerce team more straightforward.',
            'The typical turnaround is 2–4 business days for a defined batch. Larger catalogs, complex styling, or additional retouching may need a project-specific schedule, which is confirmed after the shot list is reviewed.'
          ],
          points: ['Exports planned for Amazon, Flipkart, Shopify, or your supplied channel brief.', 'Files grouped by SKU and view for faster listing and review.', 'Batch size and special handling confirmed before scheduling.']
        }
      ],
      faqs: [
        { question: 'How do you keep a large catalog visually consistent?', answer: 'We establish a reference setup for each product group, then keep camera position, lighting, framing, and background consistent while checking the captured set against that reference.' },
        { question: 'Do you need a complete SKU list before the shoot?', answer: 'A product and variant list is strongly recommended. It helps us estimate setup changes, plan image counts, organize capture order, and name final files clearly.' },
        { question: 'Can you follow marketplace image requirements?', answer: 'Yes. Send the latest requirements for your marketplace or retailer with the brief. We will plan the background, framing, and export dimensions around those specifications.' },
        { question: 'How many views per SKU are typically recommended for e-commerce?', answer: 'Most listings convert best with 4 to 6 images per SKU: a clean hero front view, a 45-degree angle, back or ingredient label view, a texture or detail close-up, and an informational scale or box view.' },
        { question: 'How are final files organized when delivered for bulk catalogs?', answer: 'Every file is systematically named using your SKU codes and angle suffixes (such as SKU01-front, SKU01-side, SKU01-detail) and grouped into web-optimized WebP and high-resolution sRGB JPEG folders.' }
      ]
    },
    {
      title: 'Fashion Photography',
      slug: 'fashion-photography',
      badge: 'Editorial',
      menuGroup: 'Creative Shoots',
      icon: 'hanger',
      shortDescription: 'Lookbook, model, ghost mannequin and flat-lay imagery for apparel, footwear and accessories.',
      heroSummary: 'Crafted for apparel labels, footwear collections, handbags, and seasonal D2C drops requiring both editorial appeal and fit clarity. Choose seamless cyclorama lookbooks, invisible ghost mannequin sets, or crisp garment flat-lays.',
      heroHighlights: [
        { label: 'Ideal For', value: 'Apparel Lookbooks & Footwear' },
        { label: 'Capture Setup', value: 'Seamless Cyclorama & Garment Bay' },
        { label: 'Deliverables', value: 'On-Model, Ghost & Swatch Crops' },
        { label: 'Turnaround', value: '4–6 Business Days' }
      ],
      fullDescription: 'Give shoppers a clear sense of fit, silhouette and fabric before they choose a piece. We plan model-led lookbooks, ghost mannequin views, flat-lays or a mix of formats around the collection and its intended channels. Garments are prepared and styled for camera, with considered lighting and natural color treatment that keeps material detail easy to assess.',
      deliverables: [
        'On-model lookbook & studio cyclorama sets',
        'Ghost mannequin & flat-lay apparel options',
        'Garment steaming & styling prep',
        'True-to-swatch color calibration'
      ],
      process: [
        { title: 'Plan looks and presentation', description: 'Confirm garments, colorways, model or mannequin format, shot order, poses, and campaign crops.' },
        { title: 'Prepare each garment', description: 'Steam and style samples, check fit and construction, and coordinate the approved look sequence.' },
        { title: 'Capture the collection', description: 'Photograph hero, catalog, and detail views while keeping garment color and framing consistent.' },
        { title: 'Finish and organize', description: 'Review alignment and fabric detail, apply natural retouching, then export by style and placement.' }
      ],
      turnaround: '4-6 Business Days',
      image: 'assets/images/srv-fashion.webp',
      benefits: [
        'Show garment fit, silhouette, fabric, and construction more clearly.',
        'Match image style to lookbooks, product pages, and campaign placements.',
        'Keep collection color and styling consistent across a set.',
        'Choose model, ghost mannequin, and flat-lay views to suit each item.'
      ],
      contentSections: [
        {
          id: 'planning',
          title: 'Choose the right format for the collection',
          paragraphs: [
            'A fashion brief may call for model-led lookbook images, clean e-commerce views, ghost mannequin photographs, flat-lays, or a mixture. We review the garments, collection story, intended placements, and preferred references before agreeing on the shot list.',
            'Fit, drape, color, and construction details guide the lighting and pose direction. Confirming the order of looks and any required styling helps keep the session moving and protects time for the frames that matter most.'
          ],
          points: ['List each style, colorway, size sample, and required view.', 'Choose on-model, mannequin, ghost mannequin, or flat-lay presentation.', 'Share pose, background, and crop references before production.']
        },
        {
          id: 'production',
          title: 'Capture fabric, fit, and form clearly',
          paragraphs: [
            'Garments are prepared for camera with steaming and styling checks as appropriate. The set is arranged to reveal silhouette and fabric texture without pulling attention away from the product details.',
            'For model sessions, shot order and pose direction are coordinated around the approved brief. For ghost mannequin and flat-lay work, careful shaping and alignment help show the garment’s construction and intended fit.'
          ],
          points: ['Check collars, seams, hems, fastenings, and fabric fall.', 'Keep lighting and white balance consistent across a collection.', 'Capture close details where texture or construction is a key selling point.']
        },
        {
          id: 'delivery',
          title: 'Collection-ready edits and crops',
          paragraphs: [
            'Images are reviewed for garment alignment, natural color, clean edges, and consistency from look to look. Retouching can address small distractions while keeping fabric texture and product appearance believable.',
            'The handoff can include web crops for product listings and wider editorial frames for lookbooks or campaign placements. Standard turnaround is 4–6 business days, with the schedule confirmed against collection size and styling requirements.'
          ],
          points: ['Agree on the image count and aspect ratios for each channel.', 'Keep color treatment consistent across product variants.', 'Plan additional time for model casting, complex styling, or large look counts.']
        }
      ],
      faqs: [
        { question: 'What fashion photography formats can I request?', answer: 'The shot plan can include studio model lookbooks, clean catalog views, ghost mannequin images, flat-lays, or accessory details. Tell us which formats your product pages and campaigns need.' },
        { question: 'Should garments arrive ready for photography?', answer: 'Please send clean samples with style and colorway labels. Steaming and on-set styling can be planned, but the brief should mention delicate fabrics, special handling, or fit samples that need attention.' },
        { question: 'Can one collection use both model and product-only images?', answer: 'Yes. A combined shot list can cover model-led storytelling and product-focused views. We will confirm the order, number of looks, and required crops before the shoot.' },
        { question: 'How do you ensure fabric colors match physical swatches?', answer: 'We calibrate cameras with custom color profiles on set and check textile tones against physical samples during retouching, helping prevent color mismatches that trigger apparel returns.' },
        { question: 'When should a brand choose ghost mannequin over flat-lay?', answer: 'Ghost mannequin suits structured jackets, shirts, kurtas, and dresses where 3D fit and drape matter without hiring talent, while flat-lay works cleanly for accessories, knitwear, and curated outfit bundles.' }
      ]
    },
    {
      title: 'Jewellery Photography',
      slug: 'jewellery-photography',
      badge: 'Macro Luxury',
      menuGroup: 'Creative Shoots',
      icon: 'gem',
      shortDescription: 'Detailed macro and full-piece images for fine jewellery, gemstones, watches and polished metal.',
      heroSummary: 'Engineered for fine gold, diamond rings, bridal couture pieces, luxury watches, and polished silver where optical precision sells value. We combine macro rails, focus stacking, and sculpted light tents for crisp edge-to-edge clarity.',
      heroHighlights: [
        { label: 'Ideal For', value: 'Rings, Watches & Fine Jewellery' },
        { label: 'Capture Setup', value: 'Macro Optics & Focus Stacking' },
        { label: 'Deliverables', value: 'White-BG, Styled & Macro Crops' },
        { label: 'Turnaround', value: '4–6 Business Days' }
      ],
      fullDescription: 'Jewellery is small, intricate and naturally reflective, so every highlight matters. We build a controlled macro setup for each piece, shaping reflections to define the metal and reveal stone detail without losing the design’s character. Where the subject and setup allow it, focus stacking can extend depth of field; retouching remains attentive to believable color and finish.',
      deliverables: [
        'Focus-stacked macro capture for edge-to-edge sharpness',
        'Clean metallic reflection & gem sparkle control',
        'Dust, scratch & reflection cleanup',
        'Model hand/neck styling & white-background pairs'
      ],
      process: [
        { title: 'Inventory and inspect pieces', description: 'Identify each item, materials, handling needs, and the full-piece and macro views required.' },
        { title: 'Build a controlled macro set', description: 'Position diffusion, reflectors, and flags to shape metal highlights and reveal stone detail.' },
        { title: 'Capture and verify focus', description: 'Review reflections and sharpness tethered; use focus stacking when the piece and setup allow it.' },
        { title: 'Retouch with material fidelity', description: 'Remove small distractions, preserve believable metal and stone color, and deliver organized views.' }
      ],
      turnaround: '4-6 Business Days',
      image: 'assets/images/srv-jewellery.webp',
      benefits: [
        'Reveal gemstone facets, fine settings, engraving, and small details.',
        'Shape polished metal highlights without losing surface definition.',
        'Give related pieces a consistent scale and color treatment.',
        'Build image sets for both clear listings and luxury storytelling.'
      ],
      contentSections: [
        {
          id: 'planning',
          title: 'Prepare fine details for macro capture',
          paragraphs: [
            'Before a jewellery session, we review the item type, metal and stone finishes, scale, and the views needed for a shopper to understand its design. Rings, chains, watches, and ornate pieces can each need a different camera distance and support.',
            'The shot list distinguishes full-product views from stone, clasp, engraving, and construction details. Reference images help align the intended color and sparkle with a polished but believable final look.'
          ],
          points: ['List each piece and the required front, side, back, and detail views.', 'Identify gemstones, polished metal, delicate chains, and hard-to-see features.', 'Provide handling or presentation requirements for valuable pieces.']
        },
        {
          id: 'production',
          title: 'Control reflections and edge-to-edge focus',
          paragraphs: [
            'Small changes in angle can transform the appearance of a gem or polished surface. Diffusion, reflectors, and flags are positioned to shape clean metal gradients and reveal stone facets without unwanted camera or room reflections.',
            'Focus stacking can be used where a close view requires more depth of field than a single exposure can provide. The capture approach is selected for each piece so fine edges and setting details remain clear.'
          ],
          points: ['Use macro framing suited to the scale of each piece.', 'Balance controlled highlights with visible metal and stone detail.', 'Review focus and reflections at high magnification during capture.']
        },
        {
          id: 'delivery',
          title: 'Careful retouching for luxury listings',
          paragraphs: [
            'Retouching addresses dust, minor marks, and distracting reflections while preserving the natural characteristics of the material. Stone color and metal tone are kept faithful to the approved reference rather than exaggerated.',
            'Final sets can combine clean catalog views with close details for product pages and campaign use. The standard 4–6 business day turnaround depends on the number of pieces, views, and focus-stacked frames.'
          ],
          points: ['Separate full-piece images from macro detail crops.', 'Keep metal tone and stone appearance consistent across related items.', 'Confirm whether a clean white background or a styled presentation is required.']
        }
      ],
      faqs: [
        { question: 'How should jewellery be prepared for photography?', answer: 'Please identify each piece and include any reference images or handling instructions. Clean pieces and a clear item list help us plan camera distance, support, and the required detail views.' },
        { question: 'Can you show small stones and engravings clearly?', answer: 'Macro views can be planned for stones, settings, clasps, and engravings. The achievable framing depends on the item’s size and the detail that needs to be visible.' },
        { question: 'Will retouching change the color of a gemstone?', answer: 'The aim is to remove small distractions and balance the image while keeping the stone and metal appearance credible. Share an approved color reference if accurate matching is important.' },
        { question: 'Why is focus stacking used for rings and luxury watches?', answer: 'At macro magnification, a single exposure has a razor-thin focal plane. Focus stacking blends multiple focal slices so prong settings, dial markers, engravings, and stone facets are all sharp from front to back.' },
        { question: 'Can we book both pure white catalog shots and model/stone styling in one session?', answer: 'Yes. We frequently capture high-resolution white-background catalog angles first, followed by styled travertine, silk, or hand-model campaign frames in the same studio day.' }
      ]
    },
    {
      title: 'Food Photography',
      slug: 'food-photography',
      badge: 'Culinary Studio',
      menuGroup: 'Creative Shoots',
      icon: 'utensils',
      shortDescription: 'Styled food and beverage photography for menus, delivery listings, product pages and campaigns.',
      heroSummary: 'Created for restaurants, artisanal FMCG snacks, specialty coffee brands, bakeries, and beverage launches. Our Delhi studio stages surfaces, ceramics, and strobe freezing before plating so every dish reads fresh and appetizing.',
      heroHighlights: [
        { label: 'Ideal For', value: 'Menus, Swiggy/Zomato & FMCG' },
        { label: 'Capture Setup', value: 'Overhead Rig, 45° & Strobe Motion' },
        { label: 'Deliverables', value: 'App Tiles, Print Menus & Ads' },
        { label: 'Turnaround', value: '3–5 Business Days' }
      ],
      fullDescription: 'Food photography begins with a clear idea of what makes each dish appealing: its ingredients, texture, color and presentation. We plan surfaces, props, camera angles and lighting around the menu or product, preparing the scene before fresh food is placed. The resulting images can be tailored for menus, delivery platforms, packaging and digital campaigns.',
      deliverables: [
        'Styled hero dishes & 45-degree / overhead compositions',
        'Curated props, ceramics & surface backdrops',
        'Fresh texture & steam/condensation lighting',
        'Menu, delivery-app & billboard formats'
      ],
      process: [
        { title: 'Select menu priorities', description: 'Confirm dishes, placements, angles, ingredient details, and any food or brand styling requirements.' },
        { title: 'Prepare the scene', description: 'Set surfaces, props, lighting, and camera position before fresh dishes or drinks are plated.' },
        { title: 'Capture while it is fresh', description: 'Photograph the planned hero and supporting views, reviewing color, focus, and presentation on set.' },
        { title: 'Deliver channel-ready images', description: 'Edit selected frames and export crops organized for menus, delivery listings, and campaign use.' }
      ],
      turnaround: '3-5 Business Days',
      image: 'assets/images/food-shoot.webp',
      benefits: [
        'Make ingredients, texture, serving style, and product color inviting.',
        'Plan formats for menus, delivery listings, product pages, and ads.',
        'Create a coherent visual style across dishes and seasonal menus.',
        'Use considered props and surfaces without distracting from the food.'
      ],
      contentSections: [
        {
          id: 'planning',
          title: 'Design the scene for the menu or campaign',
          paragraphs: [
            'Food imagery needs to make ingredients, texture, and serving size easy to read. We start with the menu or product list, the intended audience, the placement, and any brand references so the styling supports the food rather than competing with it.',
            'The shot plan identifies hero dishes, overhead or angled views, packaging, and any ingredient or preparation details. Surface, plate, linens, and props are selected to fit the brief and the food’s color palette.'
          ],
          points: ['Share recipes, product packaging, menu names, and placement sizes.', 'Choose hero angles and supporting detail views for each dish.', 'Flag dietary, brand, or prop requirements before the shoot.']
        },
        {
          id: 'production',
          title: 'Work efficiently with fresh food and drink',
          paragraphs: [
            'Food changes quickly under lights, so the set and camera are prepared before each final plate or pour is brought into position. Styling emphasizes natural texture, appetizing color, and the details that distinguish the item.',
            'Beverage, steam, and condensation frames are planned around the actual product and desired look. A tethered review helps confirm composition and focus while the dish is fresh and the set remains ready.'
          ],
          points: ['Prepare props, surfaces, and lighting before final plating.', 'Capture both full composition and useful ingredient or texture details.', 'Coordinate delivery or preparation timing for perishable products.']
        },
        {
          id: 'delivery',
          title: 'Images sized for menus and digital discovery',
          paragraphs: [
            'Selected frames are edited for consistent color, clean presentation, and the crops agreed for your channels. Menu images can be framed differently from campaign banners, so the required layouts are confirmed before capture.',
            'Final files can be organized by dish, product, or menu category. The typical turnaround is 3–5 business days after the session, with exact timing agreed for larger menus or complex styling.'
          ],
          points: ['Specify delivery-app, menu, social, and campaign image sizes.', 'Group exports by dish or product name for simple handoff.', 'Plan seasonal or changing menu items as a separate shot list when needed.']
        }
      ],
      faqs: [
        { question: 'Can you photograph a full menu in one session?', answer: 'A full menu can be planned as a batch. Share the item count, ingredient or styling notes, and the image formats you need so we can confirm the shot order and session scope.' },
        { question: 'Who supplies the food and ingredients?', answer: 'The client typically coordinates the food or product samples and any preparation requirements. We can discuss props and surfaces during planning; confirm any special sourcing needs before booking.' },
        { question: 'Can you create both overhead and table-level food images?', answer: 'Yes. Include the preferred angles in the shot list. Overhead, 45-degree, and eye-level views each suit different dishes and placements, so we will plan them around the subject.' },
        { question: 'Do you have ceramic tableware, linens, and textured stone surfaces in studio?', answer: 'Yes. We maintain a curated library of matte stoneware plates, linen napkins, wood boards, marble slabs, and glassware, and can coordinate custom prop sourcing if your campaign needs a specific aesthetic.' },
        { question: 'How are delivery-app crops handled differently from website banners?', answer: 'Zomato/Swiggy thumbnails need tight square or 4:3 framing where the dish reads clearly at small mobile sizes, whereas website hero banners require negative copy space on wide crops—we frame both intentionally on set.' }
      ]
    },
    {
      title: 'Lifestyle Photography',
      slug: 'lifestyle-photography',
      badge: 'Storytelling',
      menuGroup: 'Creative Shoots',
      icon: 'home',
      shortDescription: 'Thoughtful in-use scenes that show how a product fits into a real-world setting or routine.',
      heroSummary: 'Tailored for home decor, personal care, consumer tech, wellness, and brand storytelling campaigns across D2C storefronts. We design architectural sets, natural daylight-style lighting, and in-use framing that builds buyer trust.',
      heroHighlights: [
        { label: 'Ideal For', value: 'Home Decor, Skincare & Paid Ads' },
        { label: 'Capture Setup', value: 'Custom Interior Vignettes & Props' },
        { label: 'Deliverables', value: '16:9 Web, 4:5 Feeds & Copy Space' },
        { label: 'Turnaround', value: '5–7 Business Days' }
      ],
      fullDescription: 'Lifestyle images add context to a product without taking away its starring role. We develop a scene around the intended customer, use case and brand mood, then choose surfaces, props and lighting that support the story. Framing can include useful copy space and alternate crops for product pages, social content and campaign placements.',
      deliverables: [
        'Custom-styled room & tabletop environments',
        'Human-touch & in-use storytelling frames',
        'Multiple crops for 16:9 web & 4:5 social feeds',
        'Art direction & prop sourcing included'
      ],
      process: [
        { title: 'Set the creative direction', description: 'Agree on the audience, use case, scene, visual references, props, and required channel formats.' },
        { title: 'Build and style the environment', description: 'Arrange surfaces, background, props, and lighting to support the product without obscuring it.' },
        { title: 'Capture the story', description: 'Photograph wide, in-use, and detail compositions with planned copy space and alternate crops.' },
        { title: 'Refine the campaign set', description: 'Review continuity and product clarity, then deliver edited assets in the agreed aspect ratios.' }
      ],
      turnaround: '5-7 Business Days',
      image: 'assets/images/srv-lifestyle.webp',
      benefits: [
        'Show how a product fits into a relatable setting or routine.',
        'Give campaign and product-page images a clear, consistent story.',
        'Plan negative space and alternate crops for different channels.',
        'Balance contextual styling with enough clarity to inspect the product.'
      ],
      contentSections: [
        {
          id: 'planning',
          title: 'Start with the product’s real-world use',
          paragraphs: [
            'Lifestyle photography places a product in a considered setting so shoppers can picture its scale, use, and relationship to everyday life. We begin with the audience, intended channel, brand tone, and the feature the image should communicate.',
            'The art direction covers the scene, surface, prop palette, product placement, and any human interaction. We also plan negative space and alternate crops if the images need to work as banners, social posts, and product-page content.'
          ],
          points: ['Describe the intended setting and the customer or use case.', 'Share brand colors, reference images, and campaign placements.', 'Identify required wide, vertical, and square compositions in advance.']
        },
        {
          id: 'production',
          title: 'Build a coherent set around the hero product',
          paragraphs: [
            'Props and surfaces are selected to support the product’s story without overpowering it. Lighting is shaped to feel appropriate to the scene while maintaining enough clarity for the product’s material, label, and silhouette.',
            'The product is checked in each composition and the frame reviewed for useful copy space, visual balance, and continuity. Human-touch or in-use frames can be included when they help explain scale or demonstrate a product feature.'
          ],
          points: ['Keep props secondary to the product and its key feature.', 'Review the complete frame for focal point, balance, and copy space.', 'Capture complementary wide and close views where the brief calls for them.']
        },
        {
          id: 'delivery',
          title: 'A flexible image set for campaign use',
          paragraphs: [
            'Final images are edited for natural color and a consistent atmosphere across the set. We confirm crops against the intended placements so important product details are not lost in a banner or vertical format.',
            'The 5–7 business day standard turnaround allows time for more set planning and styling than a simple catalog setup. Product count, prop sourcing, and scene complexity are reviewed when confirming the schedule.'
          ],
          points: ['Plan aspect ratios for web, social, and paid-media placements.', 'Request alternate crops when the same scene will serve multiple channels.', 'Confirm prop and set requirements before the shoot date.']
        }
      ],
      faqs: [
        { question: 'Do lifestyle shoots include props and set styling?', answer: 'The brief can include art direction, set styling, and a planned prop palette. We confirm the scene and any sourcing requirements before the shoot so the scope is clear.' },
        { question: 'Can lifestyle photos still work on product detail pages?', answer: 'Yes. The shot list can pair contextual scenes with clear product-focused views. This gives a product page both use-case storytelling and images that show the item itself.' },
        { question: 'Can one set be photographed in multiple aspect ratios?', answer: 'We can plan framing with alternate crops in mind. Share your banner, social, and listing dimensions before the session so key details and copy space remain usable.' },
        { question: 'How much creative input do we get before set construction begins?', answer: 'We share a moodboard covering surface textures, prop styling, color tones, and lighting direction prior to shoot day, and review live frames tethered during capture.' },
        { question: 'Can we include hand talent or everyday usage demonstration frames?', answer: 'Yes. Hand-in-frame pouring, texture application, unboxing, or device interaction helps shoppers immediately judge real-world product size and ergonomics.' }
      ]
    },
    {
      title: '360-Degree Product Photography',
      slug: '360-degree-product-photography',
      badge: 'Interactive',
      menuGroup: 'Product & Catalog',
      icon: 'rotate',
      shortDescription: 'Carefully aligned turntable sequences that let viewers inspect a product from every side.',
      heroSummary: 'Built for footwear, electronics, backpacks, bottles, and precision hardware that shoppers want to examine from every angle. Motorized capture locks exposure and center axis for jitter-free 24/36-frame interactive spins.',
      heroHighlights: [
        { label: 'Ideal For', value: 'Sneakers, Tech, Bags & Bottles' },
        { label: 'Capture Setup', value: 'Motorized Indexed Turntable' },
        { label: 'Deliverables', value: '24/36 Ordered Frames + MP4 Loop' },
        { label: 'Turnaround', value: '4–5 Business Days' }
      ],
      fullDescription: 'A smooth 360-degree view depends on stable rotation and consistent framing. We test the product’s balance, choose a 24- or 36-frame sequence to suit the intended viewer, and keep camera position and exposure consistent throughout capture. Delivery can include an ordered image sequence and, when requested, a looping video prepared to the supplied platform requirements.',
      deliverables: [
        '24 or 36 frame precision turntable sequence',
        'Consistent exposure across full 360 rotation',
        'Interactive web sequence & looping MP4 video',
        'Ideal for footwear, electronics, bottles & bags'
      ],
      process: [
        { title: 'Confirm viewer requirements', description: 'Choose frame count, background, crop, file naming, and whether a still sequence or video is needed.' },
        { title: 'Balance and test the product', description: 'Secure the item on the turntable and check its center, stability, and visibility through a full rotation.' },
        { title: 'Capture the rotation', description: 'Keep camera, exposure, and framing fixed while recording each planned angle and checking for jumps.' },
        { title: 'Prepare sequence exports', description: 'Retouch and number the frames, create the agreed loop if requested, and organize delivery for your viewer.' }
      ],
      turnaround: '4-5 Business Days',
      image: 'assets/images/srv-360.webp',
      benefits: [
        'Let shoppers inspect product shape and features from all sides.',
        'Keep rotation, scale, and framing consistent across the sequence.',
        'Provide numbered frames for a compatible interactive viewer.',
        'Offer a looping video option when a motion asset suits the placement.'
      ],
      contentSections: [
        {
          id: 'planning',
          title: 'Select the right spin and product views',
          paragraphs: [
            'A 360-degree sequence helps a shopper inspect a product from multiple sides. We confirm the product’s size, shape, center of rotation, surface finish, and the number of frames required before choosing a turntable and capture plan.',
            'The brief should also specify whether the sequence will be used in a web viewer, as a downloadable image set, or as a looping video. Each use can have different frame, crop, background, and file requirements.'
          ],
          points: ['Confirm product dimensions, weight, balance, and rotation needs.', 'Choose a 24- or 36-frame sequence based on the desired smoothness.', 'Share the viewer or platform requirements before production.']
        },
        {
          id: 'production',
          title: 'Keep rotation, lighting, and framing consistent',
          paragraphs: [
            'The product is positioned and checked for a stable rotation before capture begins. Exposure, camera position, and framing remain fixed across the sequence so the product appears to turn smoothly rather than jump between angles.',
            'Reflective or asymmetrical items may need extra positioning and lighting tests. A sample rotation can be reviewed before the full sequence is captured to confirm that important features remain visible.'
          ],
          points: ['Check the full rotation for wobble, obstruction, and unwanted movement.', 'Keep product scale and center point stable from frame to frame.', 'Plan diffuse lighting for finishes that reflect the surrounding set.']
        },
        {
          id: 'delivery',
          title: 'Receive a sequence ready for your chosen viewer',
          paragraphs: [
            'The final handoff can include numbered still frames and a looping MP4, as agreed in the brief. File dimensions, compression, background, and naming are confirmed against your viewer or product-page workflow.',
            'The standard turnaround is 4–5 business days for a defined sequence. Very large products, complex reflective surfaces, or additional retouching can affect the schedule and are reviewed before booking.'
          ],
          points: ['Numbered frames make a sequence easier to load into a viewer.', 'Request a looping video version if your placement needs motion rather than interaction.', 'Test one sample sequence in your target viewer before rolling out at scale.']
        }
      ],
      faqs: [
        { question: 'How many frames are included in a 360-degree product spin?', answer: 'The standard options are 24 or 36 frames per rotation. The right choice depends on the product, viewer behavior, and how smooth the turn should appear.' },
        { question: 'What products are suitable for turntable photography?', answer: 'Many products that can be positioned securely can be captured, including footwear, bottles, bags, and electronics. Share dimensions, weight, and balance details so the setup can be checked.' },
        { question: 'Will the images work with my website’s 360 viewer?', answer: 'Please share the viewer documentation or required file format, naming, and dimensions before the shoot. We can plan the output to match those specifications.' },
        { question: 'How do you prevent wobbling or flickering during a 360 rotation?', answer: 'We optically center each item on a precision-indexed turntable under constant-output continuous or consistent strobe lighting, testing a full rotation tethered before capturing the sequence.' },
        { question: 'Can we receive both an interactive still sequence and a looping video reel?', answer: 'Yes. Many brands deploy the 24 or 36 numbered still frames in their PDP 360 viewer and use an exported MP4 loop for ad creatives and email campaigns.' }
      ]
    },
    {
      title: 'Photo Editing & Retouching',
      slug: 'photo-editing-retouching',
      badge: 'Post-Production',
      menuGroup: 'Post-Production',
      icon: 'sparkles',
      shortDescription: 'Careful cleanup, clipping paths, color balancing and consistent batch finishing for product images.',
      heroSummary: 'Fast, commercial-grade post-production for product shoots and existing brand catalogs needing crisp isolation and surface cleanup. From hand-drawn pen paths to chrome/glass reflection control and variant recoloring.',
      heroHighlights: [
        { label: 'Ideal For', value: 'Studio Raw Cleanup & Recoloring' },
        { label: 'Workflow', value: 'Hand Clipping Paths & Color Match' },
        { label: 'Deliverables', value: 'Transparent PNG, Layered TIFF & WebP' },
        { label: 'Turnaround', value: '24–48 Hours' }
      ],
      fullDescription: 'Retouching should make an image cleaner while keeping the product honest. We review source files and references first, then apply the agreed level of dust and blemish cleanup, edge refinement, clipping paths, shadow adjustments or color balancing. A sample treatment can establish a consistent finish across a larger set before final exports are prepared.',
      deliverables: [
        'Hand-drawn clipping paths & transparent PNGs',
        'Glass, chrome & packaging blemish cleanup',
        'Natural ground shadows & subtle reflections',
        'Color variant recoloring & batch resizing'
      ],
      process: [
        { title: 'Review files and requirements', description: 'Check source resolution, intended use, batch size, background, color references, and output formats.' },
        { title: 'Approve a sample treatment', description: 'Agree on edge cleanup, clipping paths, shadow style, and the degree of retouching before batch work.' },
        { title: 'Refine the image batch', description: 'Apply product-appropriate cleanup while preserving believable texture, reflections, and color.' },
        { title: 'Export and check delivery', description: 'Name files consistently, prepare the requested formats, and review the completed set against the brief.' }
      ],
      turnaround: '24-48 Hours',
      image: 'assets/images/srv-retouching.webp',
      benefits: [
        'Improve edge quality, dust cleanup, and visual consistency.',
        'Prepare transparent or clipped assets for flexible layouts.',
        'Align color treatment across product variants and image batches.',
        'Polish supplied photographs while retaining a credible product appearance.'
      ],
      contentSections: [
        {
          id: 'planning',
          title: 'Review the source files and retouching brief',
          paragraphs: [
            'Retouching begins with a review of the original files, target dimensions, background, and intended use. We check that the source resolution and focus are suitable for the requested cleanup, clipping path, or color treatment.',
            'A clear brief separates technical corrections from creative changes. Provide approved product colors, a preferred shadow style, clipping-path requirements, and a reference frame for any multi-SKU batch.'
          ],
          points: ['Supply original-resolution files and identify the final use.', 'Mark required clipping paths, transparent backgrounds, or alternate crops.', 'Include approved color references and a sample image for batch matching.']
        },
        {
          id: 'production',
          title: 'Retouch for clean edges and natural materials',
          paragraphs: [
            'Work can include dust and small blemish cleanup, clipping paths, label refinement, color balancing, and natural shadow adjustment. The method is adapted to the image: glass, chrome, mesh, and soft fabric each need different edge and reflection handling.',
            'The goal is a polished commercial file that still represents the actual product. We avoid removing defining product features or making unsupported changes to color, shape, or finish.'
          ],
          points: ['Use hand-drawn paths where product edges need careful isolation.', 'Preserve believable reflections, texture, and contact shadows.', 'Review a sample edit before applying a consistent treatment to a larger batch.']
        },
        {
          id: 'delivery',
          title: 'Batch-ready exports and revision review',
          paragraphs: [
            'Completed files are exported to the agreed format, dimensions, and color profile. Naming can follow your product identifiers, with original and retouched versions organized separately when requested.',
            'The standard turnaround is 24–48 hours for a defined retouching batch. File count, source quality, and the complexity of paths or reflections are reviewed before the delivery date is confirmed.'
          ],
          points: ['Confirm output format, dimensions, and background treatment.', 'Group files by SKU or source filename for clear handoff.', 'Share consolidated notes during review to keep revisions focused.']
        }
      ],
      faqs: [
        { question: 'Can you retouch photographs that were not shot at your studio?', answer: 'Yes, subject to a review of the source files. Send a representative original image and your output requirements so we can confirm suitability, scope, and turnaround.' },
        { question: 'Can you create clipping paths or transparent PNGs?', answer: 'Yes. Specify the required path, file format, and whether a transparent background or a separate white-background export is needed.' },
        { question: 'How do you maintain color consistency across a product batch?', answer: 'Share approved color references and identify related variants. We can use a reviewed sample as the visual reference for the rest of the batch.' },
        { question: 'What types of retouching are included for glass, metal, and packaging?', answer: 'We remove microscopic studio dust, fingerprint smudges, mold seams, and harsh glare spots while balancing specular gradients and keeping foil text or fine material grain authentic.' },
        { question: 'Can you produce natural ground shadows instead of artificial cutouts?', answer: 'Yes. We preserve real contact shadows when source images include them or craft subtle grounded reflections so products sit naturally rather than floating on plain backgrounds.' }
      ]
    },
    {
      title: 'White Background Photography',
      slug: 'white-background-photography',
      badge: 'Marketplace Must',
      menuGroup: 'Product & Catalog',
      icon: 'image',
      shortDescription: 'Clean product images on white, with considered edge detail and consistent framing for listings.',
      heroSummary: 'Compliance-focused pure white photography for Amazon, Flipkart, Nykaa, B2B catalogs, and Shopify collection grids. Edge lighting preserves crisp separation even on pale cartons, clear glass bottles, and fine fabrics.',
      heroHighlights: [
        { label: 'Ideal For', value: 'Amazon Main Images & Marketplaces' },
        { label: 'Capture Setup', value: 'Separated Rim-Lit White Sweep' },
        { label: 'Deliverables', value: '2000×2000px Pure White + Shadow' },
        { label: 'Turnaround', value: '2–3 Business Days' }
      ],
      fullDescription: 'A clean white background keeps attention on the item, but pale, transparent and reflective products still need careful separation. We plan lighting and product position to preserve visible edges and natural shape, then check the background, crop and shadow against the specifications you share. The final set is organized for straightforward use across your listings.',
      deliverables: [
        'Pure white background isolation',
        'Soft natural contact shadow or clean reflection',
        'Zero halo edges around hair, glass & mesh',
        'Compliant 2000x2000px & custom marketplace crops'
      ],
      process: [
        { title: 'Confirm channel specifications', description: 'Review background, crop, dimensions, shadow, and file requirements for the intended marketplace.' },
        { title: 'Prepare the white-background set', description: 'Choose lighting and positioning that separate the product, including pale and reflective materials.' },
        { title: 'Capture and inspect edges', description: 'Check product scale, focus, surface detail, and the outline against the bright background.' },
        { title: 'Finish and export the batch', description: 'Clean small distractions, verify the agreed white field and shadow, then deliver by SKU and view.' }
      ],
      turnaround: '2-3 Business Days',
      image: 'assets/images/srv-whitebg.webp',
      benefits: [
        'Give product listings a clean, uncluttered presentation.',
        'Make product edges legible against a bright background.',
        'Keep crop, scale, and shadow treatment consistent across SKUs.',
        'Plan exports around the marketplace specifications you provide.'
      ],
      contentSections: [
        {
          id: 'planning',
          title: 'Confirm white-background requirements first',
          paragraphs: [
            '“White background” can mean a bright seamless sweep, a precisely isolated white canvas, or a marketplace-compliant image with a natural contact shadow. We confirm the platform, dimensions, crop, and shadow preference before setting the camera.',
            'Product materials matter: clear glass, white packaging, fine mesh, and reflective metal can disappear against a bright background if they are not shaped with suitable light. These details are identified during planning so the final edges remain readable.'
          ],
          points: ['Share marketplace rules and required pixel dimensions.', 'Identify white, transparent, or reflective components in the product.', 'Confirm whether the final file should retain a soft contact shadow.']
        },
        {
          id: 'production',
          title: 'Create a clean white field with readable edges',
          paragraphs: [
            'Products are lit and positioned to separate their outline from the background while preserving visible shape and surface. The camera, crop, and product scale are kept consistent across related listings.',
            'Where a pure white result is required, background levels and product edges are checked carefully. Retouching is used to tidy small distractions without leaving halos or removing natural contact with the surface.'
          ],
          points: ['Keep product edges distinct from the white sweep.', 'Check transparent surfaces and pale products for lost detail.', 'Match scale, alignment, and shadow treatment across a SKU family.']
        },
        {
          id: 'delivery',
          title: 'Marketplace-ready white-background files',
          paragraphs: [
            'Final exports follow the dimensions, color space, and background specification agreed in the brief. A product batch can be organized by SKU and view so images are easy to upload and verify.',
            'The typical turnaround is 2–3 business days for a defined batch. Products with difficult edges or reflective surfaces may require additional review, which is included in the schedule discussion.'
          ],
          points: ['Specify marketplace, image dimensions, and file format.', 'Request consistent crops for product variants and related listings.', 'Review a sample image for background and shadow before a large batch.']
        }
      ],
      faqs: [
        { question: 'Will the background be pure white or include a shadow?', answer: 'Both treatments can be planned. Tell us whether the channel requires a pure white field and whether a natural contact shadow is acceptable or preferred.' },
        { question: 'Can you photograph white products on a white background?', answer: 'Yes. Lighting and edge control are planned to keep pale surfaces and outlines visible against the background. Share a reference if a particular shadow or contrast level is required.' },
        { question: 'Do you follow Amazon or other marketplace image rules?', answer: 'Yes. Send the current rules for your marketplace with the shot list. We will confirm dimensions, crop, background, and any product-view requirements before capture.' },
        { question: 'What fill percentage and margin do you maintain around each product?', answer: 'For marketplace compliance, we typically frame products to occupy roughly 85% of the square canvas with balanced margins so thumbnails stay prominent without edge clipping.' },
        { question: 'How do you avoid hazy halos on clear bottles, meshes, and translucent lids?', answer: 'We light foreground edge contrast optically on set and use hand-drawn isolation paths paired with authentic surface tones rather than automated background erasers that leave bright outlines.' }
      ]
    }
  ],

  portfolioCategories: [
    { slug: 'watches', name: 'Watches' },
    { slug: 'furniture', name: 'Furniture' },
    { slug: 'home-decor', name: 'Home Decor' },
    { slug: 'perfumes', name: 'Perfumes' },
    { slug: 'packaging', name: 'Packaging' },
    { slug: 'beauty', name: 'Beauty' },
    { slug: 'fashion', name: 'Fashion' },
    { slug: 'electronics', name: 'Electronics' },
    { slug: 'jewellery', name: 'Jewellery' },
    { slug: 'food', name: 'Food & Beverage' },
    { slug: 'ecommerce', name: 'E-Commerce' },
    { slug: 'lifestyle', name: 'Lifestyle' },
    { slug: 'luxury', name: 'Luxury' }
  ],

  portfolioItems: [
    {
      title: 'Chronograph Steel Dial Study',
      categorySlug: 'watches',
      categoryName: 'Watches',
      client: 'Horology Collection',
      description: 'Controlled studio rim lighting accentuating brushed steel lugs, dial markers, and sapphire glass clarity.',
      image: 'assets/images/watch-chronograph.webp',
      type: 'image'
    },
    {
      title: 'Sculptural Living Room Sofa Set',
      categorySlug: 'furniture',
      categoryName: 'Furniture',
      client: 'Contemporary Furniture Studio',
      description: 'Clean interior framing showcasing upholstery texture, silhouette proportions, and natural room light.',
      image: 'assets/images/furniture-sofa.webp',
      type: 'image'
    },
    {
      title: 'Minimalist Ceramic Vase Arrangement',
      categorySlug: 'home-decor',
      categoryName: 'Home Decor',
      client: 'Artisan Decor Label',
      description: 'Tactile ceramic vessel and botanical stem styling balanced with crisp natural studio shadows.',
      image: 'assets/images/decor-vase.webp',
      type: 'image'
    },
    {
      title: 'Botanical Candle & Perfume Story',
      categorySlug: 'perfumes',
      categoryName: 'Perfumes',
      client: 'Fragrance House',
      description: 'Warm botanical composition pairing reflective perfume flacons with gentle ambient studio highlights.',
      image: 'assets/images/perfume-botanical-candles.webp',
      type: 'image'
    },
    {
      title: 'Kraft & Branded Box Packaging',
      categorySlug: 'packaging',
      categoryName: 'Packaging',
      client: 'D2C Packaging Line',
      description: 'Sharp structural angles and crisp label typography for retail cartons and unboxing campaigns.',
      image: 'assets/images/packaging-boxes.webp',
      type: 'image'
    },
    {
      title: 'Botanical Serum Glass Collection',
      categorySlug: 'beauty',
      categoryName: 'Beauty',
      client: 'D2C Skincare Brand',
      description: 'Sunlit stone set highlighting amber dropper glass refraction and clean skincare label design.',
      image: 'assets/images/cosmetics-shoot.webp',
      type: 'image'
    },
    {
      title: 'Minimalist Tailored Lookbook',
      categorySlug: 'fashion',
      categoryName: 'Fashion',
      client: 'Contemporary Apparel Label',
      description: 'Clean cyclorama fashion shoot highlighting fabric drape, tailoring structure, and accessory details.',
      image: 'assets/images/fashion-shoot.webp',
      type: 'image'
    },
    {
      title: 'Creator Camera & Lens Flat-Lay',
      categorySlug: 'electronics',
      categoryName: 'Electronics',
      client: 'Consumer Tech Brand',
      description: 'Precision hardware arrangement showing matte lens barrels, camera controls, and clean separation.',
      image: 'assets/images/camera-kit.webp',
      type: 'image'
    },
    {
      title: 'Heritage Wristwatch Editorial',
      categorySlug: 'watches',
      categoryName: 'Watches',
      client: 'Timepiece Atelier',
      description: 'Low-key luxury timepiece frame emphasizing strap stitching, crown detail, and metallic sheen.',
      image: 'assets/images/watch-editorial.webp',
      type: 'image'
    },
    {
      title: 'Classic Strap Watch Showcase',
      categorySlug: 'watches',
      categoryName: 'Watches',
      client: 'Retail Watch Catalog',
      description: 'Clean catalog-ready wristwatch composition with balanced specular reflections across the bezel.',
      image: 'assets/images/watch-fashion.webp',
      type: 'image'
    },
    {
      title: 'Nordic Lounge Chair Study',
      categorySlug: 'furniture',
      categoryName: 'Furniture',
      client: 'Modern Living Brand',
      description: 'Architectural furniture shot highlighting sculpted timber joinery and neutral fabric weave.',
      image: 'assets/images/furniture-minimal.webp',
      type: 'image'
    },
    {
      title: 'Solid Wood Dining Table Set',
      categorySlug: 'furniture',
      categoryName: 'Furniture',
      client: 'Bespoke Woodcraft',
      description: 'Natural grain detail and warm tabletop styling crafted for furniture catalogs and showrooms.',
      image: 'assets/images/furniture-table.webp',
      type: 'image'
    },
    {
      title: 'Sculpted Brass & Glass Lamps',
      categorySlug: 'home-decor',
      categoryName: 'Home Decor',
      client: 'Lighting & Decor Studio',
      description: 'Warm luminaire glow captured without blowing out filament detail or reflective metal finishes.',
      image: 'assets/images/decor-lamp.webp',
      type: 'image'
    },
    {
      title: 'Botanical Stem & Glass Decor',
      categorySlug: 'home-decor',
      categoryName: 'Home Decor',
      client: 'Interior Styling Label',
      description: 'Clean vertical home decor composition built for editorial banners and marketplace lookbooks.',
      image: 'assets/images/decor-ceramic.webp',
      type: 'image'
    },
    {
      title: 'Minimalist Glass Eau de Parfum',
      categorySlug: 'perfumes',
      categoryName: 'Perfumes',
      client: 'Signature Fragrance Line',
      description: 'Faceted fragrance bottle lit to preserve crisp glass edges, cap shine, and clean transparency.',
      image: 'assets/images/perfume-glass-bottle.webp',
      type: 'image'
    },
    {
      title: 'Luxury Ribbed Gift Box Set',
      categorySlug: 'packaging',
      categoryName: 'Packaging',
      client: 'Boutique Gifting Brand',
      description: 'Crisp corner definition, ribbon texture, and rich box finish styled for seasonal gifting launches.',
      image: 'assets/images/packaging-gift.webp',
      type: 'image'
    },
    {
      title: 'Matte Cosmetic Jar & Lid Packaging',
      categorySlug: 'packaging',
      categoryName: 'Packaging',
      client: 'Clean Beauty Packaging',
      description: 'Studio-isolated skincare jar showcasing matte lid finish, container proportions, and clean shadows.',
      image: 'assets/images/packaging-jar.webp',
      type: 'image'
    },
    {
      title: 'Beauty Founder & Skincare Portrait',
      categorySlug: 'beauty',
      categoryName: 'Beauty',
      client: 'Skincare Studio Campaign',
      description: 'Editorial portrait pairing warm skin tones with clean botanical skincare packaging.',
      image: 'assets/images/skincare-founder.webp',
      type: 'image'
    },
    {
      title: 'Artisan Makeup Brush & Palette Set',
      categorySlug: 'beauty',
      categoryName: 'Beauty',
      client: 'Cosmetics Collective',
      description: 'Crisp macro beauty tools shot emphasizing soft bristle texture and sleek handle geometry.',
      image: 'assets/images/beauty-brushes.webp',
      type: 'image'
    },
    {
      title: 'Structured Leather Handbag Shoot',
      categorySlug: 'fashion',
      categoryName: 'Fashion',
      client: 'Leather Goods Studio',
      description: 'Directional studio lighting revealing grain texture, brass hardware, and clean silhouette lines.',
      image: 'assets/images/fashion-handbag.webp',
      type: 'image'
    },
    {
      title: 'Tailored Menswear & Leather Footwear',
      categorySlug: 'fashion',
      categoryName: 'Fashion',
      client: 'Menswear Atelier',
      description: 'Detailed apparel and polished shoe framing crafted for e-commerce and seasonal lookbooks.',
      image: 'assets/images/fashion-footwear.webp',
      type: 'image'
    },
    {
      title: 'Connected Desk & Tech Workspace',
      categorySlug: 'electronics',
      categoryName: 'Electronics',
      client: 'Productivity Hardware',
      description: 'Clean overhead arrangement of laptop, camera gear, and desk peripherals for brand launches.',
      image: 'assets/images/camera-workspace.webp',
      type: 'image'
    },
    {
      title: 'Wireless Studio Audio Headphones',
      categorySlug: 'electronics',
      categoryName: 'Electronics',
      client: 'Personal Audio Brand',
      description: 'Crisp rim-lit hardware profile emphasizing acoustic cups, headband curve, and matte finish.',
      image: 'assets/images/electronics-audio.webp',
      type: 'image'
    },
    {
      title: 'Fine Jewellery & Beauty Editorial',
      categorySlug: 'jewellery',
      categoryName: 'Jewellery',
      client: 'Luxury Accessories House',
      description: 'Refined light-led jewellery editorial balancing skin highlights with crisp precious-metal detail.',
      image: 'assets/images/beauty-jewelry.webp',
      type: 'image'
    },
    {
      title: 'Handcrafted Bracelet Macro Frame',
      categorySlug: 'jewellery',
      categoryName: 'Jewellery',
      client: 'Bespoke Jewellery Studio',
      description: 'Sharp macro focus capturing clasp engraving, link geometry, and natural metallic luster.',
      image: 'assets/images/jewellery-bracelet.webp',
      type: 'image'
    },
    {
      title: 'Contemporary Curry Plating Study',
      categorySlug: 'food',
      categoryName: 'Food & Beverage',
      client: 'Hospitality & Bistro Brand',
      description: 'Warm restaurant lighting and carefully composed ceramic plating for menus and delivery apps.',
      image: 'assets/images/plated-curry.webp',
      type: 'image'
    },
    {
      title: 'Artisan Sushi Platter Campaign',
      categorySlug: 'food',
      categoryName: 'Food & Beverage',
      client: 'Culinary Studio Sample',
      description: 'Crisp overhead culinary composition highlighting fresh ingredient colors and clean presentation.',
      image: 'assets/images/sushi-platter.webp',
      type: 'image'
    },
    {
      title: 'Crisp Signature Fried Chicken Hero',
      categorySlug: 'food',
      categoryName: 'Food & Beverage',
      client: 'QSR Menu Production',
      description: 'Rich directional food lighting capturing golden crunch texture and appetizing color balance.',
      image: 'assets/images/fried-chicken.webp',
      type: 'image'
    },
    {
      title: 'Cool-Toned Supplement Bottle Shot',
      categorySlug: 'ecommerce',
      categoryName: 'E-Commerce',
      client: 'Nutrition D2C Brand',
      description: 'High-contrast marketplace catalog frame built for instant label legibility on mobile screens.',
      image: 'assets/images/supplement-ice.webp',
      type: 'image'
    },
    {
      title: 'Founder-Led Wellness Catalog Story',
      categorySlug: 'ecommerce',
      categoryName: 'E-Commerce',
      client: 'Wellness Storefront',
      description: 'Approachable lifestyle-catalog portrait demonstrating real product scale and packaging clarity.',
      image: 'assets/images/wellness-product-demo.webp',
      type: 'image'
    },
    {
      title: 'Morning Ceramic Ritual Tabletop',
      categorySlug: 'lifestyle',
      categoryName: 'Lifestyle',
      client: 'Home & Living Collective',
      description: 'Warm lifestyle composition pairing handcrafted ceramics with soft morning window shadows.',
      image: 'assets/images/lifestyle-shoot.webp',
      type: 'image'
    },
    {
      title: 'Sunlit Living Space & Sofa Vignette',
      categorySlug: 'lifestyle',
      categoryName: 'Lifestyle',
      client: 'Interior Lifestyle Brand',
      description: 'Relaxed interior setting showing home products in natural daylight with generous copy space.',
      image: 'assets/images/lifestyle-interior.webp',
      type: 'image'
    },
    {
      title: 'Sculptural Fragrance & Glass Luxury',
      categorySlug: 'luxury',
      categoryName: 'Luxury',
      client: 'Luxury Fragrance House',
      description: 'Crisp optical refraction study on light stone pedestal for hero e-commerce and print banners.',
      image: 'assets/images/luxury-product.webp',
      type: 'image'
    },
    {
      title: 'Botanical Luxury Skincare Editorial',
      categorySlug: 'luxury',
      categoryName: 'Luxury',
      client: 'Prestige Beauty Atelier',
      description: 'Sculpted highlight gradients and refined prop composition tailored for luxury campaign hero slots.',
      image: 'assets/images/luxury-gold-table.webp',
      type: 'image'
    }
  ],

  videos: [
    {
      title: 'Commercial Product Showreel 2026',
      category: 'Studio Production',
      description: 'Behind-the-scenes lighting rigs, macro motion sweeps, and product styling inside our Delhi studio.',
      video: 'assets/videos/showreel.mp4',
      poster: 'assets/images/video-showreel-poster.webp'
    },
    {
      title: 'Studio Lighting & Camera Rig Motion',
      category: 'Optics & Turntable',
      description: 'Tethered studio workflow, strobe positioning, and color-calibrated product framing in motion.',
      video: 'assets/videos/studio-bts.mp4',
      poster: 'assets/images/video-bts-poster.webp'
    },
    {
      title: 'Cosmetics & Brand Motion Showcase',
      category: 'Commercial Reels',
      description: 'Smooth slider and turntable cinematography crafted for D2C product launch pages and reels.',
      video: 'assets/videos/product-motion.mp4',
      poster: 'assets/images/video-motion-poster.webp'
    }
  ],

  blogCategories: [
    { slug: 'marketplace-guides', name: 'Marketplace Guides' },
    { slug: 'studio-lighting', name: 'Studio Lighting' },
    { slug: 'conversion-strategy', name: 'Conversion Strategy' }
  ],

  blogs: [
    {
      slug: 'marketplace-product-image-checklist-delhi-brands',
      page: 'blog/marketplace-image-checklist',
      categorySlug: 'marketplace-guides',
      categoryName: 'Marketplace Guides',
      title: 'Marketplace Product Image Checklist for Amazon, Flipkart & Shopify Brands',
      excerpt: 'Build a clear, consistent product gallery for marketplaces and D2C stores, from the primary image to close-ups, scale cues and final export checks.',
      image: 'assets/images/ecommerce-white.webp',
      author: 'VisualNest Editorial Desk',
      published: 'November 18, 2026',
      publishedISO: '2026-11-18',
      readTime: '7 min read',
      sections: [
        {
          id: 'plan-the-gallery',
          title: 'Plan the gallery around buyer questions',
          paragraphs: [
            'A product gallery should answer the questions a shopper would ask while holding the item: What does it look like from every useful angle? How large is it? What is the finish like? What arrives in the package? Start with those questions, then assign each image a clear job.',
            'Check the current image specifications for each sales channel before production. Aspect ratio, background, file size and content rules can change, and marketplace requirements are not always identical to the needs of your own storefront.'
          ],
          points: [
            'Write a short shot list for each product family before the shoot.',
            'Separate listing images from campaign assets so each has the right crop and purpose.',
            'Keep a record of approved angles, color references and packaging versions.'
          ],
          image: 'assets/images/product-studio-backdrop.webp',
          imageAlt: 'A controlled product photography studio prepared for a consistent catalog shoot.'
        },
        {
          id: 'make-the-primary-image-clear',
          title: 'Make the primary image instantly legible',
          paragraphs: [
            'The lead image has one job: identify the product clearly at thumbnail size. Use a considered angle, clean edges, even lighting and enough breathing room for the item to remain distinct on a small screen. Avoid styling that hides a defining feature or makes the product hard to recognize.',
            'For channels that require a plain background or restrict overlays, follow the current channel rules precisely. A clean capture and careful edge treatment are more reliable than trying to repair a complicated background later.'
          ],
          points: [
            'Check that the silhouette reads at reduced size, not only when zoomed in.',
            'Keep the product straight and proportionate; avoid accidental perspective distortion.',
            'Review transparent, reflective and fine-edged areas for halos or color spill.'
          ],
          image: 'assets/images/electronics-shoot.webp',
          imageAlt: 'A clean isolated product photograph legible at thumbnail size.'
        },
        {
          id: 'build-useful-supporting-views',
          title: 'Build supporting views that add information',
          paragraphs: [
            'Supporting frames should reveal details the lead image cannot. A close-up can show texture or construction; a side or back view can clarify controls, ingredients or labels; and a scale image can help communicate dimensions. Use lifestyle imagery when it explains context rather than distracting from the item.',
            'Choose a sequence that feels intentional. Similar products should use comparable angles and crops, while each frame should still contribute a distinct piece of information.'
          ],
          points: [
            'Include macro details for materials, seams, finish or small components.',
            'Show scale with clear, honest references and avoid misleading proportions.',
            'Photograph the actual packaging and included accessories where useful.'
          ],
          image: 'assets/images/hemp-wellness.webp',
          imageAlt: 'Packaged wellness product bottle photographed to show label and bottle detail.'
        },
        {
          id: 'review-color-and-exports',
          title: 'Review color, consistency and final exports',
          paragraphs: [
            'Color accuracy starts with controlled capture and a dependable reference, then continues through editing and export. Compare the finished image with the physical product under consistent viewing conditions. Preserve material texture and natural shadows instead of pushing clarity or saturation until the item looks unlike itself.',
            'Before publishing, open the exported files at full size and as thumbnails. Confirm that filenames, dimensions, color appearance and channel-specific requirements are correct, and that the same product is represented consistently across the full set.'
          ],
          points: [
            'Use a consistent white balance and exposure approach across a product family.',
            'Retouch dust and temporary marks without changing the product’s real features.',
            'Keep a final delivery checklist for crops, file formats and naming.'
          ]
        }
      ],
      faqs: [
        {
          question: 'How many images should a product listing include?',
          answer: 'There is no single image count that suits every channel or product. Check the current marketplace limit, then plan enough distinct frames to explain the product, its scale, key details and what is included without repeating the same view.'
        },
        {
          question: 'Does every marketplace require a pure white primary image?',
          answer: 'Requirements vary by marketplace, category and placement, and they can change. Check the current seller guidance for the exact channel and product category before the shoot rather than relying on a universal rule.'
        },
        {
          question: 'Can one image set be used on both a marketplace and my own store?',
          answer: 'Often the same source photography can support both, but crops, backgrounds, overlays and aspect ratios may need channel-specific versions. Keep clean master files so exports can be adapted without reshooting.'
        }
      ]
    },
    {
      slug: 'lighting-glass-skincare-jewellery-studio-guide',
      page: 'blog/lighting-reflective-products',
      categorySlug: 'studio-lighting',
      categoryName: 'Studio Lighting',
      title: 'Lighting Glass Skincare & Jewellery Without Harsh Studio Reflections',
      excerpt: 'A practical guide to shaping reflections on glass and metal with diffusion, negative fill, careful camera alignment and deliberate macro focus.',
      image: 'assets/images/jewellery-shoot.webp',
      author: 'Lead Lighting Director',
      published: 'November 26, 2026',
      publishedISO: '2026-11-26',
      readTime: '8 min read',
      sections: [
        {
          id: 'understand-reflections',
          title: 'Treat reflections as part of the subject',
          paragraphs: [
            'Glossy packaging, clear glass and polished metal reflect the studio around them. A bright patch on a bottle is not always a lighting defect: it is often a reflection of a light source, wall, camera or flag. The first step is to identify what the surface is reflecting and decide which shapes should remain visible.',
            'Move slowly around the set while watching the product through the camera. Small changes to the light, flag or camera position can make a reflection broader, softer or more controlled without needing more power.'
          ],
          points: [
            'Inspect the product from the final camera angle before adjusting exposure.',
            'Use large diffusion surfaces to create smooth, intentional highlight shapes.',
            'Keep the camera and crew out of reflective areas with careful positioning.'
          ],
          image: 'assets/images/amber-perfume.webp',
          imageAlt: 'Amber glass fragrance bottle positioned for controlled studio reflection control.'
        },
        {
          id: 'shape-glass-highlights',
          title: 'Shape clean highlights on glass and skincare',
          paragraphs: [
            'On a curved bottle, a long diffused reflection can describe the form more gracefully than a small hard hotspot. Place a diffusion panel between the light and the product, then feather the source so the highlight transitions smoothly along the glass. Adjust the panel edge and angle while checking the label, liquid and cap separately.',
            'Clear glass also needs separation from its background. A narrow edge highlight or a carefully placed darker card can define the bottle outline, while controlled fill keeps the liquid and label readable.'
          ],
          points: [
            'Use white cards to lift shadow detail and black cards to create definition.',
            'Check that labels remain legible and that highlights do not cover key information.',
            'For transparent products, inspect the base and edges for unwanted color casts.'
          ],
          image: 'assets/images/perfume-sunlight.webp',
          imageAlt: 'Glass skincare and fragrance packaging lit with clean, readable label highlights.'
        },
        {
          id: 'light-metal-and-gems',
          title: 'Bring shape and detail to metal and gemstones',
          paragraphs: [
            'Metal reflects its surroundings, so a clean jewellery image begins with a tidy reflection environment. Long strips of diffusion can create elegant gradients on polished bands; smaller white and black cards can add definition to edges and prongs. Keep the brightest reflection away from the stone’s important facets.',
            'At macro distances, depth of field becomes very shallow. Choose an aperture and camera position that preserve the important face of the piece, and make a focus stack only when the subject and production setup are stable enough for the frames to align cleanly.'
          ],
          points: [
            'Clean the piece and inspect it under magnification before each take.',
            'Use a stable support and tethered review to catch dust and soft detail early.',
            'Retain believable sparkle and metal color; avoid retouching away product character.'
          ],
          image: 'assets/images/gold-pendant.webp',
          imageAlt: 'Polished gold pendant photographed with balanced metallic reflection and gem sparkle.'
        },
        {
          id: 'review-before-retouching',
          title: 'Solve the set first, then retouch selectively',
          paragraphs: [
            'A tethered preview helps the photographer and stylist make decisions while the set is still assembled. Review the silhouette, label, focus, dust and reflection pattern at a useful magnification. Correcting a flag or cleaning the surface on set is usually more consistent than reconstructing the product later.',
            'Retouching can remove temporary dust and small distractions, but it should not replace sound lighting. Keep a clean original and compare the finished image with the product so transparency, texture and color remain believable.'
          ]
        }
      ],
      faqs: [
        {
          question: 'How do you prevent a camera from appearing in a reflective product?',
          answer: 'The camera can be hidden by adjusting its position relative to the product, using a carefully placed dark card or creating a controlled opening in the diffusion. The right setup depends on the shape and finish of the object.'
        },
        {
          question: 'Do glass products always need a dark background?',
          answer: 'No. A white, colored or dark background can all work. The choice depends on the product, brand direction and intended use; edge lighting and reflected cards help separate glass in each setup.'
        },
        {
          question: 'When is focus stacking useful for jewellery?',
          answer: 'It can help when a close macro view needs more depth of field than one exposure can provide. The piece and camera must remain stable, and the final composite should preserve natural detail and shape.'
        }
      ]
    },
    {
      slug: 'why-studio-grade-visuals-lower-return-rates',
      page: 'blog/product-images-and-returns',
      categorySlug: 'conversion-strategy',
      categoryName: 'Conversion Strategy',
      title: 'How Studio-Grade Product Images Can Help Lower Returns for D2C Brands in Delhi NCR',
      excerpt: 'Use accurate color, useful close-ups and consistent product galleries to set clearer expectations before shoppers place an order.',
      image: 'assets/images/skincare-stone.webp',
      author: 'Creative Production Team',
      published: 'December 3, 2026',
      publishedISO: '2026-12-03',
      readTime: '5 min read',
      sections: [
        {
          id: 'show-the-real-product',
          title: 'Show the product customers will actually receive',
          paragraphs: [
            'Online shoppers cannot pick up a product, turn it over or compare its finish in person. Images therefore carry much of the burden of setting expectations. A useful gallery shows the real shape, material, color and packaging instead of relying on a single dramatic angle.',
            'Studio control makes it easier to create repeatable light and framing across a range. That consistency helps customers compare options and helps a brand present a coherent catalog, but it should never make the product look different from the item that ships.'
          ],
          points: [
            'Photograph the production version, including current labels and packaging.',
            'Show important surfaces and details without hiding them in shadow or glare.',
            'Use retouching to clean temporary distractions, not alter product attributes.'
          ],
          image: 'assets/images/skincare-flatlay.webp',
          imageAlt: 'Accurate product packaging and flat-lay composition showing real proportions and finish.'
        },
        {
          id: 'set-accurate-expectations',
          title: 'Use detail images to answer practical questions',
          paragraphs: [
            'Close-ups can communicate weave, finish, controls, closures or ingredients that are hard to judge from a full product view. A scale reference or a carefully chosen in-use image can clarify size and context, provided it does not distort the item or imply accessories that are not included.',
            'Build the gallery around common customer questions and support requests. If shoppers often ask about dimensions, texture or what comes in the box, make those answers easy to find in the images and supporting product information.'
          ],
          points: [
            'Pair a full view with details that reveal construction and finish.',
            'Show scale honestly and label any dimensions clearly.',
            'Make included accessories and packaging unambiguous.'
          ],
          image: 'assets/images/watch-macro.webp',
          imageAlt: 'Macro detail product photograph making material texture and craftsmanship easy to assess.'
        },
        {
          id: 'keep-catalogs-consistent',
          title: 'Keep color and presentation consistent across the catalog',
          paragraphs: [
            'A catalog feels more dependable when exposure, background tone and camera angle are handled consistently. For color-sensitive products, use a repeatable lighting setup and a physical reference during production, then check the final files on a calibrated display where possible.',
            'Avoid applying one heavy preset to every product. Different materials reflect light differently, so maintain a consistent overall presentation while making product-specific adjustments that protect accurate color and texture.'
          ],
          points: [
            'Keep lighting and white balance consistent within related product families.',
            'Review color-critical products against a physical reference.',
            'Retain natural texture and material differences during post-production.'
          ]
        },
        {
          id: 'use-feedback-to-improve',
          title: 'Use customer feedback to improve the next image set',
          paragraphs: [
            'Returns have many causes, and photography alone cannot prevent them. Still, return notes, product questions and customer reviews can reveal where an image set leaves room for misunderstanding. Look for repeated comments about size, color, finish or included parts, then update the relevant frame or product information.',
            'For products with useful motion or multiple sides, a spin or short demonstration can add context. Test the format with a small selection and evaluate whether it helps customers understand the item before expanding it across the catalog.'
          ],
          image: 'assets/images/product-styling-bts.webp',
          imageAlt: 'Behind-the-scenes studio styling set adjusting composition based on catalog feedback.'
        }
      ],
      faqs: [
        {
          question: 'Can better product photos guarantee fewer returns?',
          answer: 'No. Returns can result from fit, quality, shipping, preference and many other factors. Clear and accurate images can reduce avoidable mismatches in expectations, but they are one part of a broader customer experience.'
        },
        {
          question: 'Which product details are most important to photograph?',
          answer: 'Prioritize details customers need to judge before buying: scale, material, finish, fit, controls, labels, included parts and packaging. The right set depends on the product and the questions your customers ask.'
        },
        {
          question: 'How can a brand tell whether its image gallery needs improvement?',
          answer: 'Review customer questions, return reasons, feedback and product-page behavior together. Repeated confusion about the same attribute is a useful signal to add or revise a specific image and its supporting information.'
        }
      ]
    }
  ],

  /**
   * Add verified client testimonials here as objects:
   * { clientName: '...', clientRole: '...', company: '...', quote: '...', rating: 5 }
   * Left empty by default so no unverified client testimonials are fabricated.
   */
  testimonials: [],

  faqs: [
    {
      question: 'How do we send products to your Delhi studio?',
      answer: 'You can courier your SKUs directly to our New Delhi studio or schedule a local drop-off. Once received, our team logs, cleans, steams, and preps every item before your shoot slot begins, and safely packs them for return pickup.'
    },
    {
      question: 'What is your typical turnaround time for product shoots?',
      answer: 'Standard e-commerce and white-background batches are delivered within 2 to 4 business days after shooting. Creative campaign sets, macro jewellery focus-stacks, and 360-degree spins typically take 4 to 6 business days.'
    },
    {
      question: 'Are your photos compliant with Amazon, Flipkart, and Nykaa guidelines?',
      answer: 'Yes. We capture and export dedicated pure white background files, proper frame-fill ratios, and sRGB JPEG/WebP dimensions aligned with major Indian and global marketplace rules.'
    },
    {
      question: 'Can we attend the photoshoot or review frames live?',
      answer: 'Absolutely. Clients in Delhi NCR are welcome on set at our cyclorama studio, and outstation brands can join live tethered review sessions remotely to approve framing and styling in real time.'
    },
    {
      question: 'How is product photography pricing calculated?',
      answer: 'Pricing depends on the number of SKUs, angles per product, styling complexity (white background vs. custom prop lifestyle sets), and specialized macro or 360-degree requirements. Share your SKU count via our booking form for a transparent itemised estimate.'
    },
    {
      question: 'Do you provide both photography and video production in one shoot?',
      answer: 'Yes. During your studio booking, we can capture hero still photographs alongside short looping reels, turntable spins, and brand showreel clips using matching lighting and set design.'
    }
  ],

  faqGroups: {
    contact: [
      { question: 'What should I include in my project enquiry?', answer: 'A short description of your products, the photography service you need, an approximate budget, target launch date, and any platform or styling requirements will help us recommend a practical next step.' },
      { question: 'Can I send products to the studio from outside Delhi?', answer: 'Yes. Brands can arrange a courier to our New Delhi studio. Please contact us first so we can confirm the delivery details and coordinate product intake and return shipping.' },
      { question: 'How soon will someone respond?', answer: 'Use the phone, email, or WhatsApp links on this page if your timing is urgent. Otherwise, send the form and our studio team can follow up using your preferred contact details.' }
    ],
    about: [
      { question: 'What kinds of brands do you work with?', answer: 'We support emerging D2C businesses, marketplace sellers, and established retail teams that need thoughtful, consistent product imagery for online stores, catalogs, and campaigns.' },
      { question: 'How do you keep product colors and details accurate?', answer: 'We plan lighting and color checks during capture, review images at working size, and retouch with the product’s real appearance in mind rather than relying on heavy effects.' },
      { question: 'Can you work from an existing brand guide?', answer: 'Yes. Share your visual references, brand colors, image specifications, and any required framing. We use them to shape the shot list and confirm the direction before production.' }
    ],
    studio: [
      { question: 'Can I visit or attend the shoot?', answer: 'Please arrange a visit with the studio team in advance. Delhi-area clients can discuss an on-set review, while remote teams can request a live tethered review where the project allows.' },
      { question: 'What should I prepare before sending products?', answer: 'Include a SKU or variant list, product dimensions, reference images, and notes about reflective surfaces, packaging, or labels that must remain visible. This helps us plan the set and shot order.' },
      { question: 'Do you offer both still photography and short-form video?', answer: 'Still photography and short product clips can be planned together when the brief, products, and schedule are confirmed in advance.' }
    ]
  }
};
