import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { BlogProvider } from './context/BlogContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import BlogDetailPage from './pages/BlogDetailPage';
import CategoryPage from './pages/CategoryPage';
import AuthorPage from './pages/AuthorPage';
import SearchPage from './pages/SearchPage';
import ContactPage from './pages/ContactPage';
import StaticCmsPage from './pages/StaticCmsPage';
import WriterPanelPage from './pages/WriterPanelPage';
import AdminPanelPage from './pages/AdminPanelPage';
import SeoFilesPage from './pages/SeoFilesPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BlogProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/author/:username" element={<AuthorPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/about" element={<StaticCmsPage slug="about" />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<StaticCmsPage slug="privacy-policy" />} />
            <Route path="/terms" element={<StaticCmsPage slug="terms" />} />
            <Route path="/disclaimer" element={<StaticCmsPage slug="disclaimer" />} />
            <Route path="/writer" element={<WriterPanelPage />} />
            <Route path="/admin" element={<AdminPanelPage />} />
            <Route path="/sitemap.xml" element={<SeoFilesPage type="sitemap" />} />
            <Route path="/robots.txt" element={<SeoFilesPage type="robots" />} />
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </BlogProvider>
  );
}
