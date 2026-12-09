import type { ImageMetadata } from 'astro';

const all = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/projects/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

export function getGallery(slug: string): ImageMetadata[] {
  return Object.entries(all)
    .filter(([path]) => path.split('/').at(-2) === slug)
    .filter(([path]) => !/\/cover\.[a-z]+$/i.test(path))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, mod]) => mod.default);
}