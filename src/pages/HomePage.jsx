import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, PenTool, Zap } from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { getLocalized } from '../i18n/translations';
import PostCard from '../components/PostCard';
import { calculateReadingTime, updatePageSeo } from '../utils/seo';

export default function HomePage() {
  const { posts, categories, users, siteSettings, language, t } = useBlog();
  const publishedPosts = [...posts]
    .filter((p) => p.status === 'published')
    .sort((a, b) => new Date(b.publishedAt || b.updatedAt) - new Date(a.publishedAt || a.updatedAt));

  const leadPost = publishedPosts.find((p) => p.isFeatured) || publishedPosts[0];
  const snippetFeed = publishedPosts.filter((p) => p.id !== leadPost?.id).slice(0, 4);
  const featuredGrid = publishedPosts.filter((p) => p.isFeatured && p.id !== leadPost?.id).slice(0, 3);
  const mainCategories = categories.filter((c) => !c.parentId);

  useEffect(() => {
    updatePageSeo({
      title: `${siteSettings.siteName} — ${siteSettings.tagline}`,
      description:
        'Independent tech, business, and personal perspectives in English, Hindi, and Gujarati.',
      canonicalPath: '/',
    });
  }, [siteSettings]);

  const getPostsForMainCategory = (mainCatId) => {
    const subIds = categories.filter((c) => c.parentId === mainCatId).map((c) => c.id);
    const allIds = new Set([mainCatId, ...subIds]);
    return publishedPosts.filter((p) => allIds.has(p.categoryId)).slice(0, 3);
  };

  const leadAuthor = leadPost ? users.find((u) => u.id === leadPost.authorId) : null;
  const leadCategory = leadPost ? categories.find((c) => c.id === leadPost.categoryId) : null;
  const leadRead = leadPost ? calculateReadingTime(leadPost.content) : { minutes: 2 };

  return (
    <div className="container" style={{ paddingBottom: '2.5rem' }}>
      {/* Editorial Newsroom Split Hero: Lead Story + Quick Snippets Rail */}
      <section className="newsroom-hero">
        {leadPost && (
          <article className="card card-hover" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            {leadPost.featuredImage && (
              <Link to={`/blog/${leadPost.slug}`} style={{ display: 'block', aspectRatio: '16/9', overflow: 'hidden' }}>
                <img
                  src={leadPost.featuredImage}
                  alt={leadPost.imageAlt || leadPost.title}
                  width="900"
                  height="506"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Link>
            )}
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.7rem' }}>
                <span className="badge badge-warning">{t.leadStory}</span>
                {leadCategory && (
                  <Link to={`/category/${leadCategory.slug}`} className="badge badge-primary">
                    {getLocalized(leadCategory, 'name', language)}
                  </Link>
                )}
              </div>
              <h1 style={{ margin: '0 0 0.7rem', fontSize: 'clamp(1.5rem, 2.5vw, 2.05rem)', lineHeight: 1.22 }}>
                <Link to={`/blog/${leadPost.slug}`}>{getLocalized(leadPost, 'title', language)}</Link>
              </h1>
              <p style={{ margin: '0 0 1.25rem', color: 'var(--text-muted)', fontSize: '0.98rem', flex: 1 }}>
                {getLocalized(leadPost, 'excerpt', language)}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.84rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border)', paddingTop: '0.85rem' }}>
                {leadAuthor && (
                  <Link to={`/author/${leadAuthor.username}`} style={{ fontWeight: 600, color: 'var(--text)' }}>
                    {t.by} {getLocalized(leadAuthor, 'name', language)}
                  </Link>
                )}
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Clock size={14} /> {leadRead.minutes} {t.minRead}
                </span>
              </div>
            </div>
          </article>
        )}

        {/* Right Rail: Quick Snippets & Briefs + Contributor CTA */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="card" style={{ padding: '1.35rem', flex: 1 }}>
            <div className="section-heading" style={{ marginBottom: '0.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.08rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Zap size={16} color="var(--accent)" /> {t.quickSnippets}
              </h2>
              <Link to="/search?q=" style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>
                {t.all} →
              </Link>
            </div>

            {snippetFeed.map((item) => {
              const cat = categories.find((c) => c.id === item.categoryId);
              const { minutes } = calculateReadingTime(getLocalized(item, 'content', language));
              return (
                <article key={item.id} className="snippet-list-item">
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                    <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{cat ? getLocalized(cat, 'name', language) : 'Update'}</span>
                    <span>{minutes} {t.minBrief}</span>
                  </div>
                  <h3 style={{ margin: 0, fontSize: '0.98rem', lineHeight: 1.38 }}>
                    <Link to={`/blog/${item.slug}`}>{getLocalized(item, 'title', language)}</Link>
                  </h3>
                </article>
              );
            })}
          </div>

          <div
            className="card"
            style={{
              padding: '1.25rem',
              background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
              color: '#fff',
              border: 'none',
            }}
          >
            <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#93c5fd', fontWeight: 700 }}>
              {t.openNewsroom}
            </div>
            <h3 style={{ margin: '0.3rem 0 0.45rem', fontSize: '1.12rem' }}>
              {t.publishCtaTitle}
            </h3>
            <p style={{ margin: '0 0 0.9rem', fontSize: '0.85rem', color: '#cbd5e1' }}>
              {t.publishCtaDesc}
            </p>
            <Link to="/writer" className="btn btn-primary btn-sm" style={{ width: '100%' }}>
              <PenTool size={14} /> {t.openWriterPanel}
            </Link>
          </div>
        </aside>
      </section>

      {/* Featured Stories */}
      {featuredGrid.length > 0 && (
        <section style={{ marginBottom: '2.5rem' }}>
          <div className="section-heading">
            <h2 style={{ margin: 0, fontSize: '1.35rem' }}>{t.editorsSpotlight}</h2>
            <span className="badge badge-primary">{t.featured}</span>
          </div>
          <div className="grid-3">
            {featuredGrid.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Latest Stories */}
      <section style={{ marginBottom: '2.5rem' }}>
        <div className="section-heading">
          <h2 style={{ margin: 0, fontSize: '1.35rem' }}>{t.latestStories}</h2>
          <Link to="/search?q=" style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
            {t.browseArchive} <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid-3">
          {publishedPosts.slice(0, 6).map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* Category-wise Editorial Sections */}
      {mainCategories.map((cat) => {
        const catPosts = getPostsForMainCategory(cat.id);
        if (catPosts.length === 0) return null;
        const catName = getLocalized(cat, 'name', language);
        return (
          <section key={cat.id} style={{ marginBottom: '2.5rem' }}>
            <div className="section-heading">
              <div>
                <h2 style={{ margin: 0, fontSize: '1.3rem' }}>{catName}</h2>
              </div>
              <Link to={`/category/${cat.slug}`} style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                {t.moreIn} {catName} <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid-3">
              {catPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
