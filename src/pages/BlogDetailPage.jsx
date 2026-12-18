import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Bookmark, Calendar, ChevronRight, Clock, Layers, MessageSquare, Share2, Zap } from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { getLocalized } from '../i18n/translations';
import AdSlot from '../components/AdSlot';
import PostCard from '../components/PostCard';
import { calculateReadingTime, extractTableOfContents, sanitizeAndEnforceSeoHtml, updatePageSeo } from '../utils/seo';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const { posts, users, categories, series, tags, bookmarkedIds, toggleBookmark, addComment, language, t } = useBlog();
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentText, setCommentText] = useState('');
  const [shareCopied, setShareCopied] = useState(false);

  const post = posts.find((p) => p.slug === slug && p.status === 'published');
  const author = post ? users.find((u) => u.id === post.authorId) : null;
  const category = post ? categories.find((c) => c.id === post.categoryId) : null;
  const parentCat = category?.parentId ? categories.find((c) => c.id === category.parentId) : null;
  const postSeries = post?.seriesId ? series.find((s) => s.id === post.seriesId) : null;

  const localizedTitle = getLocalized(post, 'title', language);
  const localizedExcerpt = getLocalized(post, 'excerpt', language);
  const localizedContent = useMemo(
    () => (post ? sanitizeAndEnforceSeoHtml(getLocalized(post, 'content', language)) : ''),
    [post, language]
  );

  const seriesPosts = useMemo(() => {
    if (!postSeries) return [];
    return posts
      .filter((p) => p.seriesId === postSeries.id && p.status === 'published')
      .sort((a, b) => (a.seriesPart || 0) - (b.seriesPart || 0));
  }, [posts, postSeries]);

  const toc = useMemo(() => (localizedContent ? extractTableOfContents(localizedContent) : []), [localizedContent]);
  const reading = useMemo(() => (localizedContent ? calculateReadingTime(localizedContent) : { words: 0, minutes: 1 }), [localizedContent]);

  const latestSnippets = useMemo(() => {
    return posts
      .filter((p) => p.id !== post?.id && p.status === 'published')
      .slice(0, 4);
  }, [posts, post]);

  const relatedPosts = useMemo(() => {
    if (!post) return [];
    return posts
      .filter((p) => p.id !== post.id && p.status === 'published' && p.categoryId === post.categoryId)
      .slice(0, 3);
  }, [posts, post]);

  useEffect(() => {
    if (!post) return;
    const origin = window.location.origin;
    const jsonLd = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: localizedTitle,
        description: post.metaDescription || localizedExcerpt,
        image: post.featuredImage ? [post.featuredImage] : undefined,
        datePublished: post.publishedAt || post.updatedAt,
        dateModified: post.updatedAt,
        author: author
          ? {
              '@type': 'Person',
              name: getLocalized(author, 'name', language),
              url: `${origin}/author/${author.username}`,
            }
          : undefined,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.home, item: origin },
          category && {
            '@type': 'ListItem',
            position: 2,
            name: getLocalized(category, 'name', language),
            item: `${origin}/category/${category.slug}`,
          },
          {
            '@type': 'ListItem',
            position: category ? 3 : 2,
            name: localizedTitle,
            item: `${origin}/blog/${post.slug}`,
          },
        ].filter(Boolean),
      },
    ];

    updatePageSeo({
      title: localizedTitle,
      description: post.metaDescription || localizedExcerpt,
      canonicalPath: `/blog/${post.slug}`,
      ogImage: post.featuredImage,
      ogType: 'article',
      jsonLd,
    });
  }, [post, author, category, localizedTitle, localizedExcerpt, language, t]);

  if (!post) {
    return (
      <div className="container" style={{ padding: '3rem 1.25rem', textAlign: 'center' }}>
        <h1>{t.articleNotFound}</h1>
        <Link to="/" className="btn btn-primary">
          {t.backHome}
        </Link>
      </div>
    );
  }

  const postTags = (post.tagIds || []).map((tid) => tags.find((tItem) => tItem.id === tid)).filter(Boolean);
  const isBookmarked = bookmarkedIds.includes(post.id);
  const publishDate = post.publishedAt || post.updatedAt;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2000);
    }
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(post.id, commentAuthor, commentText);
    setCommentAuthor('');
    setCommentText('');
  };

  return (
    <div className="container" style={{ paddingBottom: '2.5rem' }}>
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.4rem', fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
        <Link to="/">{t.home}</Link>
        <ChevronRight size={14} />
        {parentCat && (
          <>
            <Link to={`/category/${parentCat.slug}`}>{getLocalized(parentCat, 'name', language)}</Link>
            <ChevronRight size={14} />
          </>
        )}
        {category && (
          <>
            <Link to={`/category/${category.slug}`}>{getLocalized(category, 'name', language)}</Link>
            <ChevronRight size={14} />
          </>
        )}
        <span style={{ color: 'var(--text)', fontWeight: 500 }}>{localizedTitle}</span>
      </nav>

      <div className="article-layout">
        <article className="card" style={{ padding: '2.1rem' }}>
          <header style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
              {category && (
                <Link to={`/category/${category.slug}`} className="badge badge-primary">
                  {getLocalized(category, 'name', language)}
                </Link>
              )}
              {postSeries && (
                <span className="badge badge-warning">
                  <Layers size={12} /> {getLocalized(postSeries, 'title', language)} — {t.part} {post.seriesPart || 1}
                </span>
              )}
            </div>

            <h1 style={{ margin: '0 0 0.75rem', fontSize: 'clamp(1.7rem, 3vw, 2.35rem)', lineHeight: 1.2 }}>
              {localizedTitle}
            </h1>

            {localizedExcerpt && (
              <p style={{ margin: '0 0 1.15rem', fontSize: '1.08rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                {localizedExcerpt}
              </p>
            )}

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                fontSize: '0.86rem',
                color: 'var(--text-muted)',
                borderTop: '1px solid var(--border)',
                borderBottom: '1px solid var(--border)',
                padding: '0.75rem 0',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
                {author && (
                  <Link to={`/author/${author.username}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: 'var(--text)' }}>
                    <img
                      src={author.avatarUrl}
                      alt={getLocalized(author, 'name', language)}
                      width="32"
                      height="32"
                      style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <span>{getLocalized(author, 'name', language)}</span>
                  </Link>
                )}
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Calendar size={14} />
                  <time dateTime={publishDate}>{new Date(publishDate).toLocaleDateString()}</time>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Clock size={14} /> {reading.minutes} {t.minRead}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button type="button" onClick={handleShare} className="btn btn-outline btn-sm">
                  <Share2 size={14} /> {shareCopied ? t.copied : t.share}
                </button>
                <button
                  type="button"
                  onClick={() => toggleBookmark(post.id)}
                  className={`btn btn-sm ${isBookmarked ? 'btn-primary' : 'btn-outline'}`}
                >
                  <Bookmark size={14} /> {isBookmarked ? t.saved : t.save} ({post.bookmarks || 0})
                </button>
              </div>
            </div>
          </header>

          {post.featuredImage && (
            <figure style={{ margin: '0 0 1.75rem' }}>
              <img
                src={post.featuredImage}
                alt={post.imageAlt || localizedTitle}
                loading="lazy"
                width="1200"
                height="675"
                style={{ width: '100%', borderRadius: 10, objectFit: 'cover', maxHeight: 460 }}
              />
              {getLocalized(post, 'imageCaption', language) && (
                <figcaption style={{ fontSize: '0.84rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '0.5rem' }}>
                  {getLocalized(post, 'imageCaption', language)}
                </figcaption>
              )}
            </figure>
          )}

          {/* Series Sequential Navigation */}
          {seriesPosts.length > 1 && (
            <section
              style={{
                background: 'var(--surface-muted)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                padding: '1rem',
                marginBottom: '1.5rem',
              }}
            >
              <strong style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                {getLocalized(postSeries, 'title', language)}
              </strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.88rem' }}>
                {seriesPosts.map((sp) => (
                  <Link
                    key={sp.id}
                    to={`/blog/${sp.slug}`}
                    style={{
                      color: sp.id === post.id ? 'var(--primary)' : 'var(--text-muted)',
                      fontWeight: sp.id === post.id ? 700 : 400,
                    }}
                  >
                    {t.part} {sp.seriesPart}: {getLocalized(sp, 'title', language)}
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Semantic Article Body */}
          <section
            className="article-body"
            dangerouslySetInnerHTML={{ __html: localizedContent }}
          />

          <AdSlot position="inContent" />

          {postTags.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
              {postTags.map((tg) => (
                <Link key={tg.id} to={`/search?q=${encodeURIComponent(tg.name)}`} className="badge badge-neutral">
                  #{getLocalized(tg, 'name', language)}
                </Link>
              ))}
            </div>
          )}

          {author && (
            <section
              style={{
                display: 'flex',
                gap: '1rem',
                alignItems: 'center',
                background: 'var(--surface-muted)',
                padding: '1.25rem',
                borderRadius: 10,
                marginTop: '1.75rem',
              }}
            >
              <img
                src={author.avatarUrl}
                alt={getLocalized(author, 'name', language)}
                width="64"
                height="64"
                style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover' }}
              />
              <div>
                <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', color: 'var(--primary)', fontWeight: 700 }}>
                  {t.aboutAuthor}
                </div>
                <Link to={`/author/${author.username}`} style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                  {getLocalized(author, 'name', language)}
                </Link>
                <p style={{ margin: '0.25rem 0 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  {getLocalized(author, 'bio', language)}
                </p>
              </div>
            </section>
          )}

          <section style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
            <h2 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.45rem', marginTop: 0 }}>
              <MessageSquare size={18} /> {t.discussion} ({(post.comments || []).length})
            </h2>
            <form onSubmit={handleCommentSubmit} style={{ marginBottom: '1.25rem' }}>
              <div className="grid-2" style={{ marginBottom: '0.6rem' }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder={t.yourNameOptional}
                  value={commentAuthor}
                  onChange={(e) => setCommentAuthor(e.target.value)}
                />
              </div>
              <textarea
                rows={3}
                className="form-control"
                placeholder={t.commentPlaceholder}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary btn-sm" style={{ marginTop: '0.6rem' }}>
                {t.postComment}
              </button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {(post.comments || []).map((c) => (
                <div key={c.id} style={{ background: 'var(--surface-muted)', padding: '0.85rem', borderRadius: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '0.25rem' }}>
                    <strong>{c.author}</strong>
                    <span style={{ color: 'var(--text-muted)' }}>{new Date(c.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.92rem' }}>{c.text}</p>
                </div>
              ))}
            </div>
          </section>
        </article>

        <aside style={{ position: 'sticky', top: 88, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="card" style={{ padding: '1.25rem' }}>
            <h2 style={{ margin: '0 0 0.75rem', fontSize: '1rem' }}>{t.inThisArticle}</h2>
            {toc.length === 0 ? (
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                {t.quickReadNoHeadings}
              </p>
            ) : (
              <nav aria-label="Table of Contents" style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {toc.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    style={{
                      fontSize: '0.86rem',
                      color: 'var(--text-muted)',
                      paddingLeft: `${(item.level - 2) * 14}px`,
                      fontWeight: item.level === 2 ? 600 : 400,
                    }}
                  >
                    {item.text}
                  </a>
                ))}
              </nav>
            )}
          </div>

          <div className="card" style={{ padding: '1.25rem' }}>
            <h2 style={{ margin: '0 0 0.65rem', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Zap size={15} color="var(--accent)" /> {t.latestSnippets}
            </h2>
            {latestSnippets.map((item) => (
              <div key={item.id} className="snippet-list-item">
                <Link to={`/blog/${item.slug}`} style={{ fontSize: '0.9rem', fontWeight: 600, lineHeight: 1.35, display: 'block' }}>
                  {getLocalized(item, 'title', language)}
                </Link>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {relatedPosts.length > 0 && (
        <section style={{ marginTop: '2.5rem' }}>
          <div className="section-heading">
            <h2 style={{ margin: 0, fontSize: '1.35rem' }}>{t.relatedStories}</h2>
          </div>
          <div className="grid-3">
            {relatedPosts.map((rp) => (
              <PostCard key={rp.id} post={rp} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
