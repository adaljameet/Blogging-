import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle,
  Eye,
  FileCode,
  FolderTree,
  Image as ImageIcon,
  Mail,
  RefreshCw,
  ShieldCheck,
  Star,
  Trash2,
  Users,
  XCircle,
} from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { getLocalized } from '../i18n/translations';
import { calculateReadingTime, updatePageSeo } from '../utils/seo';

export default function AdminPanelPage() {
  const {
    currentUser,
    login,
    posts,
    users,
    categories,
    series,
    pages,
    siteSettings,
    contactMessages,
    mediaLibrary,
    moderatePost,
    deletePost,
    setUserStatus,
    deleteUser,
    addCategory,
    deleteCategory,
    addSeries,
    updateStaticPage,
    updateSiteSettings,
    toggleMessageRead,
    addMediaItem,
    deleteMediaItem,
    resetDemoData,
    language,
    t,
  } = useBlog();

  const [tab, setTab] = useState('queue');
  const [previewPost, setPreviewPost] = useState(null);
  const [rejectNotes, setRejectNotes] = useState({});

  const [catForm, setCatForm] = useState({ name: '', parentId: '', description: '' });
  const [serForm, setSerForm] = useState({ title: '', description: '' });

  const [selectedPageSlug, setSelectedPageSlug] = useState(pages[0]?.slug || 'about');
  const activePage = pages.find((p) => p.slug === selectedPageSlug);
  const [cmsTitle, setCmsTitle] = useState(activePage?.title || '');
  const [cmsContent, setCmsContent] = useState(activePage?.content || '');

  const [adsForm, setAdsForm] = useState(siteSettings);
  const [mediaForm, setMediaForm] = useState({ url: '', alt: '' });

  useEffect(() => {
    updatePageSeo({
      title: `${t.adminControlTitle} | ${t.siteName}`,
      description: t.adminControlSub,
      canonicalPath: '/admin',
    });
  }, [t]);

  useEffect(() => {
    if (activePage) {
      setCmsTitle(activePage.title);
      setCmsContent(activePage.content);
    }
  }, [selectedPageSlug, pages]);

  useEffect(() => {
    setAdsForm(siteSettings);
  }, [siteSettings]);

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="container" style={{ maxWidth: 520, padding: '3rem 1.25rem' }}>
        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
          <ShieldCheck size={40} color="var(--primary)" style={{ margin: '0 auto 0.75rem' }} />
          <h1 style={{ margin: '0 0 0.5rem', fontSize: '1.6rem' }}>{t.adminAccessRequired}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>{t.adminAccessDesc}</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => login('admin@vicharpulse.com', 'admin123')}
            >
              {t.signInDemoAdmin}
            </button>
            <Link to="/writer" className="btn btn-outline">
              {t.goToLogin}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const publishedCount = posts.filter((p) => p.status === 'published').length;
  const pendingPosts = posts.filter((p) => p.status === 'pending');
  const unreadMsgs = contactMessages.filter((m) => !m.isRead).length;
  const writersCount = users.filter((u) => u.role === 'writer').length;
  const mainCategories = categories.filter((c) => !c.parentId);

  return (
    <div className="container" style={{ paddingBottom: '3.5rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.75rem' }}>{t.adminControlTitle}</h1>
          <p style={{ margin: '0.2rem 0 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {t.adminControlSub}
          </p>
        </div>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => {
            if (window.confirm(`${t.resetDemoData}?`)) {
              resetDemoData();
            }
          }}
        >
          <RefreshCw size={14} /> {t.resetDemoData}
        </button>
      </div>

      {/* Overview Stats */}
      <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
        <div className="card" style={{ padding: '1.1rem' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t.publishedBlogsStat}</div>
          <div style={{ fontSize: '1.65rem', fontWeight: 700, color: 'var(--success)' }}>{publishedCount}</div>
        </div>
        <div className="card" style={{ padding: '1.1rem' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t.pendingQueueStat}</div>
          <div style={{ fontSize: '1.65rem', fontWeight: 700, color: 'var(--accent)' }}>{pendingPosts.length}</div>
        </div>
        <div className="card" style={{ padding: '1.1rem' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t.registeredWritersStat}</div>
          <div style={{ fontSize: '1.65rem', fontWeight: 700 }}>{writersCount}</div>
        </div>
        <div className="card" style={{ padding: '1.1rem' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t.unreadMessagesStat}</div>
          <div style={{ fontSize: '1.65rem', fontWeight: 700, color: 'var(--primary)' }}>{unreadMsgs}</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.5rem' }}>
        {[
          { id: 'queue', label: `${t.approvalQueueTab} (${pendingPosts.length})`, icon: CheckCircle },
          { id: 'users', label: t.usersTab, icon: Users },
          { id: 'taxonomy', label: t.taxonomyTab, icon: FolderTree },
          { id: 'pages', label: t.pagesTab, icon: FileCode },
          { id: 'adsense', label: t.adsenseTab, icon: ShieldCheck },
          { id: 'media', label: t.mediaTab, icon: ImageIcon },
          { id: 'messages', label: `${t.inboxTab} (${unreadMsgs})`, icon: Mail },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              className={`btn btn-sm ${tab === item.id ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setTab(item.id)}
            >
              <Icon size={14} /> {item.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Approval Queue & Moderation */}
      {tab === 'queue' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {posts.map((post) => {
            const author = users.find((u) => u.id === post.authorId);
            const localizedContent = getLocalized(post, 'content', language);
            const { words } = calculateReadingTime(localizedContent);
            return (
              <div key={post.id} className="card" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
                  <div style={{ flex: 1, minWidth: 260 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center', marginBottom: '0.4rem' }}>
                      <span
                        className={`badge ${
                          post.status === 'published'
                            ? 'badge-success'
                            : post.status === 'pending'
                            ? 'badge-warning'
                            : post.status === 'rejected'
                            ? 'badge-danger'
                            : 'badge-neutral'
                        }`}
                      >
                        {post.status.toUpperCase()}
                      </span>
                      {post.isFeatured && <span className="badge badge-primary">★ {t.featured}</span>}
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        {t.by} <strong>{author ? getLocalized(author, 'name', language) : '—'}</strong> · {words} {t.wordsLabel}
                      </span>
                    </div>
                    <h3 style={{ margin: '0 0 0.35rem', fontSize: '1.1rem' }}>{getLocalized(post, 'title', language)}</h3>
                    <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                      {getLocalized(post, 'excerpt', language)}
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'flex-start' }}>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => setPreviewPost(previewPost?.id === post.id ? null : post)}
                    >
                      <Eye size={14} /> {previewPost?.id === post.id ? t.hidePreview : t.preview}
                    </button>
                    {post.status !== 'published' && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => moderatePost(post.id, { status: 'published', adminNote: '' })}
                      >
                        <CheckCircle size={14} /> {t.approvePublish}
                      </button>
                    )}
                    <button
                      type="button"
                      className={`btn btn-sm ${post.isFeatured ? 'btn-primary' : 'btn-outline'}`}
                      onClick={() => moderatePost(post.id, { isFeatured: !post.isFeatured })}
                    >
                      <Star size={14} /> {post.isFeatured ? t.featured : t.feature}
                    </button>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => deletePost(post.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.85rem', flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    className="form-control"
                    style={{ flex: 1, minWidth: 220 }}
                    placeholder={t.adminFeedbackNote}
                    value={rejectNotes[post.id] ?? post.adminNote ?? ''}
                    onChange={(e) => setRejectNotes({ ...rejectNotes, [post.id]: e.target.value })}
                  />
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      moderatePost(post.id, {
                        status: 'rejected',
                        adminNote: rejectNotes[post.id] || 'Please review originality and SEO structure.',
                      })
                    }
                  >
                    <XCircle size={14} /> {t.rejectWithNote}
                  </button>
                </div>

                {previewPost?.id === post.id && (
                  <div style={{ marginTop: '1rem', padding: '1.25rem', background: 'var(--surface-muted)', borderRadius: 8 }}>
                    <div className="article-body" dangerouslySetInnerHTML={{ __html: localizedContent }} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 2: User & Role Management */}
      {tab === 'users' && (
        <div className="card" style={{ padding: '1.5rem', overflowX: 'auto' }}>
          <h2 style={{ marginTop: 0 }}>{t.userAccountsTitle}</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                <th style={{ padding: '0.6rem' }}>{t.fullName}</th>
                <th style={{ padding: '0.6rem' }}>{t.emailAddress}</th>
                <th style={{ padding: '0.6rem' }}>Role</th>
                <th style={{ padding: '0.6rem' }}>Status</th>
                <th style={{ padding: '0.6rem' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '0.6rem', fontWeight: 600 }}>{getLocalized(u, 'name', language)}</td>
                  <td style={{ padding: '0.6rem' }}>{u.email}</td>
                  <td style={{ padding: '0.6rem' }}>
                    <span className="badge badge-neutral">{u.role}</span>
                  </td>
                  <td style={{ padding: '0.6rem' }}>
                    <span className={`badge ${u.status === 'active' ? 'badge-success' : 'badge-danger'}`}>
                      {u.status}
                    </span>
                  </td>
                  <td style={{ padding: '0.6rem', display: 'flex', gap: '0.4rem' }}>
                    {u.role !== 'admin' && (
                      <>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => setUserStatus(u.id, u.status === 'active' ? 'blocked' : 'active')}
                        >
                          {u.status === 'active' ? 'Block' : 'Activate'}
                        </button>
                        <button type="button" className="btn btn-danger btn-sm" onClick={() => deleteUser(u.id)}>
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 3: Category & Series Manager */}
      {tab === 'taxonomy' && (
        <div className="grid-2">
          <div className="card" style={{ padding: '1.5rem' }}>
            <h2 style={{ marginTop: 0 }}>{t.categoriesSubTitle}</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!catForm.name.trim()) return;
                addCategory(catForm);
                setCatForm({ name: '', parentId: '', description: '' });
              }}
              style={{ marginBottom: '1.25rem' }}
            >
              <div className="form-group">
                <label className="form-label">{t.fullName}</label>
                <input
                  type="text"
                  required
                  className="form-control"
                  value={catForm.name}
                  onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">{t.categorySubcategory}</label>
                <select
                  className="form-control"
                  value={catForm.parentId}
                  onChange={(e) => setCatForm({ ...catForm, parentId: e.target.value })}
                >
                  <option value="">—</option>
                  {mainCategories.map((m) => (
                    <option key={m.id} value={m.id}>
                      {getLocalized(m, 'name', language)}
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn btn-primary btn-sm">
                {t.addCategory}
              </button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {mainCategories.map((m) => (
                <div key={m.id} style={{ padding: '0.6rem', background: 'var(--surface-muted)', borderRadius: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong>{getLocalized(m, 'name', language)}</strong>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => deleteCategory(m.id)}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                  {categories
                    .filter((s) => s.parentId === m.id)
                    .map((sub) => (
                      <div
                        key={sub.id}
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingLeft: '1rem', marginTop: '0.35rem', fontSize: '0.88rem' }}
                      >
                        <span>↳ {getLocalized(sub, 'name', language)}</span>
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => deleteCategory(sub.id)}>
                          <Trash2 size={12} />
                        </button>
                      </div>
                    ))}
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: '1.5rem' }}>
            <h2 style={{ marginTop: 0 }}>{t.multiPartSeriesTitle}</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!serForm.title.trim()) return;
                addSeries(serForm);
                setSerForm({ title: '', description: '' });
              }}
              style={{ marginBottom: '1.25rem' }}
            >
              <div className="form-group">
                <label className="form-label">{t.subject}</label>
                <input
                  type="text"
                  required
                  className="form-control"
                  value={serForm.title}
                  onChange={(e) => setSerForm({ ...serForm, title: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">{t.shortExcerpt}</label>
                <textarea
                  rows={2}
                  className="form-control"
                  value={serForm.description}
                  onChange={(e) => setSerForm({ ...serForm, description: e.target.value })}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-sm">
                {t.createSeries}
              </button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {series.map((s) => (
                <div key={s.id} style={{ padding: '0.75rem', background: 'var(--surface-muted)', borderRadius: 8 }}>
                  <strong>{getLocalized(s, 'title', language)}</strong>
                  <p style={{ margin: '0.25rem 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {getLocalized(s, 'description', language)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Static Pages CMS */}
      {tab === 'pages' && (
        <div className="card" style={{ padding: '1.5rem' }}>
          <h2 style={{ marginTop: 0 }}>{t.staticCmsTitle}</h2>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
            {pages.map((p) => (
              <button
                key={p.slug}
                type="button"
                className={`btn btn-sm ${selectedPageSlug === p.slug ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setSelectedPageSlug(p.slug)}
              >
                {getLocalized(p, 'title', language)}
              </button>
            ))}
          </div>

          <div className="form-group">
            <label className="form-label">{t.subject}</label>
            <input type="text" className="form-control" value={cmsTitle} onChange={(e) => setCmsTitle(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">HTML</label>
            <textarea
              rows={10}
              className="form-control"
              style={{ fontFamily: 'monospace', fontSize: '0.86rem' }}
              value={cmsContent}
              onChange={(e) => setCmsContent(e.target.value)}
            />
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              updateStaticPage(selectedPageSlug, { title: cmsTitle, content: cmsContent });
              window.alert('Saved!');
            }}
          >
            {t.saveStaticPage}
          </button>
        </div>
      )}

      {/* Tab 5: Google AdSense & SEO Module */}
      {tab === 'adsense' && (
        <div className="card" style={{ padding: '1.5rem' }}>
          <h2 style={{ marginTop: 0 }}>{t.adsenseSeoTitle}</h2>
          <div className="form-group">
            <label className="form-label">&lt;head&gt; Script Injection Box</label>
            <textarea
              rows={4}
              className="form-control"
              style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}
              value={adsForm.headerScripts}
              onChange={(e) => setAdsForm({ ...adsForm, headerScripts: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">/ads.txt</label>
            <textarea
              rows={3}
              className="form-control"
              style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}
              value={adsForm.adsTxtContent}
              onChange={(e) => setAdsForm({ ...adsForm, adsTxtContent: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Ad Slots</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', marginTop: '0.4rem' }}>
              {['header', 'inContent', 'footer'].map((slot) => (
                <label key={slot} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={Boolean(adsForm.adSlotsJson?.[slot])}
                    onChange={(e) =>
                      setAdsForm({
                        ...adsForm,
                        adSlotsJson: { ...adsForm.adSlotsJson, [slot]: e.target.checked },
                      })
                    }
                  />
                  <span style={{ textTransform: 'capitalize' }}>{slot}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              updateSiteSettings(adsForm);
              window.alert('Saved!');
            }}
          >
            {t.saveAdsenseSettings}
          </button>
        </div>
      )}

      {/* Tab 6: Media Library */}
      {tab === 'media' && (
        <div className="card" style={{ padding: '1.5rem' }}>
          <h2 style={{ marginTop: 0 }}>{t.mediaLibraryTitle}</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!mediaForm.url.trim() || !mediaForm.alt.trim()) return;
              addMediaItem(mediaForm);
              setMediaForm({ url: '', alt: '' });
            }}
            className="grid-3"
            style={{ marginBottom: '1.5rem', alignItems: 'end' }}
          >
            <div>
              <label className="form-label">{t.featuredImageUrl}</label>
              <input
                type="url"
                required
                className="form-control"
                value={mediaForm.url}
                onChange={(e) => setMediaForm({ ...mediaForm, url: e.target.value })}
                placeholder="https://..."
              />
            </div>
            <div>
              <label className="form-label">{t.imageAltLabel}</label>
              <input
                type="text"
                required
                className="form-control"
                value={mediaForm.alt}
                onChange={(e) => setMediaForm({ ...mediaForm, alt: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              {t.addToLibrary}
            </button>
          </form>

          <div className="grid-3">
            {mediaLibrary.map((m) => (
              <div key={m.id} className="card" style={{ overflow: 'hidden' }}>
                <img src={m.url} alt={m.alt} loading="lazy" style={{ width: '100%', height: 150, objectFit: 'cover' }} />
                <div style={{ padding: '0.75rem', fontSize: '0.84rem' }}>
                  <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{m.alt}</div>
                  <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                    {m.format} · {m.dimensions} · {m.sizeKb} KB
                  </div>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => deleteMediaItem(m.id)}>
                    {t.deleteFile}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 7: Contact Messages Inbox */}
      {tab === 'messages' && (
        <div className="card" style={{ padding: '1.5rem' }}>
          <h2 style={{ marginTop: 0 }}>{t.inboxTitle}</h2>
          {contactMessages.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>{t.noMessages}</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {contactMessages.map((msg) => (
                <div
                  key={msg.id}
                  style={{
                    padding: '1rem',
                    borderRadius: 8,
                    border: '1px solid var(--border)',
                    background: msg.isRead ? 'var(--surface)' : 'var(--primary-light)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <div>
                      <strong>{msg.subject}</strong> — <span style={{ color: 'var(--text-muted)' }}>{msg.name} ({msg.email})</span>
                    </div>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => toggleMessageRead(msg.id)}>
                      {msg.isRead ? t.markUnread : t.markRead}
                    </button>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.9rem' }}>{msg.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
