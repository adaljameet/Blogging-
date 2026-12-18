import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  Edit3,
  FileText,
  LogIn,
  PlusCircle,
  Send,
  Trash2,
  User,
} from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { getLocalized } from '../i18n/translations';
import RichTextEditor from '../components/RichTextEditor';
import { calculateReadingTime, generateSlug, updatePageSeo } from '../utils/seo';

const EMPTY_FORM = {
  id: null,
  title: '',
  slug: '',
  categoryId: '',
  seriesId: '',
  seriesPart: '',
  excerpt: '',
  featuredImage: '',
  imageAlt: '',
  imageCaption: '',
  metaTitle: '',
  metaDescription: '',
  content: '<p>Start writing your original thoughts here...</p><h2>First Section</h2><p>Add structured insights, lists, or comparison tables.</p>',
  tagIds: [],
  originalityConfirmed: false,
};

export default function WriterPanelPage() {
  const {
    currentUser,
    login,
    registerWriter,
    updateUserProfile,
    posts,
    categories,
    series,
    tags,
    savePost,
    deletePost,
    language,
    t,
  } = useBlog();

  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', bio: '', captcha: '' });
  const [authMsg, setAuthMsg] = useState({ type: '', text: '' });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [postForm, setPostForm] = useState({ ...EMPTY_FORM, categoryId: categories[0]?.id || '' });
  const [editorNotice, setEditorNotice] = useState('');
  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || '',
    avatarUrl: currentUser?.avatarUrl || '',
    bio: currentUser?.bio || '',
    twitter: currentUser?.socialLinks?.twitter || '',
    linkedin: currentUser?.socialLinks?.linkedin || '',
  });

  useEffect(() => {
    updatePageSeo({
      title: `${t.writerPanel} | ${t.siteName}`,
      description: t.writerPanelSub,
      canonicalPath: '/writer',
    });
  }, [t]);

  useEffect(() => {
    if (currentUser) {
      setProfileForm({
        name: currentUser.name || '',
        avatarUrl: currentUser.avatarUrl || '',
        bio: currentUser.bio || '',
        twitter: currentUser.socialLinks?.twitter || '',
        linkedin: currentUser.socialLinks?.linkedin || '',
      });
    }
  }, [currentUser]);

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthMsg({ type: '', text: '' });
    if (authMode === 'login') {
      const res = login(authForm.email, authForm.password);
      if (!res.ok) setAuthMsg({ type: 'error', text: res.error });
    } else if (authMode === 'register') {
      if (authForm.captcha.trim() !== '7') {
        setAuthMsg({ type: 'error', text: 'CAPTCHA: 3 + 4 = 7' });
        return;
      }
      const res = registerWriter(authForm);
      if (!res.ok) setAuthMsg({ type: 'error', text: res.error });
    } else {
      setAuthMsg({ type: 'success', text: t.sendResetLink });
    }
  };

  if (!currentUser) {
    return (
      <div className="container" style={{ maxWidth: 500, padding: '2rem 1.25rem 4rem' }}>
        <div className="card" style={{ padding: '2rem' }}>
          <h1 style={{ margin: '0 0 0.4rem', fontSize: '1.65rem' }}>{t.writerPortalTitle}</h1>
          <p style={{ margin: '0 0 1.25rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {t.writerPortalSubtitle}
          </p>

          <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
            <button type="button" className={`btn btn-sm ${authMode === 'login' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setAuthMode('login')}>
              {t.loginTab}
            </button>
            <button type="button" className={`btn btn-sm ${authMode === 'register' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setAuthMode('register')}>
              {t.registerWriterTab}
            </button>
            <button type="button" className={`btn btn-sm ${authMode === 'reset' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setAuthMode('reset')}>
              {t.resetPasswordTab}
            </button>
          </div>

          {authMsg.text && (
            <div
              className={`badge ${authMsg.type === 'success' ? 'badge-success' : 'badge-danger'}`}
              style={{ width: '100%', padding: '0.6rem', borderRadius: 8, marginBottom: '1rem' }}
            >
              {authMsg.text}
            </div>
          )}

          <form onSubmit={handleAuthSubmit}>
            {authMode === 'register' && (
              <div className="form-group">
                <label className="form-label">{t.fullName}</label>
                <input
                  type="text"
                  required
                  className="form-control"
                  value={authForm.name}
                  onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                />
              </div>
            )}

            <div className="form-group">
              <label className="form-label">{t.emailAddress}</label>
              <input
                type="email"
                required
                className="form-control"
                value={authForm.email}
                onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
              />
            </div>

            {authMode !== 'reset' && (
              <div className="form-group">
                <label className="form-label">{t.password}</label>
                <input
                  type="password"
                  required
                  className="form-control"
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                />
              </div>
            )}

            {authMode === 'register' && (
              <>
                <div className="form-group">
                  <label className="form-label">{t.shortBio}</label>
                  <textarea
                    rows={2}
                    className="form-control"
                    value={authForm.bio}
                    onChange={(e) => setAuthForm({ ...authForm, bio: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">CAPTCHA: 3 + 4 = ?</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    value={authForm.captcha}
                    onChange={(e) => setAuthForm({ ...authForm, captcha: e.target.value })}
                  />
                </div>
              </>
            )}

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <LogIn size={16} />{' '}
              {authMode === 'login' ? t.signIn : authMode === 'register' ? t.createWriterAccount : t.sendResetLink}
            </button>
          </form>

          <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 600 }}>
              {t.instantDemoAccounts}
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => login('diya@vicharpulse.com', 'writer123')}>
                {t.demoWriterBtn}
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => login('admin@vicharpulse.com', 'admin123')}>
                {t.demoAdminBtn}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const myPosts = posts.filter((p) => p.authorId === currentUser.id);
  const counts = {
    draft: myPosts.filter((p) => p.status === 'draft').length,
    pending: myPosts.filter((p) => p.status === 'pending').length,
    published: myPosts.filter((p) => p.status === 'published').length,
    rejected: myPosts.filter((p) => p.status === 'rejected').length,
  };

  const mainCategories = categories.filter((c) => !c.parentId);

  const startNewPost = () => {
    setPostForm({ ...EMPTY_FORM, categoryId: categories[0]?.id || '' });
    setEditorNotice('');
    setActiveTab('editor');
  };

  const editExistingPost = (post) => {
    setPostForm({
      ...EMPTY_FORM,
      ...post,
      seriesId: post.seriesId || '',
      seriesPart: post.seriesPart || '',
      tagIds: post.tagIds || [],
    });
    setEditorNotice('');
    setActiveTab('editor');
  };

  const handleSavePost = (targetStatus) => {
    setEditorNotice('');
    if (!postForm.title.trim()) {
      setEditorNotice('Please enter a blog title.');
      return;
    }
    if (targetStatus === 'pending' && !postForm.originalityConfirmed) {
      setEditorNotice(t.originalityConfirm);
      return;
    }
    if (postForm.featuredImage && !postForm.imageAlt.trim()) {
      setEditorNotice(t.imageAltLabel);
      return;
    }

    savePost({ ...postForm, authorId: currentUser.id }, targetStatus);
    setActiveTab('dashboard');
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    updateUserProfile(currentUser.id, {
      name: profileForm.name,
      avatarUrl: profileForm.avatarUrl,
      bio: profileForm.bio,
      socialLinks: {
        twitter: profileForm.twitter,
        linkedin: profileForm.linkedin,
      },
    });
    window.alert('Saved!');
  };

  const { words, minutes } = calculateReadingTime(postForm.content);

  return (
    <div className="container" style={{ paddingBottom: '3rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.75rem' }}>
            {t.writerPanelHeading} — {getLocalized(currentUser, 'name', language)}
          </h1>
          <p style={{ margin: '0.2rem 0 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {t.writerPanelSub}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button type="button" className={`btn btn-sm ${activeTab === 'dashboard' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('dashboard')}>
            <FileText size={15} /> {t.myPosts}
          </button>
          <button type="button" className={`btn btn-sm ${activeTab === 'editor' ? 'btn-primary' : 'btn-outline'}`} onClick={startNewPost}>
            <PlusCircle size={15} /> {t.writeNewBlog}
          </button>
          <button type="button" className={`btn btn-sm ${activeTab === 'profile' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('profile')}>
            <User size={15} /> {t.profileTab}
          </button>
        </div>
      </div>

      {activeTab === 'dashboard' && (
        <>
          <div className="grid-4" style={{ marginBottom: '1.75rem' }}>
            <div className="card" style={{ padding: '1.1rem' }}>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t.drafts}</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 700 }}>{counts.draft}</div>
            </div>
            <div className="card" style={{ padding: '1.1rem' }}>
              <div style={{ fontSize: '0.82rem', color: 'var(--accent)' }}>{t.pendingReview}</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 700 }}>{counts.pending}</div>
            </div>
            <div className="card" style={{ padding: '1.1rem' }}>
              <div style={{ fontSize: '0.82rem', color: 'var(--success)' }}>{t.published}</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 700 }}>{counts.published}</div>
            </div>
            <div className="card" style={{ padding: '1.1rem' }}>
              <div style={{ fontSize: '0.82rem', color: 'var(--danger)' }}>{t.rejectedRevision}</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 700 }}>{counts.rejected}</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {myPosts.length === 0 ? (
              <div className="card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                {t.noPostsYet}
              </div>
            ) : (
              myPosts.map((post) => (
                <div key={post.id} className="card" style={{ padding: '1.25rem' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                    <div style={{ flex: 1, minWidth: 240 }}>
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.35rem' }}>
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
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          {new Date(post.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                      <h3 style={{ margin: '0 0 0.35rem', fontSize: '1.1rem' }}>{getLocalized(post, 'title', language)}</h3>
                      <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>{getLocalized(post, 'excerpt', language)}</p>

                      {post.status === 'rejected' && post.adminNote && (
                        <div
                          style={{
                            marginTop: '0.75rem',
                            padding: '0.75rem',
                            borderRadius: 8,
                            background: 'var(--danger-light)',
                            color: 'var(--danger)',
                            fontSize: '0.86rem',
                            display: 'flex',
                            gap: '0.5rem',
                          }}
                        >
                          <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                          <div>
                            <strong>{t.adminFeedbackNote}</strong> {post.adminNote}
                          </div>
                        </div>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: '0.45rem' }}>
                      {post.status === 'published' && (
                        <Link to={`/blog/${post.slug}`} className="btn btn-outline btn-sm">
                          {t.viewLive}
                        </Link>
                      )}
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => editExistingPost(post)}>
                        <Edit3 size={14} /> {post.status === 'rejected' ? t.reviseResubmit : t.edit}
                      </button>
                      <button type="button" className="btn btn-danger btn-sm" onClick={() => deletePost(post.id)}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}

      {activeTab === 'editor' && (
        <div className="card" style={{ padding: '1.75rem' }}>
          <h2 style={{ marginTop: 0 }}>{postForm.id ? t.editPostTitle : t.createPostTitle}</h2>
          {editorNotice && (
            <div className="badge badge-danger" style={{ width: '100%', padding: '0.7rem', borderRadius: 8, marginBottom: '1rem' }}>
              {editorNotice}
            </div>
          )}

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">{t.mainBlogTitle}</label>
              <input
                type="text"
                className="form-control"
                value={postForm.title}
                onChange={(e) =>
                  setPostForm({
                    ...postForm,
                    title: e.target.value,
                    slug: postForm.id ? postForm.slug : generateSlug(e.target.value),
                  })
                }
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t.urlSlug}</label>
              <input
                type="text"
                className="form-control"
                value={postForm.slug}
                onChange={(e) => setPostForm({ ...postForm, slug: generateSlug(e.target.value) })}
              />
            </div>
          </div>

          <div className="grid-3">
            <div className="form-group">
              <label className="form-label">{t.categorySubcategory}</label>
              <select
                className="form-control"
                value={postForm.categoryId}
                onChange={(e) => setPostForm({ ...postForm, categoryId: e.target.value })}
              >
                {mainCategories.map((main) => {
                  const subs = categories.filter((c) => c.parentId === main.id);
                  return (
                    <optgroup key={main.id} label={getLocalized(main, 'name', language)}>
                      <option value={main.id}>{getLocalized(main, 'name', language)}</option>
                      {subs.map((sub) => (
                        <option key={sub.id} value={sub.id}>
                          ↳ {getLocalized(sub, 'name', language)}
                        </option>
                      ))}
                    </optgroup>
                  );
                })}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">{t.seriesOptional}</label>
              <select
                className="form-control"
                value={postForm.seriesId}
                onChange={(e) => setPostForm({ ...postForm, seriesId: e.target.value })}
              >
                <option value="">—</option>
                {series.map((s) => (
                  <option key={s.id} value={s.id}>
                    {getLocalized(s, 'title', language)}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">{t.seriesPart}</label>
              <input
                type="number"
                min="1"
                className="form-control"
                disabled={!postForm.seriesId}
                value={postForm.seriesPart}
                onChange={(e) => setPostForm({ ...postForm, seriesPart: e.target.value })}
                placeholder="1"
              />
            </div>
          </div>

          <div className="grid-3">
            <div className="form-group">
              <label className="form-label">{t.featuredImageUrl}</label>
              <input
                type="url"
                className="form-control"
                value={postForm.featuredImage}
                onChange={(e) => setPostForm({ ...postForm, featuredImage: e.target.value })}
                placeholder="https://..."
              />
            </div>
            <div className="form-group">
              <label className="form-label">{t.imageAltLabel}</label>
              <input
                type="text"
                className="form-control"
                value={postForm.imageAlt}
                onChange={(e) => setPostForm({ ...postForm, imageAlt: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">{t.imageCaptionLabel}</label>
              <input
                type="text"
                className="form-control"
                value={postForm.imageCaption}
                onChange={(e) => setPostForm({ ...postForm, imageCaption: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">{t.shortExcerpt}</label>
            <textarea
              rows={2}
              className="form-control"
              value={postForm.excerpt}
              onChange={(e) => setPostForm({ ...postForm, excerpt: e.target.value })}
            />
          </div>

          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
              <label className="form-label" style={{ margin: 0 }}>
                {t.articleContentLabel}
              </label>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {words} {t.wordsLabel} · {minutes} {t.minRead}
              </span>
            </div>
            <RichTextEditor value={postForm.content} onChange={(html) => setPostForm({ ...postForm, content: html })} />
          </div>

          <div className="form-group">
            <label className="form-label">{t.tagsLabel}</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {tags.map((tg) => {
                const selected = postForm.tagIds.includes(tg.id);
                return (
                  <button
                    key={tg.id}
                    type="button"
                    className={`btn btn-sm ${selected ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() =>
                      setPostForm({
                        ...postForm,
                        tagIds: selected ? postForm.tagIds.filter((id) => id !== tg.id) : [...postForm.tagIds, tg.id],
                      })
                    }
                  >
                    #{getLocalized(tg, 'name', language)}
                  </button>
                );
              })}
            </div>
          </div>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              background: 'var(--primary-light)',
              padding: '0.9rem 1rem',
              borderRadius: 8,
              marginBottom: '1.25rem',
              cursor: 'pointer',
              fontSize: '0.92rem',
              fontWeight: 500,
            }}
          >
            <input
              type="checkbox"
              checked={postForm.originalityConfirmed}
              onChange={(e) => setPostForm({ ...postForm, originalityConfirmed: e.target.checked })}
            />
            <span>{t.originalityConfirm}</span>
          </label>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <button type="button" className="btn btn-outline" onClick={() => handleSavePost('draft')}>
              {t.saveAsDraft}
            </button>
            <button type="button" className="btn btn-primary" onClick={() => handleSavePost('pending')}>
              <Send size={15} /> {t.submitForReview}
            </button>
          </div>
        </div>
      )}

      {activeTab === 'profile' && (
        <form onSubmit={handleProfileSave} className="card" style={{ padding: '1.75rem', maxWidth: 640 }}>
          <h2 style={{ marginTop: 0 }}>{t.profileManagement}</h2>
          <div className="form-group">
            <label className="form-label">{t.displayName}</label>
            <input
              type="text"
              className="form-control"
              value={profileForm.name}
              onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">{t.profilePhotoUrl}</label>
            <input
              type="url"
              className="form-control"
              value={profileForm.avatarUrl}
              onChange={(e) => setProfileForm({ ...profileForm, avatarUrl: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">{t.authorBioLabel}</label>
            <textarea
              rows={3}
              className="form-control"
              value={profileForm.bio}
              onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
            />
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Twitter / X URL</label>
              <input
                type="url"
                className="form-control"
                value={profileForm.twitter}
                onChange={(e) => setProfileForm({ ...profileForm, twitter: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">LinkedIn URL</label>
              <input
                type="url"
                className="form-control"
                value={profileForm.linkedin}
                onChange={(e) => setProfileForm({ ...profileForm, linkedin: e.target.value })}
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary">
            <CheckCircle2 size={15} /> {t.saveProfile}
          </button>
        </form>
      )}
    </div>
  );
}
