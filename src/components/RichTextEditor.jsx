import React, { useRef, useState } from 'react';
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  Heading4,
  List,
  ListOrdered,
  Quote,
  Table,
  Link as LinkIcon,
  Image as ImageIcon,
  Sparkles,
  Code,
  AlertCircle,
} from 'lucide-react';
import { sanitizeAndEnforceSeoHtml } from '../utils/seo';
import { useBlog } from '../context/BlogContext';

export default function RichTextEditor({ value, onChange }) {
  const { t } = useBlog();
  const editorRef = useRef(null);
  const [showHtml, setShowHtml] = useState(false);

  const exec = (command, arg = null) => {
    if (showHtml) return;
    editorRef.current?.focus();
    document.execCommand(command, false, arg);
    syncUp();
  };

  const syncUp = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const insertHtml = (html) => {
    if (showHtml) return;
    editorRef.current?.focus();
    document.execCommand('insertHTML', false, html);
    syncUp();
  };

  const handleAddLink = () => {
    const url = window.prompt('Enter URL (https://...):', 'https://');
    if (!url) return;
    const text = window.getSelection()?.toString() || url;
    const isExternal = /^https?:\/\//i.test(url);
    const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    insertHtml(`<a href="${url}"${attrs}>${text}</a>`);
  };

  const handleAddImage = () => {
    const url = window.prompt('Enter WebP/Image URL:', 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80');
    if (!url) return;
    const alt = window.prompt('Required Alt Text (for SEO & Accessibility):', 'Descriptive image alt text');
    if (!alt) {
      window.alert('Alt Text is required on upload.');
      return;
    }
    const caption = window.prompt('Optional Image Caption:', '');
    insertHtml(
      `<figure><img src="${url}" alt="${alt}" loading="lazy" width="800" height="450" />${
        caption ? `<figcaption>${caption}</figcaption>` : ''
      }</figure><p></p>`
    );
  };

  const handleInsertTable = () => {
    insertHtml(
      `<table><thead><tr><th>Feature</th><th>Option A</th><th>Option B</th></tr></thead><tbody><tr><td>Detail 1</td><td>Value</td><td>Value</td></tr><tr><td>Detail 2</td><td>Value</td><td>Value</td></tr></tbody></table><p></p>`
    );
  };

  const handleInsertCallout = () => {
    insertHtml(
      `<div data-callout="true" class="callout-box"><strong>Key Takeaway:</strong> Write your highlight note here.</div><p></p>`
    );
  };

  const handlePaste = (e) => {
    const html = e.clipboardData?.getData('text/html');
    if (html) {
      e.preventDefault();
      const cleaned = sanitizeAndEnforceSeoHtml(html);
      insertHtml(cleaned);
    }
  };

  const handleCleanNow = () => {
    const cleaned = sanitizeAndEnforceSeoHtml(value);
    onChange(cleaned);
    if (editorRef.current && !showHtml) {
      editorRef.current.innerHTML = cleaned;
    }
  };

  return (
    <div style={{ border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden', background: 'var(--surface)' }}>
      {/* Toolbar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.3rem',
          padding: '0.55rem',
          background: 'var(--surface-muted)',
          borderBottom: '1px solid var(--border)',
          alignItems: 'center',
        }}
      >
        <span className="badge badge-neutral" title="H1 is reserved for the Main Blog Title">
          {t.h1Locked}
        </span>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => exec('formatBlock', '<h2>')} title="Heading 2">
          <Heading2 size={14} />
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => exec('formatBlock', '<h3>')} title="Heading 3">
          <Heading3 size={14} />
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => exec('formatBlock', '<h4>')} title="Heading 4">
          <Heading4 size={14} />
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => exec('formatBlock', '<p>')} title="Paragraph">
          P
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => exec('bold')} title="Bold">
          <Bold size={14} />
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => exec('italic')} title="Italic">
          <Italic size={14} />
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => exec('insertUnorderedList')} title="Bullet List">
          <List size={14} />
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => exec('insertOrderedList')} title="Numbered List">
          <ListOrdered size={14} />
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => exec('formatBlock', '<blockquote>')} title="Quote Box">
          <Quote size={14} />
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={handleInsertCallout} title={t.calloutBtn}>
          <AlertCircle size={14} /> {t.calloutBtn}
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={handleInsertTable} title={t.tableBtn}>
          <Table size={14} /> {t.tableBtn}
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={handleAddLink} title="Insert Link">
          <LinkIcon size={14} />
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={handleAddImage} title="Insert Image with Alt & Caption">
          <ImageIcon size={14} />
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={handleCleanNow} title={t.sanitizeBtn}>
          <Sparkles size={14} /> {t.sanitizeBtn}
        </button>
        <button
          type="button"
          className={`btn btn-sm ${showHtml ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setShowHtml((v) => !v)}
          style={{ marginLeft: 'auto' }}
        >
          <Code size={14} /> {showHtml ? t.visualEditor : t.seoHtml}
        </button>
      </div>

      {showHtml ? (
        <textarea
          rows={14}
          className="form-control"
          style={{ border: 'none', borderRadius: 0, fontFamily: 'monospace', fontSize: '0.86rem' }}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={syncUp}
          onPaste={handlePaste}
          dangerouslySetInnerHTML={{ __html: value }}
          className="article-body"
          style={{
            minHeight: 300,
            padding: '1.1rem',
            outline: 'none',
          }}
        />
      )}
    </div>
  );
}
