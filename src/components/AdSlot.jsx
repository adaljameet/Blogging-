import React from 'react';
import { useBlog } from '../context/BlogContext';

export default function AdSlot({ position = 'header', label }) {
  const { siteSettings, t } = useBlog();
  const enabled = siteSettings?.adSlotsJson?.[position];

  if (!enabled) return null;

  const slotConfig = {
    header: {
      className: 'ad-slot ad-slot-header',
      defaultLabel: t.adHeaderLabel,
    },
    inContent: {
      className: 'ad-slot ad-slot-incontent',
      defaultLabel: t.adInContentLabel,
    },
    footer: {
      className: 'ad-slot ad-slot-footer',
      defaultLabel: t.adFooterLabel,
    },
  };

  const cfg = slotConfig[position] || slotConfig.header;

  return (
    <aside className={cfg.className} aria-label={`${t.advertisement} ${position}`}>
      <span style={{ fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', fontSize: '0.7rem' }}>
        {t.advertisement}
      </span>
      <span>{label || cfg.defaultLabel}</span>
    </aside>
  );
}
