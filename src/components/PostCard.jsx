import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Layers, Bookmark } from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { getLocalized } from '../i18n/translations';
import { calculateReadingTime } from '../utils/seo';

export default function PostCard({ post }) {
  const { users, categories, series, bookmarkedIds, language, t } = useBlog();
  const author = users.find((u) => u.id === post.authorId);
  const category = categories.find((c) => c.id === post.categoryId);
  const parentCat = category?.parentId ? categories.find((c) => c.id === category.parentId) : null;
  const postSeries = post.seriesId ? series.find((s) => s.id === post.seriesId) : null;

  const title = getLocalized(post, 'title', language);
  const excerpt = getLocalized(post, 'excerpt', language);
  const content = getLocalized(post, 'content', language);
  const { minutes } = calculateReadingTime(content);
  const isBookmarked = bookmarkedIds.includes(post.id);

  return (
    <article className="card card-hover" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {post.featuredImage && (
        <Link to={`/blog/${post.slug}`} style={{ display: 'block', aspectRatio: '16/9', overflow: 'hidden' }}>
          <img
            src={post.featuredImage}
            alt={post.imageAlt || title}
            loading="lazy"
            width="600"
            height="338"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Link>
      )}
      <div style={{ padding: '1.15rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.6rem' }}>
          {parentCat && (
            <Link to={`/category/${parentCat.slug}`} className="badge badge-neutral">
              {getLocalized(parentCat, 'name', language)}
            </Link>
          )}
          {category && (
            <Link to={`/category/${category.slug}`} className="badge badge-primary">
              {getLocalized(category, 'name', language)}
            </Link>
          )}
          {postSeries && (
            <span className="badge badge-warning">
              <Layers size={12} /> {t.part} {post.seriesPart || 1}
            </span>
          )}
        </div>

        <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem', lineHeight: 1.35 }}>
          <Link to={`/blog/${post.slug}`} style={{ color: 'var(--text)' }}>
            {title}
          </Link>
        </h3>

        <p style={{ margin: '0 0 1rem', fontSize: '0.9rem', color: 'var(--text-muted)', flex: 1 }}>
          {excerpt}
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid var(--border)',
            paddingTop: '0.75rem',
            fontSize: '0.82rem',
            color: 'var(--text-muted)',
          }}
        >
          {author ? (
            <Link
              to={`/author/${author.username}`}
              style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 500 }}
            >
              <img
                src={author.avatarUrl}
                alt={getLocalized(author, 'name', language)}
                loading="lazy"
                width="26"
                height="26"
                style={{ width: 26, height: 26, borderRadius: '50%', objectFit: 'cover' }}
              />
              <span>{getLocalized(author, 'name', language)}</span>
            </Link>
          ) : (
            <span>Editorial</span>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
              <Clock size={13} /> {minutes} {t.minRead}
            </span>
            {isBookmarked && <Bookmark size={14} fill="var(--primary)" color="var(--primary)" />}
          </div>
        </div>
      </div>
    </article>
  );
}
