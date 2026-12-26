/**
 * Diensten: elk bestand in src/content/diensten/ wordt een eigen pagina onder /diensten/.
 * Foto's: bestandsnamen uit src/assets/fotos/.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const diensten = defineCollection({
  loader: glob({ base: './src/content/diensten', pattern: '**/[^_]*.md' }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(0),
    /** Tekst in de grote foto bovenaan */
    hero: z.string(),
    /** Foto bovenaan en op de kaarten */
    foto: z.string(),
    kop: z.string(),
    intro: z.string(),
    blokken: z.array(z.object({ titel: z.string(), foto: z.string(), tekst: z.array(z.string()) })).default([]),
    galerij: z.array(z.string()).default([]),
  }),
});

export const collections = { diensten };
