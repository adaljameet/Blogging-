import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Globe, UserCheck } from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { getLocalized } from '../i18n/translations';
import PostCard from '../components/PostCard';
import { updatePageSeo } from '../utils/seo';

export default function AuthorPage() {
  const { username } = useParams();
  const { users, posts, siteSettings, language, t } = useBlog();
  const author = users.find((u) => u.username === username);
  const authorName = getLocalized(author, 'name', language);
  const authorBio = getLocalized(author, 'bio', language);

  useEffect(() => {
    if (author) {
      updatePageSeo({
        title: `${authorName} | ${siteSettings.siteName}`,
        description: authorBio,
        canonicalPath: `/author/${author.username}`,
        ogImage: author.avatarUrl,
      });
    }
  }, [author, authorName, authorBio, siteSettings]);

  if (!author) {
    return (
      <div className="container" style={{ padding: '3rem 1.25rem', textAlign: 'center' }}>
        <h1>{t.pageNotFound}</h1>
        <Link to="/" className="btn btn-primary">{t.backHome}</Link>
      </div>
    );
  }

  const authorPosts = posts.filter((p) => p.authorId === author.id && p.status === 'published');

  return (
    <div className="container" style={{ paddingBottom: '2.5rem' }}>
      <header className="card" style={{ padding: '2rem', marginBottom: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center' }}>
        <img
          src={author.avatarUrl}
          alt={authorName}
          width="110"
          height="110"
          style={{ width: 110, height: 110, borderRadius: '50%', objectFit: 'cover' }}
        />
        <div style={{ flex: 1, minWidth: 240 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
            <span className="badge badge-primary">
              <UserCheck size={12} /> {author.role === 'admin' ? t.chiefEditor : t.verifiedWriter}
            </span>
          </div>
          <h1 style={{ margin: '0 0 0.4rem', fontSize: '1.8rem' }}>{authorName}</h1>
          <p style={{ margin: '0 0 0.85rem', color: 'var(--text-muted)', maxWidth: 680 }}>{authorBio}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', fontSize: '0.86rem' }}>
            {Object.entries(author.socialLinks || {}).map(([label, url]) =>
              url ? (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  <Globe size={13} /> {label}
                </a>
              ) : null
            )}
          </div>
        </div>
      </header>

      <h2 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>
        {t.publishedArticlesBy} {authorName} ({authorPosts.length})
      </h2>
      {authorPosts.length === 0 ? (
        <div className="card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          {t.noPostsInCategory}
        </div>
      ) : (
        <div className="grid-3">
          {authorPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
