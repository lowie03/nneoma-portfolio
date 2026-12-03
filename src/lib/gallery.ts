import type { ImageMetadata } from 'astro';

// Grab every image inside src/assets/projects/<slug>/ at build time
const all = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/projects/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

export function getGallery(slug: string): ImageMetadata[] {
  return Object.entries(all)
    .filter(([path]) => path.split('/').at(-2) === slug)          // only this project's folder
    .filter(([path]) => !/\/cover\.[a-z]+$/i.test(path))           // skip the cover
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true })) // 01, 02, 10 in order
    .map(([, mod]) => mod.default);
}