/**
 * SEO, Sanitization, Table of Contents, and JSON-LD utilities
 * Implements Section 5.1 (Default SEO-Friendly HTML Structure) & Section 8 (Technical SEO Checklist).
 */

export function generateSlug(text = '') {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function calculateReadingTime(html = '') {
  const plain = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = plain ? plain.split(' ').length : 0;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return { words, minutes };
}

/**
 * Strips messy inline styles (e.g., from MS Word / Google Docs) and dangerous scripts,
 * enforces external link attributes (rel="noopener noreferrer" target="_blank"),
 * lazy loading on images, and converts any stray <h1> in body to <h2> (only 1 H1 per page).
 */
export function sanitizeAndEnforceSeoHtml(rawHtml = '') {
  if (typeof window === 'undefined' || !rawHtml) return rawHtml;

  const parser = new DOMParser();
  const doc = parser.parseFromString(rawHtml, 'text/html');

  // Remove unsafe tags
  doc.querySelectorAll('script, style, iframe[src^="javascript:"], object, embed').forEach((el) => el.remove());

  // Strip inline styles, font tags, and event handlers without altering author's words
  doc.body.querySelectorAll('*').forEach((el) => {
    el.removeAttribute('style');
    el.removeAttribute('class');
    // Keep callout-box class if it's our semantic callout
    if (el.dataset && el.dataset.callout === 'true') {
      el.className = 'callout-box';
    }
    for (const attr of Array.from(el.attributes)) {
      if (attr.name.startsWith('on')) {
        el.removeAttribute(attr.name);
      }
    }
  });

  // Lock H1 inside body: convert any H1 to H2 so the page has strictly one H1 (the blog title)
  doc.body.querySelectorAll('h1').forEach((h1) => {
    const h2 = doc.createElement('h2');
    h2.innerHTML = h1.innerHTML;
    h1.replaceWith(h2);
  });

  // Add id anchors to H2, H3, H4 for Table of Contents
  const usedIds = new Set();
  doc.body.querySelectorAll('h2, h3, h4').forEach((heading) => {
    let id = generateSlug(heading.textContent || 'section');
    if (!id) id = 'section';
    let uniqueId = id;
    let counter = 2;
    while (usedIds.has(uniqueId)) {
      uniqueId = `${id}-${counter++}`;
    }
    usedIds.add(uniqueId);
    heading.setAttribute('id', uniqueId);
  });

  // Enforce rel="noopener noreferrer" target="_blank" on external links
  doc.body.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href') || '';
    if (/^https?:\/\//i.test(href)) {
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer');
    }
  });

  // Enforce loading="lazy" and explicit width/height defaults on images
  doc.body.querySelectorAll('img').forEach((img) => {
    img.setAttribute('loading', 'lazy');
    if (!img.getAttribute('width')) img.setAttribute('width', '800');
    if (!img.getAttribute('height')) img.setAttribute('height', '450');
    if (!img.getAttribute('alt')) img.setAttribute('alt', 'Blog article illustration');
  });

  return doc.body.innerHTML;
}

/**
 * Extracts H2, H3, H4 headings from sanitized HTML to build the auto-generated Table of Contents.
 */
export function extractTableOfContents(html = '') {
  if (typeof window === 'undefined' || !html) return [];
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const items = [];
  doc.body.querySelectorAll('h2, h3, h4').forEach((el) => {
    const id = el.getAttribute('id') || generateSlug(el.textContent || '');
    items.push({
      id,
      text: (el.textContent || '').trim(),
      level: Number(el.tagName.replace('H', '')),
    });
  });
  return items;
}

/**
 * Updates <title>, <meta name="description">, canonical URL, Open Graph tags, and JSON-LD scripts.
 */
export function updatePageSeo({
  title,
  description,
  canonicalPath = '/',
  ogImage = '',
  ogType = 'website',
  jsonLd = null,
}) {
  if (typeof document === 'undefined') return;

  document.title = title;

  const setMeta = (selector, attrName, attrVal, content) => {
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrVal);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', description || '');
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', description || '');
  setMeta('meta[property="og:type"]', 'property', 'og:type', ogType);

  const origin = window.location.origin;
  const fullUrl = `${origin}${canonicalPath}`;
  setMeta('meta[property="og:url"]', 'property', 'og:url', fullUrl);
  if (ogImage) {
    setMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);
  }

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', fullUrl);

  // Inject JSON-LD structured data
  document.head.querySelectorAll('script[data-dynamic-jsonld="true"]').forEach((s) => s.remove());
  if (jsonLd) {
    const schemas = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
    schemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-dynamic-jsonld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }
}

export function buildSitemapXml(posts, categories, origin = 'https://vicharpulse.example.com') {
  const staticRoutes = ['/', '/about', '/contact', '/privacy-policy', '/terms', '/disclaimer'];
  const urls = [
    ...staticRoutes.map((path) => ({ loc: `${origin}${path}`, lastmod: new Date().toISOString().split('T')[0] })),
    ...categories.map((c) => ({ loc: `${origin}/category/${c.slug}`, lastmod: new Date().toISOString().split('T')[0] })),
    ...posts
      .filter((p) => p.status === 'published')
      .map((p) => ({
        loc: `${origin}/blog/${p.slug}`,
        lastmod: (p.updatedAt || p.publishedAt || new Date().toISOString()).split('T')[0],
      })),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n  </url>`)
    .join('\n')}\n</urlset>`;
}
