import React, { useEffect } from 'react';
import { useBlog } from '../context/BlogContext';
import { getLocalized } from '../i18n/translations';
import { updatePageSeo } from '../utils/seo';

export default function StaticCmsPage({ slug }) {
  const { pages, siteSettings, language, t } = useBlog();
  const page = pages.find((p) => p.slug === slug);
  const title = getLocalized(page, 'title', language);
  const content = getLocalized(page, 'content', language);

  useEffect(() => {
    if (page) {
      updatePageSeo({
        title: `${title} | ${siteSettings.siteName}`,
        description: `${title} for ${siteSettings.siteName}.`,
        canonicalPath: `/${page.slug}`,
      });
    }
  }, [page, title, siteSettings]);

  if (!page) {
    return (
      <div className="container" style={{ padding: '2rem 1.25rem' }}>
        <h1>{t.pageNotFound}</h1>
      </div>
    );
  }

  return (
    <div className="container" style={{ maxWidth: 860, paddingBottom: '3rem' }}>
      <article className="card" style={{ padding: '2.25rem' }}>
        <header style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
          <h1 style={{ margin: '0 0 0.4rem', fontSize: '2rem' }}>{title}</h1>
          <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            {t.lastUpdated}: <time dateTime={page.updatedAt}>{new Date(page.updatedAt).toLocaleDateString()}</time>
          </p>
        </header>
        <section className="article-body" dangerouslySetInnerHTML={{ __html: content }} />
      </article>
    </div>
  );
}
