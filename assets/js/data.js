/**
 * Static Website Data Store (HTML5 + CSS3 + Vanilla JS Edition)
 * Edit phone, email, social media URLs, services, portfolio, blogs, FAQs, and testimonials here.
 */
window.STUDIO_DATA = {
  site: {
    brandName: 'Atelier Frame Delhi',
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
      { platform: 'facebook',  label: 'Facebook',  url: 'https://www.facebook.com/' },
      { platform: 'linkedin',  label: 'LinkedIn',  url: 'https://www.linkedin.com/' },
      { platform: 'youtube',   label: 'YouTube',   url: 'https://www.youtube.com/' },
      { platform: 'whatsapp',  label: 'WhatsApp',  url: 'https://wa.me/918767595464' }
    ]
  },

  services: [
    {
      title: 'Product Photography',
      slug: 'product-photography',
      badge: 'Core Service',
      shortDescription: 'Studio-lit commercial product visuals engineered to highlight material texture, packaging typography, and brand character.',
      fullDescription: 'Our flagship Product Photography service in Delhi combines tethered high-resolution capture, custom light shaping, and meticulous post-production. Whether launching a D2C skincare line, bottled beverages, or precision hardware, every angle is styled to communicate tactile quality and elevate conversion rates across websites, print catalogs, and paid campaigns.',
      deliverables: [
        'Tethered high-resolution studio capture',
        'Custom acrylic, stone & matte set styling',
        'Color-calibrated ICC profile matching',
        'Multi-aspect exports for web, print & ads'
      ],
      turnaround: '3-5 Business Days',
      image: 'assets/images/luxury-product.webp'
    },
    {
      title: 'E-Commerce Photography',
      slug: 'ecommerce-photography',
      badge: 'High Volume',
      shortDescription: 'Consistent, high-throughput catalog photography built for Amazon, Flipkart, Myntra, Nykaa, and Shopify storefronts.',
      fullDescription: 'Built for brands scaling large SKU counts without compromising sharpness or consistency. We shoot multi-angle product sets, scale reference graphics, and packaging detail crops to marketplace compliance specifications so your listings pass automated checks and stand out in crowded search grids.',
      deliverables: [
        'Front, back, 45-degree & macro detail angles',
        'Amazon, Flipkart & Shopify ready dimensions',
        'Consistent camera height & lighting ratios across SKUs',
        'WebP & sRGB JPEG batch delivery'
      ],
      turnaround: '2-4 Business Days',
      image: 'assets/images/ecommerce-white.webp'
    },
    {
      title: 'Fashion Photography',
      slug: 'fashion-photography',
      badge: 'Editorial',
      shortDescription: 'Lookbook, ghost mannequin, flat-lay, and studio model shoots tailored for apparel, footwear, and accessories brands.',
      fullDescription: 'From crisp flat-lay garment layouts and invisible ghost mannequin shoots to dynamic cyclorama model campaigns, our Delhi fashion studio brings drape, fabric weave, and silhouette to life. Every session includes steam preparation, fit pinning, and true-to-fabric color grading.',
      deliverables: [
        'On-model lookbook & studio cyclorama sets',
        'Ghost mannequin & flat-lay apparel options',
        'Garment steaming & styling prep',
        'True-to-swatch color calibration'
      ],
      turnaround: '4-6 Business Days',
      image: 'assets/images/fashion-shoot.webp'
    },
    {
      title: 'Jewellery Photography',
      slug: 'jewellery-photography',
      badge: 'Macro Luxury',
      shortDescription: 'Focus-stacked macro photography for fine gold, diamond, polki, and luxury watches with controlled specular brilliance.',
      fullDescription: 'Jewellery demands sub-millimeter precision. Our Delhi macro rig uses focus-stacking rails, diffused light tents, and reflective flags to capture crisp facet fire, clean metal gradients, and spotless stone clarity without distracting camera reflections.',
      deliverables: [
        'Focus-stacked macro capture for edge-to-edge sharpness',
        'Clean metallic reflection & gem sparkle control',
        'Dust, scratch & reflection cleanup',
        'Model hand/neck styling & white-background pairs'
      ],
      turnaround: '4-6 Business Days',
      image: 'assets/images/jewellery-shoot.webp'
    },
    {
      title: 'Food Photography',
      slug: 'food-photography',
      badge: 'Culinary Studio',
      shortDescription: 'Appetizing overhead flat-lays, hero plating, and beverage splash photography for restaurants, cloud kitchens, and FMCG brands.',
      fullDescription: 'We craft natural-light-inspired culinary scenes in our Delhi studio using curated stoneware, linen, and fresh garnish styling. Ideal for menu launches, Zomato/Swiggy storefront refreshes, packaged snack campaigns, and beverage brands seeking crisp condensation and vibrant color.',
      deliverables: [
        'Styled hero dishes & 45-degree / overhead compositions',
        'Curated props, ceramics & surface backdrops',
        'Fresh texture & steam/condensation lighting',
        'Menu, delivery-app & billboard formats'
      ],
      turnaround: '3-5 Business Days',
      image: 'assets/images/food-shoot.webp'
    },
    {
      title: 'Lifestyle Photography',
      slug: 'lifestyle-photography',
      badge: 'Storytelling',
      shortDescription: 'Context-rich environmental scenes showing your products in authentic everyday use across curated indoor sets.',
      fullDescription: 'Help shoppers picture your product in their daily routine. Our art directors pair your hero SKUs with custom-built tabletops, natural sunlight modifiers, and complementary props for hero website banners, social carousels, and high-performing ad creatives.',
      deliverables: [
        'Custom-styled room & tabletop environments',
        'Human-touch & in-use storytelling frames',
        'Multiple crops for 16:9 web & 4:5 social feeds',
        'Art direction & prop sourcing included'
      ],
      turnaround: '5-7 Business Days',
      image: 'assets/images/lifestyle-shoot.webp'
    },
    {
      title: '360-Degree Product Photography',
      slug: '360-degree-product-photography',
      badge: 'Interactive',
      shortDescription: 'Motorized turntable 360-degree spin sequences allowing shoppers to inspect every side of your product smoothly.',
      fullDescription: 'Reduce return rates and boost buyer confidence with seamless 24-frame or 36-frame interactive product spins. Captured on our precision motorized turntable with uniform wraparound lighting, delivered as smooth web-ready image sequences and looping MP4 reels.',
      deliverables: [
        '24 or 36 frame precision turntable sequence',
        'Consistent exposure across full 360 rotation',
        'Interactive web sequence & looping MP4 video',
        'Ideal for footwear, electronics, bottles & bags'
      ],
      turnaround: '4-5 Business Days',
      image: 'assets/images/electronics-shoot.webp'
    },
    {
      title: 'Photo Editing & Retouching',
      slug: 'photo-editing-retouching',
      badge: 'Post-Production',
      shortDescription: 'Clipping paths, dust removal, label sharpening, shadow rebuilding, and color-matched retouching at studio scale.',
      fullDescription: 'Already have raw captures that need commercial polish? Our in-house retouching desk performs hand-drawn pen clipping paths, reflection cleanup on glass and metal, natural contact shadow reconstruction, and strict color matching across SKU variants.',
      deliverables: [
        'Hand-drawn clipping paths & transparent PNGs',
        'Glass, chrome & packaging blemish cleanup',
        'Natural ground shadows & subtle reflections',
        'Color variant recoloring & batch resizing'
      ],
      turnaround: '24-48 Hours',
      image: 'assets/images/cosmetics-shoot.webp'
    },
    {
      title: 'White Background Photography',
      slug: 'white-background-photography',
      badge: 'Marketplace Must',
      shortDescription: 'Pure white isolated product shots with clean edges and realistic grounding shadows for instant marketplace approval.',
      fullDescription: 'Pure white background imagery remains the backbone of high-converting e-commerce product pages. We light products in-camera against bright cyclorama sweeps and refine cutouts carefully so edges remain crisp without harsh halos on Amazon, Flipkart, and Google Shopping.',
      deliverables: [
        'Pure white background isolation',
        'Soft natural contact shadow or clean reflection',
        'Zero halo edges around hair, glass & mesh',
        'Compliant 2000x2000px & custom marketplace crops'
      ],
      turnaround: '2-3 Business Days',
      image: 'assets/images/ecommerce-white.webp'
    }
  ],

  portfolioCategories: [
    { slug: 'cosmetics',   name: 'Cosmetics' },
    { slug: 'jewellery',   name: 'Jewellery' },
    { slug: 'fashion',     name: 'Fashion' },
    { slug: 'food',        name: 'Food' },
    { slug: 'electronics', name: 'Electronics' },
    { slug: 'lifestyle',   name: 'Lifestyle' },
    { slug: 'ecommerce',   name: 'E-Commerce' },
    { slug: 'luxury',      name: 'Luxury' },
    { slug: 'perfume',     name: 'Perfume' }
  ],

  portfolioItems: [
    {
      title: 'Botanical Serum Glass Collection',
      categorySlug: 'cosmetics',
      categoryName: 'Cosmetics',
      client: 'D2C Skincare Brand',
      description: 'Sunlit travertine stone set highlighting amber dropper glass refraction and clean label typography.',
      image: 'assets/images/cosmetics-shoot.webp',
      type: 'image'
    },
    {
      title: '18K Gold & Faceted Stone Macro Study',
      categorySlug: 'jewellery',
      categoryName: 'Jewellery',
      client: 'Fine Jewellery Atelier',
      description: 'Focus-stacked macro jewellery composition balancing warm metal highlights with crisp gem brilliance.',
      image: 'assets/images/jewellery-shoot.webp',
      type: 'image'
    },
    {
      title: 'Minimalist Tailored Lookbook Campaign',
      categorySlug: 'fashion',
      categoryName: 'Fashion',
      client: 'Contemporary Apparel Label',
      description: 'Clean white cyclorama fashion shoot highlighting fabric drape, structure, and accessory textures.',
      image: 'assets/images/fashion-shoot.webp',
      type: 'image'
    },
    {
      title: 'Artisan Culinary & Citrus Table Set',
      categorySlug: 'food',
      categoryName: 'Food',
      client: 'Hospitality & Bistro Brand',
      description: 'Fresh natural-daylight style plating study crafted for menu boards and digital campaigns.',
      image: 'assets/images/food-shoot.webp',
      type: 'image'
    },
    {
      title: 'Matte Acoustic Headphones Studio Shot',
      categorySlug: 'electronics',
      categoryName: 'Electronics',
      client: 'Consumer Audio Brand',
      description: 'Precision rim-lit studio hardware photograph isolating brushed metal and soft-touch earcups.',
      image: 'assets/images/electronics-shoot.webp',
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
      title: 'Pure White Marketplace Footwear Catalog',
      categorySlug: 'ecommerce',
      categoryName: 'E-Commerce',
      client: 'Athletic Footwear Seller',
      description: 'Amazon and Flipkart compliant pure white isolated sneaker angle with calibrated contact shadow.',
      image: 'assets/images/ecommerce-white.webp',
      type: 'image'
    },
    {
      title: 'Sculptural Fragrance & Glass Luxury Set',
      categorySlug: 'luxury',
      categoryName: 'Luxury',
      client: 'Luxury Fragrance House',
      description: 'Crisp optical refraction study on light stone pedestal for hero e-commerce and print banners.',
      image: 'assets/images/luxury-product.webp',
      type: 'image'
    },
    {
      title: 'Chronograph Watch Specular Study',
      categorySlug: 'jewellery',
      categoryName: 'Jewellery',
      client: 'Horology Collection',
      description: 'Clean metallic dial reflections and strap texture lit on an optical macro bench.',
      image: 'assets/images/watch-macro.webp',
      type: 'image'
    },
    {
      title: 'Skincare Minimalist Flat-Lay Grid',
      categorySlug: 'cosmetics',
      categoryName: 'Cosmetics',
      client: 'Botanical Beauty Line',
      description: 'Overhead flat-lay geometry crafted for e-commerce banners and social campaign carousels.',
      image: 'assets/images/skincare-flatlay.webp',
      type: 'image'
    },
    {
      title: 'Editorial Fragrance Bottle Campaign',
      categorySlug: 'perfume',
      categoryName: 'Perfume',
      client: 'Luxury Perfume Brand',
      description: 'Studio fragrance composition with sculptural glass, controlled highlights, and premium set styling.',
      image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1400&q=88',
      type: 'image'
    },
    {
      title: 'Designer Watch Hero Product Frame',
      categorySlug: 'jewellery',
      categoryName: 'Jewellery',
      client: 'Luxury Watch Label',
      description: 'High-detail watch photograph emphasizing dial typography, bezel finish, and leather texture.',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=88',
      type: 'image'
    },
    {
      title: 'Contemporary Fashion Accessory Editorial',
      categorySlug: 'fashion',
      categoryName: 'Fashion',
      client: 'Fashion Accessories Brand',
      description: 'Art-directed accessory campaign with neutral surfaces and crisp fabric-to-product contrast.',
      image: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1400&q=88',
      type: 'image'
    },
    {
      title: 'Artisan Coffee & Tableware Story',
      categorySlug: 'food',
      categoryName: 'Food',
      client: 'Specialty Coffee Roaster',
      description: 'Warm beverage lifestyle set designed for menu, subscription, and social advertising use.',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=88',
      type: 'image'
    },
    {
      title: 'Precision Technology Flat-Lay',
      categorySlug: 'electronics',
      categoryName: 'Electronics',
      client: 'Connected Lifestyle Brand',
      description: 'Clean modern electronics arrangement for launch catalogs and direct-to-consumer campaigns.',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1400&q=88',
      type: 'image'
    },
    {
      title: 'Cosmetics Color Texture Study',
      categorySlug: 'cosmetics',
      categoryName: 'Cosmetics',
      client: 'Premium Beauty Collection',
      description: 'Color-consistent beauty campaign focused on packaging, texture, and premium shelf presence.',
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1400&q=88',
      type: 'image'
    }
  ],

  videos: [
    {
      title: 'Commercial Product Showreel 2026',
      category: 'Studio Production',
      description: 'Behind-the-scenes lighting rigs, macro motion sweeps, and product styling inside our Delhi studio.',
      video: 'assets/videos/showreel.mp4',
      poster: 'assets/images/studio-cyclorama.webp'
    },
    {
      title: 'Studio Lighting & Camera Rig Motion',
      category: 'Optics & Turntable',
      description: 'Tethered studio workflow, strobe positioning, and color-calibrated product framing in motion.',
      video: 'assets/videos/studio-bts.mp4',
      poster: 'assets/images/hero-studio.webp'
    },
    {
      title: 'Cosmetics & Brand Motion Showcase',
      category: 'Commercial Reels',
      description: 'Smooth slider and turntable cinematography crafted for D2C product launch pages and reels.',
      video: 'assets/videos/product-motion.mp4',
      poster: 'assets/images/cosmetics-shoot.webp'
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
      categorySlug: 'marketplace-guides',
      categoryName: 'Marketplace Guides',
      title: 'Marketplace Product Image Checklist for Amazon, Flipkart & Shopify Brands',
      excerpt: 'Learn the exact pixel dimensions, pure white background rules, and secondary gallery stack needed to maximize click-through rates.',
      image: 'assets/images/ecommerce-white.webp',
      author: 'Atelier Editorial Desk',
      published: 'November 18, 2026',
      readTime: '5 min read',
      content: '<p>High-performing marketplace listings rarely rely on a single angle. Buyers scrolling Amazon, Flipkart, or Shopify evaluate scale, texture, and packaging clarity within seconds before reading bullet points.</p><h3>1. Pure White Primary Thumbnail</h3><p>Your main catalog image should occupy roughly 85% of the square frame on a clean white background with no promotional overlays or watermarks. Proper in-camera separation prevents jagged cutout edges around translucent glass and fine fabrics.</p><h3>2. Build a 6-Image Conversion Stack</h3><ul><li><strong>Image 1:</strong> Crisp hero front-three-quarter angle on pure white.</li><li><strong>Image 2:</strong> Macro close-up showcasing texture, ingredients, or stitching.</li><li><strong>Image 3:</strong> Scale-in-hand or dimension callout frame.</li><li><strong>Image 4:</strong> Lifestyle environment shot illustrating everyday usage.</li><li><strong>Image 5:</strong> Packaging back/side for ingredient or specification transparency.</li><li><strong>Image 6:</strong> Short product spin or benefit infographic.</li></ul><h3>3. Consistent Color Calibration</h3><p>When product color matches customer expectations upon delivery, return rates drop noticeably. Shooting with calibrated studio strobes and standardized ICC profiles keeps your entire SKU catalog uniform.</p>'
    },
    {
      slug: 'lighting-glass-skincare-jewellery-studio-guide',
      categorySlug: 'studio-lighting',
      categoryName: 'Studio Lighting',
      title: 'Lighting Glass Skincare & Jewellery Without Harsh Studio Reflections',
      excerpt: 'How our New Delhi studio shapes diffused scrims, negative fill, and focus stacking to keep metallic and glass surfaces spotless.',
      image: 'assets/images/jewellery-shoot.webp',
      author: 'Lead Lighting Director',
      published: 'November 26, 2026',
      readTime: '6 min read',
      content: '<p>Reflective materials such as perfume flacons, serum droppers, and 18k gold jewellery mirror every object inside a studio. Pointing bare lights directly at glossy surfaces creates blown-out hotspots and muddy shadows.</p><h3>Gradient Scrims Over Hard Strobes</h3><p>Instead of direct flash, we place large diffusion scrims beside the product and feather strobe heads across them. This creates smooth, liquid-like highlights running cleanly down curved glass shoulders.</p><h3>Negative Fill for Crisp Edges</h3><p>Black matte flags placed just outside the frame carve clean dark edges along clear glass bottles, giving them sculptural depth even against bright white pedestals.</p><h3>Focus Stacking for Macro Jewellery</h3><p>At macro distances, a single camera exposure leaves prongs or band details soft. Combining 12 to 25 precision focus-rail slices produces crystal-clear sharpness from foreground stones to rear clasps.</p>'
    },
    {
      slug: 'why-studio-grade-visuals-lower-return-rates',
      categorySlug: 'conversion-strategy',
      categoryName: 'Conversion Strategy',
      title: 'Why Studio-Grade Visuals Lower Return Rates for D2C Brands in Delhi NCR',
      excerpt: 'Accurate color rendering, tactile detail shots, and 360-degree spins bridge the trust gap when shoppers cannot touch your product.',
      image: 'assets/images/cosmetics-shoot.webp',
      author: 'Creative Production Team',
      published: 'December 3, 2026',
      readTime: '4 min read',
      content: '<p>In online retail, photography acts as your showroom floor. When shoppers encounter dull smartphone lighting or inconsistent color filters, hesitation rises—and post-delivery dissatisfaction drives costly reverse logistics.</p><h3>True-to-Life Material Storytelling</h3><p>Whether selling handloom apparel, ceramic tableware, or precision electronics, crisp macro textures help customers understand weight, finish, and craftsmanship before clicking Add to Cart.</p><h3>Before &amp; After Retouching Discipline</h3><p>Great retouching removes dust specks, lens distortion, and uneven creases without making products look artificial. Preserving authentic grain and realistic contact shadows keeps brand trust intact.</p>'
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
  ]
};
