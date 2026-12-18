import React, { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, PenSquare, Search, X, LogOut, Zap } from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { getLocalized } from '../i18n/translations';
import AdSlot from './AdSlot';

const LANG_OPTIONS = [
  { code: 'en', label: 'EN', title: 'English' },
  { code: 'hi', label: 'हिं', title: 'हिन्दी' },
  { code: 'gu', label: 'ગુ', title: 'ગુજરાતી' },
];

export default function Layout() {
  const {
    categories,
    posts,
    siteSettings,
    currentUser,
    logout,
    language,
    setLanguage,
    t,
  } = useBlog();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const mainCategories = categories.filter((c) => !c.parentId);
  const getSubCategories = (parentId) => categories.filter((c) => c.parentId === parentId);
  const latestHeadline = posts.find((p) => p.status === 'published');

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    setMobileOpen(false);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Editorial Top Ticker Strip */}
      <div className="top-ticker">
        <div className="container top-ticker-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', overflow: 'hidden' }}>
            <span className="ticker-pill">
              <Zap size={11} style={{ display: 'inline', verticalAlign: 'middle' }} /> {t.latestBrief}
            </span>
            {latestHeadline ? (
              <Link
                to={`/blog/${latestHeadline.slug}`}
                style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: '#f8fafc' }}
              >
                {getLocalized(latestHeadline, 'title', language)}
              </Link>
            ) : (
              <span>{siteSettings.siteName}</span>
            )}
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexShrink: 0, color: '#94a3b8' }}>
            <Link to="/about">{t.editorialPolicy}</Link>
            <Link to="/writer">{t.contribute}</Link>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          {/* Logo links directly to Homepage (Home menu link removed as requested) */}
          <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)} title="Go to Homepage">
            <span className="brand-badge">VP</span>
            <span>{t.siteName}</span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {mainCategories.map((cat) => {
              const subs = getSubCategories(cat.id);
              const catName = getLocalized(cat, 'name', language);
              return (
                <div key={cat.id} className="nav-item">
                  <Link to={`/category/${cat.slug}`} className="nav-link">
                    {catName}
                    {subs.length > 0 && <ChevronDown size={14} />}
                  </Link>
                  {subs.length > 0 && (
                    <div className="dropdown-menu">
                      <Link to={`/category/${cat.slug}`} className="dropdown-link" style={{ fontWeight: 600 }}>
                        {t.all} {catName}
                      </Link>
                      {subs.map((sub) => (
                        <Link key={sub.id} to={`/category/${sub.slug}`} className="dropdown-link">
                          ↳ {getLocalized(sub, 'name', language)}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <Link to="/about" className="nav-link">
              {t.about}
            </Link>
            <Link to="/contact" className="nav-link">
              {t.contact}
            </Link>
          </nav>

          <div className="header-actions">
            {/* 3-Language Switcher: English | Hindi | Gujarati */}
            <div className="lang-switcher" role="group" aria-label="Language switcher">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  title={opt.title}
                  onClick={() => setLanguage(opt.code)}
                  className={`lang-btn ${language === opt.code ? 'active' : ''}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSearch} className="search-pill" role="search">
              <Search size={15} color="var(--text-muted)" />
              <input
                type="search"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search blogs"
              />
            </form>

            <Link to="/writer" className="btn btn-primary btn-sm" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
              <PenSquare size={15} /> {currentUser ? t.writer : t.writeLogin}
            </Link>

            {currentUser && (
              <button
                type="button"
                onClick={logout}
                className="btn btn-outline btn-sm"
                title="Log out"
                aria-label="Log out"
              >
                <LogOut size={15} />
              </button>
            )}

            <button
              type="button"
              className="mobile-toggle"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            className="container"
            style={{
              paddingBottom: '1rem',
              borderTop: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
            }}
          >
            <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
              <input
                type="search"
                className="form-control"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="btn btn-primary btn-sm">
                {t.searchBtn}
              </button>
            </form>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.35rem 0' }}>
              <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-muted)' }}>Language:</span>
              <div className="lang-switcher" role="group" aria-label="Mobile language switcher">
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    title={opt.title}
                    onClick={() => setLanguage(opt.code)}
                    className={`lang-btn ${language === opt.code ? 'active' : ''}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            {mainCategories.map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                onClick={() => setMobileOpen(false)}
                className="nav-link"
              >
                {getLocalized(cat, 'name', language)}
              </Link>
            ))}
            <Link to="/about" onClick={() => setMobileOpen(false)} className="nav-link">
              {t.aboutUs}
            </Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)} className="nav-link">
              {t.contactUs}
            </Link>
          </div>
        )}
      </header>

      <div className="container">
        <AdSlot position="header" />
      </div>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <div className="container">
        <AdSlot position="footer" />
      </div>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#fff', fontWeight: 700, fontSize: '1.2rem', marginBottom: '0.75rem', fontFamily: 'var(--font-display)' }}>
                <span className="brand-badge">VP</span>
                <span>{t.siteName}</span>
              </div>
              <p style={{ fontSize: '0.9rem', color: '#94a3b8', maxWidth: 340, margin: 0 }}>
                {t.tagline}. {t.footerDesc}
              </p>
            </div>

            <div>
              <h4 style={{ color: '#fff', marginTop: 0, fontSize: '0.95rem' }}>{t.sections}</h4>
              {mainCategories.map((cat) => (
                <Link key={cat.id} to={`/category/${cat.slug}`} className="footer-link">
                  {getLocalized(cat, 'name', language)}
                </Link>
              ))}
            </div>

            <div>
              <h4 style={{ color: '#fff', marginTop: 0, fontSize: '0.95rem' }}>{t.complianceInfo}</h4>
              <Link to="/about" className="footer-link">{t.aboutUs}</Link>
              <Link to="/contact" className="footer-link">{t.contactUs}</Link>
              <Link to="/privacy-policy" className="footer-link">{t.privacyPolicy}</Link>
              <Link to="/terms" className="footer-link">{t.terms}</Link>
              <Link to="/disclaimer" className="footer-link">{t.disclaimer}</Link>
            </div>

            <div>
              <h4 style={{ color: '#fff', marginTop: 0, fontSize: '0.95rem' }}>{t.platformSeo}</h4>
              <Link to="/writer" className="footer-link">{t.writerPanel}</Link>
              <Link to="/admin" className="footer-link">{t.adminPanel}</Link>
              <Link to="/sitemap.xml" className="footer-link">{t.dynamicSitemap}</Link>
              <Link to="/robots.txt" className="footer-link">{t.robotsTxt}</Link>
            </div>
          </div>

          <div
            style={{
              borderTop: '1px solid #1e293b',
              marginTop: '2rem',
              paddingTop: '1.25rem',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '0.5rem',
              fontSize: '0.84rem',
              color: '#64748b',
            }}
          >
            <span>© {new Date().getFullYear()} {t.siteName}. {t.allRightsReserved}</span>
            <span>{siteSettings.officialEmail}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
