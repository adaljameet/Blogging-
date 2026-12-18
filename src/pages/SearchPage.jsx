import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { getLocalized } from '../i18n/translations';
import PostCard from '../components/PostCard';
import { updatePageSeo } from '../utils/seo';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [input, setInput] = useState(query);
  const { posts, categories, users, tags, siteSettings, language, t } = useBlog();

  useEffect(() => {
    setInput(query);
    updatePageSeo({
      title: query ? `${t.searchBtn}: ${query} | ${siteSettings.siteName}` : `${t.searchArticles} | ${siteSettings.siteName}`,
      description: 'Search multi-level blogs by keyword, category, tag, or author name.',
      canonicalPath: `/search?q=${encodeURIComponent(query)}`,
    });
  }, [query, siteSettings, t]);

  const qLower = query.trim().toLowerCase();
  const published = posts.filter((p) => p.status === 'published');

  const results = qLower
    ? published.filter((post) => {
        const author = users.find((u) => u.id === post.authorId);
        const cat = categories.find((c) => c.id === post.categoryId);
        const postTags = (post.tagIds || []).map((tid) => getLocalized(tags.find((tg) => tg.id === tid), 'name', language)).join(' ');
        const haystack = `${post.title} ${getLocalized(post, 'title', language)} ${post.excerpt} ${getLocalized(post, 'excerpt', language)} ${getLocalized(author, 'name', language)} ${getLocalized(cat, 'name', language)} ${postTags}`.toLowerCase();
        return haystack.includes(qLower);
      })
    : published;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchParams({ q: input.trim() });
  };

  return (
    <div className="container" style={{ paddingBottom: '2.5rem' }}>
      <header className="card" style={{ padding: '1.75rem', marginBottom: '1.75rem' }}>
        <h1 style={{ margin: '0 0 0.75rem', fontSize: '1.75rem' }}>{t.searchArticles}</h1>
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.6rem', maxWidth: 580 }}>
          <input
            type="search"
            className="form-control"
            placeholder={t.searchInputPlaceholder}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            <Search size={16} /> {t.searchBtn}
          </button>
        </form>
        <p style={{ margin: '0.75rem 0 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
          {t.showingResults} {results.length} {results.length === 1 ? t.resultWord : t.resultsWord}
          {query ? ` — “${query}”` : ''}
        </p>
      </header>

      {results.length === 0 ? (
        <div className="card" style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          {t.noSearchResults}
        </div>
      ) : (
        <div className="grid-3">
          {results.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
