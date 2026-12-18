import React, { useEffect, useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { updatePageSeo } from '../utils/seo';

export default function ContactPage() {
  const { siteSettings, submitContactMessage, t } = useBlog();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', captcha: '' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const [challenge] = useState(() => {
    const a = Math.floor(2 + Math.random() * 7);
    const b = Math.floor(2 + Math.random() * 7);
    return { a, b, answer: String(a + b) };
  });

  useEffect(() => {
    updatePageSeo({
      title: `${t.contactUs} | ${siteSettings.siteName}`,
      description: t.contactDesc,
      canonicalPath: '/contact',
    });
  }, [siteSettings, t]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (form.captcha.trim() !== challenge.answer) {
      setError('CAPTCHA error.');
      return;
    }
    submitContactMessage({
      name: form.name,
      email: form.email,
      subject: form.subject,
      message: form.message,
    });
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '', captcha: '' });
  };

  return (
    <div className="container" style={{ maxWidth: 940, paddingBottom: '3rem' }}>
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card" style={{ padding: '2rem' }}>
          <h1 style={{ margin: '0 0 0.5rem', fontSize: '1.85rem' }}>{t.contactUs}</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>{t.contactDesc}</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span className="badge badge-primary" style={{ padding: '0.6rem' }}>
                <Mail size={18} />
              </span>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t.officialEmail}</div>
                <strong>{siteSettings.officialEmail}</strong>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span className="badge badge-primary" style={{ padding: '0.6rem' }}>
                <MapPin size={18} />
              </span>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t.editorialOffice}</div>
                <strong>{siteSettings.location}</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: '2rem' }}>
          {sent ? (
            <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
              <CheckCircle2 size={42} color="var(--success)" style={{ margin: '0 auto 0.75rem' }} />
              <h2 style={{ margin: '0 0 0.4rem' }}>{t.messageReceived}</h2>
              <p style={{ color: 'var(--text-muted)' }}>{t.messageReceivedDesc}</p>
              <button type="button" onClick={() => setSent(false)} className="btn btn-outline btn-sm">
                {t.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h2 style={{ margin: '0 0 1rem', fontSize: '1.3rem' }}>{t.sendMessage}</h2>
              {error && (
                <div className="badge badge-danger" style={{ width: '100%', padding: '0.6rem', borderRadius: 8, marginBottom: '1rem' }}>
                  {error}
                </div>
              )}
              <div className="form-group">
                <label className="form-label">{t.yourName}</label>
                <input
                  type="text"
                  required
                  className="form-control"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">{t.emailAddress}</label>
                <input
                  type="email"
                  required
                  className="form-control"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">{t.subject}</label>
                <input
                  type="text"
                  required
                  className="form-control"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">{t.messageLabel}</label>
                <textarea
                  rows={4}
                  required
                  className="form-control"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">
                  CAPTCHA: {challenge.a} + {challenge.b} = ?
                </label>
                <input
                  type="text"
                  required
                  className="form-control"
                  value={form.captcha}
                  onChange={(e) => setForm({ ...form, captcha: e.target.value })}
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <Send size={15} /> {t.submitMessage}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
