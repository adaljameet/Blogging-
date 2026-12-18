import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import PostCard from '../components/PostCard';
import { updatePageSeo } from '../utils/seo';

export default function NotFoundPage() {
  const { posts, siteSettings, t } = useBlog();
  const popular = posts.filter((p) => p.status === 'published').slice(0, 3);

  useEffect(() => {
    updatePageSeo({
      title: `404 ${t.pageNotFound} | ${siteSettings.siteName}`,
      description: t.pageNotFoundDesc,
      canonicalPath: '/404',
    });
  }, [siteSettings, t]);

  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem' }}>
      <div className="card" style={{ padding: '2.5rem', textAlign: 'center', marginBottom: '2.5rem' }}>
        <span className="badge badge-danger" style={{ marginBottom: '0.75rem' }}>404 Error</span>
        <h1 style={{ margin: '0 0 0.6rem', fontSize: '2.1rem' }}>{t.pageNotFound}</h1>
        <p style={{ margin: '0 auto 1.5rem', maxWidth: 520, color: 'var(--text-muted)' }}>
          {t.pageNotFoundDesc}
        </p>
        <Link to="/" className="btn btn-primary">
          <Home size={16} /> {t.backHome}
        </Link>
      </div>

      {popular.length > 0 && (
        <section>
          <h2 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>{t.popularPosts}</h2>
          <div className="grid-3">
            {popular.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
