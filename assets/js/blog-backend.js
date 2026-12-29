/* Add published database posts to the original static journal; static content remains primary. */
(function () {
  var root = '/product-photography-agency/';
  var escapeHtml = function (value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch];
    });
  };
  var dateText = function (value) {
    if (!value) return '';
    var date = new Date(String(value).replace(' ', 'T'));
    return isNaN(date.getTime()) ? '' : date.toLocaleDateString(undefined, {year:'numeric',month:'long',day:'numeric'});
  };
  var imageUrl = function (post) {
    var path = String(post.image_path || '');
    return path.indexOf('uploads/blog/') === 0 ? root + path : root + 'assets/images/hero-studio.webp';
  };
  var postUrl = function (post) { return root + 'blog-details.html?slug=' + encodeURIComponent(post.slug); };
  var card = function (post) {
    var title = escapeHtml(post.title), href = escapeHtml(postUrl(post)), date = escapeHtml(dateText(post.published_at));
    return '<article class="blog-card card reveal" data-admin-blog-slug="' + escapeHtml(post.slug) + '"><a href="' + href + '" class="blog-card-image"><img src="' + escapeHtml(imageUrl(post)) + '" alt="' + title + '" loading="lazy" decoding="async"></a><div class="blog-card-body"><div class="blog-card-meta"><span class="blog-category-chip">Studio Journal</span><span class="blog-date"><time>' + date + '</time></span></div><h2 class="blog-card-title"><a href="' + href + '">' + title + '</a></h2><p class="blog-card-excerpt">' + escapeHtml(post.excerpt || '') + '</p><div class="blog-card-footer"><span class="blog-author">VisualNest Studio</span><a class="btn btn-primary btn-sm blog-read-more" href="' + href + '">Read More <span aria-hidden="true">&rarr;</span></a></div></div></article>';
  };
  var paragraphs = function (content) {
    return String(content || '').split(/\r?\n\s*\r?\n/).map(function (part) {
      var safe = escapeHtml(part.trim()).replace(/\r?\n/g, '<br>');
      return safe ? '<p>' + safe + '</p>' : '';
    }).join('');
  };
  var staticPosts = function () {
    return window.STUDIO_DATA && Array.isArray(window.STUDIO_DATA.blogs) ? window.STUDIO_DATA.blogs : [];
  };
  var staticPostMarkup = function (post) {
    var sections = (post.sections || []).map(function (section) {
      var copy = (section.paragraphs || []).map(function (paragraph) { return '<p>' + escapeHtml(paragraph) + '</p>'; }).join('');
      var points = section.points ? '<ul class="blog-article-points">' + section.points.map(function (point) { return '<li>' + escapeHtml(point) + '</li>'; }).join('') + '</ul>' : '';
      var image = section.image ? '<figure class="blog-inline-image"><img src="' + root + escapeHtml(section.image) + '" alt="' + escapeHtml(section.imageAlt || '') + '" loading="lazy" decoding="async"></figure>' : '';
      return '<section class="blog-article-section" id="' + escapeHtml(section.id) + '"><h2>' + escapeHtml(section.title) + '</h2>' + copy + points + image + '</section>';
    }).join('');
    var faqs = (post.faqs || []).map(function (faq, index) {
      var open = index === 0;
      return '<div class="faq-item ' + (open ? 'open' : '') + '"><button type="button" class="faq-question" aria-expanded="' + open + '"><span>' + escapeHtml(faq.question) + '</span><span class="faq-icon" aria-hidden="true">' + (open ? '−' : '+') + '</span></button><div class="faq-answer"' + (open ? ' style="max-height:260px;"' : '') + '><div class="faq-answer-inner">' + escapeHtml(faq.answer) + '</div></div></div>';
    }).join('');
    return '<div class="blog-reading-layout"><article class="blog-article"><figure class="blog-lead-image card"><img src="' + root + escapeHtml(post.image) + '" alt="' + escapeHtml(post.title) + '" loading="eager"></figure>' + sections + '<section class="blog-article-section blog-faq-section" id="blog-faqs"><span class="eyebrow">Common questions</span><h2>Frequently asked questions</h2><div class="faq-list">' + faqs + '</div></section></article></div>';
  };

  document.addEventListener('DOMContentLoaded', function () {
    var listing = document.getElementById('blog-grid-mount');
    var detail = document.getElementById('blog-detail-mount');
    if (!listing && !detail) return;
    var slug = new URLSearchParams(window.location.search).get('slug');
    var originalPosts = staticPosts();
    var originalPost = slug && originalPosts.find(function (post) { return post.slug === slug; });
    var endpoint = root + 'api/blogs.php' + (detail && slug ? '?slug=' + encodeURIComponent(slug) : '');

    fetch(endpoint, {credentials:'same-origin',cache:'no-store'}).then(function (response) {
      if (!response.ok) throw new Error('Blog endpoint unavailable');
      return response.json();
    }).then(function (data) {
      var posts = Array.isArray(data.posts) ? data.posts : [];
      var knownSlugs = Object.create(null);
      originalPosts.forEach(function (post) { knownSlugs[post.slug] = true; });

      if (listing) {
        var additions = posts.filter(function (post) { return post.slug && !knownSlugs[post.slug]; });
        if (additions.length) listing.insertAdjacentHTML('beforeend', additions.map(card).join(''));
      }

      if (detail && slug && originalPost) {
        // The original detailed article, table of contents, FAQs, and related cards are rendered by pages.js.
        return;
      }

      if (detail && slug && posts.length) {
        var post = posts[0];
        document.title = post.title + ' | VisualNest Studio';
        var title = document.getElementById('blog-hero-title'); if (title) title.textContent = post.title;
        var category = document.getElementById('blog-hero-cat'); if (category) category.textContent = 'Studio Journal';
        var crumb = document.getElementById('blog-breadcrumb-cat'); if (crumb) crumb.textContent = 'Studio Journal';
        var meta = document.getElementById('blog-hero-meta'); if (meta) meta.textContent = 'VisualNest Studio · ' + dateText(post.published_at);
        var desc = document.querySelector('meta[name="description"]'); if (desc) desc.content = post.excerpt || post.title;
        var canonical = document.querySelector('link[rel="canonical"]'); if (canonical) canonical.href = postUrl(post);
        detail.innerHTML = '<figure class="blog-lead-image card"><img src="' + escapeHtml(imageUrl(post)) + '" alt="' + escapeHtml(post.title) + '" loading="eager"></figure><section class="blog-article-section"><h2>' + escapeHtml(post.title) + '</h2>' + paragraphs(post.content) + '</section>';
        var related = document.getElementById('related-blogs-mount');
        if (related) related.innerHTML = (data.related || []).filter(function (item) { return !knownSlugs[item.slug]; }).map(card).join('');
      }
    }).catch(function () {
      // pages.js has already rendered the full original listing and detail article from data.js.
    });
  });
})();
