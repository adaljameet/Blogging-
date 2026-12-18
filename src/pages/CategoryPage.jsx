import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useBlog } from '../context/BlogContext';
import { getLocalized } from '../i18n/translations';
import PostCard from '../components/PostCard';
import { updatePageSeo } from '../utils/seo';

const PAGE_SIZE = 6;

export default function CategoryPage() {
  const { slug } = useParams();
  const { categories, posts, siteSettings, language, t } = useBlog();
  const [page, setPage] = useState(1);

  const category = categories.find((c) => c.slug === slug);
  const subCategories = category ? categories.filter((c) => c.parentId === category.id) : [];
  const parentCategory = category?.parentId ? categories.find((c) => c.id === category.parentId) : null;

  const catName = getLocalized(category, 'name', language);
  const catDesc = getLocalized(category, 'description', language);

  useEffect(() => {
    setPage(1);
    if (category) {
      updatePageSeo({
        title: `${catName} — ${siteSettings.siteName}`,
        description: catDesc || `Explore articles in ${catName}.`,
        canonicalPath: `/category/${category.slug}`,
      });
    }
  }, [category, catName, catDesc, siteSettings]);

  if (!category) {
    return (
      <div className="container" style={{ padding: '3rem 1.25rem', textAlign: 'center' }}>
        <h1>{t.pageNotFound}</h1>
        <Link to="/" className="btn btn-primary">{t.backHome}</Link>
      </div>
    );
  }

  const validCategoryIds = new Set([category.id, ...subCategories.map((s) => s.id)]);
  const filteredPosts = posts.filter((p) => p.status === 'published' && validCategoryIds.has(p.categoryId));
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE));
  const paginatedPosts = filteredPosts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="container" style={{ paddingBottom: '2.5rem' }}>
      <header className="card" style={{ padding: '1.75rem', marginBottom: '1.75rem' }}>
        {parentCategory && (
          <Link to={`/category/${parentCategory.slug}`} className="badge badge-neutral" style={{ marginBottom: '0.5rem' }}>
            ← {getLocalized(parentCategory, 'name', language)}
          </Link>
        )}
        <h1 style={{ margin: '0 0 0.4rem', fontSize: '1.9rem' }}>{catName}</h1>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>{catDesc}</p>

        {subCategories.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem' }}>
            {subCategories.map((sub) => (
              <Link key={sub.id} to={`/category/${sub.slug}`} className="badge badge-primary">
                {getLocalized(sub, 'name', language)}
              </Link>
            ))}
          </div>
        )}
      </header>

      {paginatedPosts.length === 0 ? (
        <div className="card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          {t.noPostsInCategory}
        </div>
      ) : (
        <div className="grid-3">
          {paginatedPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '2rem' }}>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setPage(num)}
              className={`btn btn-sm ${num === page ? 'btn-primary' : 'btn-outline'}`}
            >
              {num}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
