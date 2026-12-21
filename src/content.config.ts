import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/products' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    nameEn: z.string().optional(),
    brand: z.string().optional(),
    code: z.string().optional(),
    draft: z.boolean().default(false),
    category: z.string(),
    price: z.string().optional(),
    summary: z.string().optional(),
    descriptionImage: image().optional(),
    available: z.boolean().default(true),
    image: image().optional(),
    gallery: z.array(z.object({ image: image(), label: z.string(), available: z.boolean().default(true) })).optional(),
    originalPrice: z.string().optional(),
    colors: z.array(z.object({ name: z.string(), hex: z.string().regex(/^#[0-9a-fA-F]{6}$/), available: z.boolean().default(true), image: image().optional(), modelImage: image().optional(), description: z.string().optional(), descriptionTitle: z.string().optional() })).optional(),
  }),
});
const categories = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/categories' }),
  schema: ({ image }) => z.object({
    name: z.string(),
    nameFa: z.string(),
    image: image(),
    banner: image().optional(),
    order: z.number(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { products, categories };
