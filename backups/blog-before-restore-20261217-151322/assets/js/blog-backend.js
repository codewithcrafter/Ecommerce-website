/* Optional MySQL journal overlay. Existing static blog content stays as a fallback. */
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
    return '<article class="blog-card card reveal"><a href="' + href + '" class="blog-card-image"><img src="' + escapeHtml(imageUrl(post)) + '" alt="' + title + '" loading="lazy" decoding="async"></a><div class="blog-card-body"><div class="blog-card-meta"><span class="blog-category-chip">Studio Journal</span><span class="blog-date"><time>' + date + '</time></span></div><h2 class="blog-card-title"><a href="' + href + '">' + title + '</a></h2><p class="blog-card-excerpt">' + escapeHtml(post.excerpt || '') + '</p><div class="blog-card-footer"><span class="blog-author">VisualNest Studio</span><a class="btn btn-primary btn-sm blog-read-more" href="' + href + '">Read More <span aria-hidden="true">&rarr;</span></a></div></div></article>';
  };
  var paragraphs = function (content) {
    return String(content || '').split(/\r?\n\s*\r?\n/).map(function (part) {
      var safe = escapeHtml(part.trim()).replace(/\r?\n/g, '<br>');
      return safe ? '<p>' + safe + '</p>' : '';
    }).join('');
  };

  document.addEventListener('DOMContentLoaded', function () {
    var listing = document.getElementById('blog-grid-mount');
    var detail = document.getElementById('blog-detail-mount');
    if (!listing && !detail) return;
    var slug = new URLSearchParams(window.location.search).get('slug');
    var endpoint = root + 'api/blogs.php' + (detail && slug ? '?slug=' + encodeURIComponent(slug) : '');
    fetch(endpoint, {credentials:'same-origin',cache:'no-store'}).then(function (response) {
      if (!response.ok) throw new Error('Blog endpoint unavailable');
      return response.json();
    }).then(function (data) {
      var posts = Array.isArray(data.posts) ? data.posts : [];
      if (listing) {
        var featured = document.getElementById('blog-featured-mount');
        if (featured) featured.innerHTML = posts.length ? '<div class="blog-featured-label"><span class="eyebrow">Featured Story</span></div>' + card(posts[0]).replace('blog-card card','blog-featured-card card') : '<p class="blog-empty-state">No published guides yet.</p>';
        listing.innerHTML = posts.slice(featured ? 1 : 0).map(card).join('');
        if (!posts.length && !featured) listing.innerHTML = '<p class="blog-empty-state">No published guides yet.</p>';
      }
      if (detail) {
        var post = posts[0];
        if (!post) { detail.innerHTML = '<p class="blog-empty-state">This article is unavailable or has not been published.</p>'; return; }
        document.title = post.title + ' | VisualNest Studio';
        var title = document.getElementById('blog-hero-title'); if (title) title.textContent = post.title;
        var category = document.getElementById('blog-hero-cat'); if (category) category.textContent = 'Studio Journal';
        var crumb = document.getElementById('blog-breadcrumb-cat'); if (crumb) crumb.textContent = 'Studio Journal';
        var meta = document.getElementById('blog-hero-meta'); if (meta) meta.textContent = 'VisualNest Studio · ' + dateText(post.published_at);
        var desc = document.querySelector('meta[name="description"]'); if (desc) desc.content = post.excerpt || post.title;
        var canonical = document.querySelector('link[rel="canonical"]'); if (canonical) canonical.href = postUrl(post);
        var image = escapeHtml(imageUrl(post));
        detail.innerHTML = '<div class="blog-reading-layout"><article class="blog-article"><figure class="blog-lead-image card"><img src="' + image + '" alt="' + escapeHtml(post.title) + '" loading="eager"></figure><section class="blog-article-section"><h2>' + escapeHtml(post.title) + '</h2>' + paragraphs(post.content) + '</section><section class="blog-detail-cta" id="blog-enquiry"><div class="blog-detail-cta-copy"><span class="eyebrow">Make your next shoot count</span><h2>Planning product photography for your brand?</h2><p>Tell us what you are creating and our New Delhi studio team will help shape a practical shoot plan.</p><div class="service-enquiry-actions"><a class="btn btn-primary btn-magnetic" href="' + root + 'contact.html">Start an Enquiry &rarr;</a></div></div></section></article></div>';
        var related = document.getElementById('related-blogs-mount');
        if (related) related.innerHTML = (data.related || []).map(card).join('');
      }
    }).catch(function () { /* Keep existing static journal markup if MySQL is not installed yet. */ });
  });
})();
