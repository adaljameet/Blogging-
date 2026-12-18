import React, { useEffect } from 'react';
import { Download } from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { buildSitemapXml, updatePageSeo } from '../utils/seo';

export default function SeoFilesPage({ type = 'sitemap' }) {
  const { posts, categories, siteSettings, t } = useBlog();

  const content =
    type === 'sitemap'
      ? buildSitemapXml(posts, categories, window.location.origin)
      : `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /writer\n\nSitemap: ${window.location.origin}/sitemap.xml\n\n# AdSense Verification\n# ${siteSettings.adsTxtContent}`;

  const filename = type === 'sitemap' ? 'sitemap.xml' : 'robots.txt';

  useEffect(() => {
    updatePageSeo({
      title: `${filename} | ${t.siteName}`,
      description: t.seoAutoUpdates,
      canonicalPath: `/${filename}`,
    });
  }, [filename, t]);

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container" style={{ maxWidth: 880, paddingBottom: '3rem' }}>
      <div className="card" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '1.5rem' }}>/{filename}</h1>
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              {t.seoAutoUpdates}
            </p>
          </div>
          <button type="button" onClick={handleDownload} className="btn btn-primary btn-sm">
            <Download size={15} /> {t.download} {filename}
          </button>
        </div>

        <pre
          style={{
            background: '#0f172a',
            color: '#e2e8f0',
            padding: '1.25rem',
            borderRadius: 8,
            overflowX: 'auto',
            fontSize: '0.85rem',
            lineHeight: 1.55,
          }}
        >
          {content}
        </pre>
      </div>
    </div>
  );
}
