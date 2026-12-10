import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lang = z.enum(['tr', 'en']);
// öbür dildeki aynı içeriğin kimliği (dosya adı), adları dil önekinden farklıysa: dil düğmesi oraya gider
const translation = z.string().optional();

// Yayınlar / Makaleler
const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    venue: z.string().optional(),        // dergi / konferans
    year: z.number().optional(),         // değerlendirmedeki çalışmada boş kalabilir
    type: z.enum(['journal', 'conference', 'thesis', 'preprint', 'other']).default('other'),
    status: z.enum(['published', 'review']).default('published'), // review: hakem değerlendirmesinde
    note: z.object({ tr: z.string(), en: z.string() }).optional(), // durum notu (iki dilde)
    pdf: z.string().optional(),          // PDF linki
    doi: z.string().optional(),
    url: z.string().optional(),          // yayın sayfası
    abstract: z.string().optional(),
  }),
});

// Ders Materyalleri (verilen dersler)
const courses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/courses' }),
  schema: z.object({
    lang,
    title: z.string(),
    term: z.string().optional(),         // örn. "2025 Güz"
    level: z.enum(['lisans', 'yuksek-lisans', 'doktora']).optional(),
    summary: z.string().optional(),
    order: z.number().default(0),
    translation,
  }),
});

// Çalışma notları / uygulamalar (adres: /phd)
const phd = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/phd' }),
  schema: z.object({
    lang,
    title: z.string(),
    course: z.string().optional(),       // ilgili ders adı
    topic: z.string().optional(),
    summary: z.string().optional(),
    date: z.coerce.date().optional(),
    order: z.number().default(0),
    translation,
  }),
});

// Blog / Yazılar
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    lang,
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    translation,
  }),
});

export const collections = { publications, courses, phd, blog };
