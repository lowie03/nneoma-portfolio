import type { ImageMetadata } from 'astro';

const LABELS: Record<string, string> = {
  'social-media': 'Social media',
  'flyers-events': 'Flyers & events',
  campaigns: 'Campaigns',
};

const CLIENTS: Record<string, string> = {
  tedx: 'TEDxVeritasUni',
  kcshotit: 'KCShotIt',
  'just-foods': 'Just Foods',
  chivictglobal: 'ChivictGlobal',
};

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/scrapbook/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export type ScrapItem = { image: ImageMetadata; category: string; client: string; caption: string };
type Base = Omit<ScrapItem, 'image'>;

export function describe(path: string): Base {
  const [folder, file] = path.split('/').slice(-2);
  const base = file.replace(/\.[^.]+$/, '').toLowerCase();
  // Unrenamed files (WhatsApp, camera names, no dashes) get no caption instead of a messy one
  const unnamed = /^(whatsapp|img|image|screenshot|dsc|photo)\b/.test(base) || !base.includes('-') || base.includes(' ');
  if (unnamed) return { category: folder, client: '', caption: '' };
  const slug = Object.keys(CLIENTS).find((k) => base.startsWith(k + '-')) ?? base.split('-')[0];
  return {
    category: folder,
    client: CLIENTS[slug] ?? cap(slug),
    caption: base.slice(slug.length + 1).split('-').map(cap).join(' '),
  };
}

export const scrapbook: ScrapItem[] = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, mod]) => ({ image: mod.default, ...describe(path) }));

export const categories = [...new Set(scrapbook.map((s) => s.category))].map((slug) => ({
  slug,
  label: LABELS[slug] ?? cap(slug.replace(/-/g, ' ')),
}));