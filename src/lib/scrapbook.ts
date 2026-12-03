import type { ImageMetadata } from 'astro';

// Folder name → filter label. Unknown folders still work (fallback below).
const LABELS: Record<string, string> = {
  'social-media': 'Social media',
  'flyers-events': 'Flyers & events',
  campaigns: 'Campaigns',
};

// Filename start → proper client name. Add any client whose name
// needs special casing or has more than one word.
const CLIENTS: Record<string, string> = {
  tedx: 'TEDxVeritasUni',
  kcshotit: 'KCShotIt',
  'just-foods': 'Just Foods',
};

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/scrapbook/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export type ScrapItem = { image: ImageMetadata; category: string; client: string; caption: string };

export const scrapbook: ScrapItem[] = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, mod]) => {
    const [folder, file] = path.split('/').slice(-2);        // "social-media", "zylag-welcome-november.jpg"
    const base = file.replace(/\.[^.]+$/, '').toLowerCase();  // "zylag-welcome-november"
    // Unrenamed files (WhatsApp, camera names, no dashes) get no caption instead of a messy one
    const unnamed = /^(whatsapp|img|image|screenshot|dsc|photo)\b/.test(base) || !base.includes('-') || base.includes(' ');
    if (unnamed) return { image: mod.default, category: folder, client: '', caption: '' };
    const slug = Object.keys(CLIENTS).find((k) => base.startsWith(k + '-')) ?? base.split('-')[0];
    return {
      image: mod.default,
      category: folder,
      client: CLIENTS[slug] ?? cap(slug),                            // "Zylag"
      caption: base.slice(slug.length + 1).split('-').map(cap).join(' '), // "Welcome November"
    };
  });

export const categories = [...new Set(scrapbook.map((s) => s.category))].map((slug) => ({
  slug,
  label: LABELS[slug] ?? cap(slug.replace(/-/g, ' ')),
}));