import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_CATEGORIES,
  INITIAL_CONTACT_MESSAGES,
  INITIAL_MEDIA,
  INITIAL_PAGES,
  INITIAL_POSTS,
  INITIAL_SERIES,
  INITIAL_SITE_SETTINGS,
  INITIAL_TAGS,
  INITIAL_USERS,
} from '../data/initialData';
import { generateSlug, sanitizeAndEnforceSeoHtml } from '../utils/seo';
import { TRANSLATIONS } from '../i18n/translations';

const STORAGE_KEY = 'vicharpulse_platform_v3';

const BlogContext = createContext(null);

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  return {
    users: INITIAL_USERS,
    categories: INITIAL_CATEGORIES,
    series: INITIAL_SERIES,
    tags: INITIAL_TAGS,
    posts: INITIAL_POSTS,
    pages: INITIAL_PAGES,
    siteSettings: INITIAL_SITE_SETTINGS,
    contactMessages: INITIAL_CONTACT_MESSAGES,
    mediaLibrary: INITIAL_MEDIA,
    currentUserId: null,
    bookmarkedIds: [],
    language: 'en',
  };
}

export function BlogProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const currentUser = state.users.find((u) => u.id === state.currentUserId) || null;
  const language = state.language || 'en';
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const setLanguage = (lang) => {
    if (TRANSLATIONS[lang]) {
      setState((prev) => ({ ...prev, language: lang }));
    }
  };

  // Auth Actions
  const login = (email, password) => {
    const user = state.users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.passwordHash === password
    );
    if (!user) return { ok: false, error: 'Invalid email or password.' };
    if (user.status === 'blocked') return { ok: false, error: 'Your account has been blocked by the Admin.' };
    if (!user.emailVerified) return { ok: false, error: 'Please verify your email address first.' };
    setState((prev) => ({ ...prev, currentUserId: user.id }));
    return { ok: true, user };
  };

  const registerWriter = ({ name, email, password, bio }) => {
    const exists = state.users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) return { ok: false, error: 'An account with this email already exists.' };

    const baseUsername = generateSlug(name) || 'writer';
    const username = `${baseUsername}-${Math.floor(100 + Math.random() * 900)}`;
    const newUser = {
      id: `u-${Date.now()}`,
      name: name.trim(),
      username,
      email: email.trim().toLowerCase(),
      passwordHash: password,
      role: 'writer',
      bio: bio?.trim() || 'Independent writer & contributor.',
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=240&q=80',
      socialLinks: {},
      status: 'active',
      emailVerified: true, // Simulated instant verification after verification step
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      users: [...prev.users, newUser],
      currentUserId: newUser.id,
    }));
    return { ok: true, user: newUser };
  };

  const logout = () => setState((prev) => ({ ...prev, currentUserId: null }));

  const updateUserProfile = (userId, updates) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? { ...u, ...updates } : u)),
    }));
  };

  const setUserStatus = (userId, status) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? { ...u, status } : u)),
    }));
  };

  const deleteUser = (userId) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.filter((u) => u.id !== userId),
      currentUserId: prev.currentUserId === userId ? null : prev.currentUserId,
    }));
  };

  // Post Actions
  const savePost = (postPayload, targetStatus) => {
    const now = new Date().toISOString();
    const cleanContent = sanitizeAndEnforceSeoHtml(postPayload.content || '');
    const slug = generateSlug(postPayload.slug || postPayload.title) || `post-${Date.now()}`;

    setState((prev) => {
      const existing = prev.posts.find((p) => p.id === postPayload.id);
      if (existing) {
        const updated = {
          ...existing,
          ...postPayload,
          slug,
          content: cleanContent,
          status: targetStatus || existing.status,
          publishedAt:
            targetStatus === 'published' && !existing.publishedAt ? now : existing.publishedAt,
          updatedAt: now,
        };
        return {
          ...prev,
          posts: prev.posts.map((p) => (p.id === existing.id ? updated : p)),
        };
      }
      const newPost = {
        id: `p-${Date.now()}`,
        authorId: postPayload.authorId || prev.currentUserId || 'u-writer-1',
        categoryId: postPayload.categoryId || prev.categories[0]?.id,
        seriesId: postPayload.seriesId || null,
        seriesPart: postPayload.seriesPart ? Number(postPayload.seriesPart) : null,
        title: postPayload.title.trim(),
        slug,
        excerpt: postPayload.excerpt?.trim() || '',
        content: cleanContent,
        featuredImage: postPayload.featuredImage || '',
        imageAlt: postPayload.imageAlt || postPayload.title,
        imageCaption: postPayload.imageCaption || '',
        metaTitle: postPayload.metaTitle || postPayload.title,
        metaDescription: postPayload.metaDescription || postPayload.excerpt || '',
        status: targetStatus || 'draft',
        adminNote: '',
        isFeatured: Boolean(postPayload.isFeatured),
        originalityConfirmed: Boolean(postPayload.originalityConfirmed),
        tagIds: postPayload.tagIds || [],
        bookmarks: 0,
        comments: [],
        publishedAt: targetStatus === 'published' ? now : null,
        updatedAt: now,
      };
      return { ...prev, posts: [newPost, ...prev.posts] };
    });
  };

  const moderatePost = (postId, { status, adminNote = '', isFeatured }) => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => {
        if (p.id !== postId) return p;
        return {
          ...p,
          status: status ?? p.status,
          adminNote: adminNote !== undefined ? adminNote : p.adminNote,
          isFeatured: isFeatured !== undefined ? isFeatured : p.isFeatured,
          publishedAt: status === 'published' && !p.publishedAt ? now : p.publishedAt,
          updatedAt: now,
        };
      }),
    }));
  };

  const deletePost = (postId) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.filter((p) => p.id !== postId),
    }));
  };

  const toggleBookmark = (postId) => {
    setState((prev) => {
      const exists = prev.bookmarkedIds.includes(postId);
      const bookmarkedIds = exists
        ? prev.bookmarkedIds.filter((id) => id !== postId)
        : [...prev.bookmarkedIds, postId];
      const posts = prev.posts.map((p) =>
        p.id === postId ? { ...p, bookmarks: Math.max(0, (p.bookmarks || 0) + (exists ? -1 : 1)) } : p
      );
      return { ...prev, bookmarkedIds, posts };
    });
  };

  const addComment = (postId, author, text) => {
    const cleanText = text.trim();
    if (!cleanText) return;
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...(p.comments || []),
                {
                  id: `c-${Date.now()}`,
                  author: author.trim() || 'Reader',
                  text: cleanText,
                  createdAt: new Date().toISOString(),
                },
              ],
            }
          : p
      ),
    }));
  };

  // Category & Series Actions
  const addCategory = ({ name, parentId, description }) => {
    const newCat = {
      id: `cat-${Date.now()}`,
      parentId: parentId || null,
      name: name.trim(),
      slug: generateSlug(name),
      description: description?.trim() || '',
    };
    setState((prev) => ({ ...prev, categories: [...prev.categories, newCat] }));
  };

  const deleteCategory = (catId) => {
    setState((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c.id !== catId && c.parentId !== catId),
    }));
  };

  const addSeries = ({ title, description }) => {
    const newSeries = {
      id: `ser-${Date.now()}`,
      title: title.trim(),
      slug: generateSlug(title),
      description: description?.trim() || '',
      createdBy: state.currentUserId || 'u-admin',
    };
    setState((prev) => ({ ...prev, series: [...prev.series, newSeries] }));
  };

  // Static Pages CMS
  const updateStaticPage = (slug, { title, content }) => {
    const clean = sanitizeAndEnforceSeoHtml(content);
    setState((prev) => ({
      ...prev,
      pages: prev.pages.map((pg) =>
        pg.slug === slug ? { ...pg, title, content: clean, updatedAt: new Date().toISOString() } : pg
      ),
    }));
  };

  // Site Settings & AdSense
  const updateSiteSettings = (updates) => {
    setState((prev) => ({
      ...prev,
      siteSettings: { ...prev.siteSettings, ...updates },
    }));
  };

  // Contact Messages
  const submitContactMessage = ({ name, email, subject, message }) => {
    const newMsg = {
      id: `msg-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      isRead: false,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      contactMessages: [newMsg, ...prev.contactMessages],
    }));
  };

  const toggleMessageRead = (msgId) => {
    setState((prev) => ({
      ...prev,
      contactMessages: prev.contactMessages.map((m) =>
        m.id === msgId ? { ...m, isRead: !m.isRead } : m
      ),
    }));
  };

  // Media Library
  const addMediaItem = ({ url, alt, dimensions = '1200x800', sizeKb = 68 }) => {
    const item = {
      id: `m-${Date.now()}`,
      url: url.trim(),
      alt: alt.trim() || 'Uploaded WebP image',
      format: 'WebP',
      dimensions,
      sizeKb,
    };
    setState((prev) => ({ ...prev, mediaLibrary: [item, ...prev.mediaLibrary] }));
    return item;
  };

  const deleteMediaItem = (mediaId) => {
    setState((prev) => ({
      ...prev,
      mediaLibrary: prev.mediaLibrary.filter((m) => m.id !== mediaId),
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(loadState());
  };

  return (
    <BlogContext.Provider
      value={{
        ...state,
        currentUser,
        language,
        setLanguage,
        t,
        login,
        registerWriter,
        logout,
        updateUserProfile,
        setUserStatus,
        deleteUser,
        savePost,
        moderatePost,
        deletePost,
        toggleBookmark,
        addComment,
        addCategory,
        deleteCategory,
        addSeries,
        updateStaticPage,
        updateSiteSettings,
        submitContactMessage,
        toggleMessageRead,
        addMediaItem,
        deleteMediaItem,
        resetDemoData,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
}

export function useBlog() {
  const ctx = useContext(BlogContext);
  if (!ctx) throw new Error('useBlog must be used within BlogProvider');
  return ctx;
}
