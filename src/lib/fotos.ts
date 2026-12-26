/** Foto's op bestandsnaam ophalen, met de alt-tekst uit src/content/fotos.json. */
import type { ImageMetadata } from 'astro';
import alts from '../content/fotos.json';

const modules = import.meta.glob<{ default: ImageMetadata }>('../assets/fotos/*.{jpg,jpeg,png,webp}', { eager: true });

export function foto(naam: string): { src: ImageMetadata; alt: string } {
  const m = modules[`../assets/fotos/${naam}`];
  if (!m) throw new Error(`Foto niet gevonden in src/assets/fotos: ${naam}`);
  return { src: m.default, alt: (alts as Record<string, string>)[naam] ?? '' };
}
