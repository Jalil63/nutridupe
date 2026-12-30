import type { MetadataRoute } from 'next';
import { supabase } from '@/lib/supabase';

const BASE_URL = 'https://www.nutridupe.com';

const GLP1_SPOKES = [
  'protein-powders',
  'shakes',
  'fiber',
  'electrolytes',
  'micronutrients',
] as const;

// Replace these with your exact live /category/* slugs (exclude glp-1-natural-companions)
const CATEGORY_SLUGS: string[] = [
  // 'creatine',
  // 'protein',
  // 'synbiotics',
];

// Replace these with your exact live /compare/* slugs
const COMPARE_SLUGS: string[] = [
  'thorne-creatine-monohydrate',
  'seed-ds-01-daily-synbiotic',
];

const TRUST_AND_UTILITY_ROUTES = [
  '/about',
  '/disclosure',
  '/contact',
  '/research-methodology',
  '/author',
] as const;

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const spokeLastMod = new Map<string, Date>();

  try {
    const { data, error } = await supabase
      .from('glp1_skus')
      .select('category, updated_at, price_checked_at')
      .eq('is_active', true);

    if (!error && data) {
      for (const row of data) {
        const ts = row.price_checked_at || row.updated_at;
        if (!ts) continue;
        const d = new Date(ts);
        const prev = spokeLastMod.get(row.category);
        if (!prev || d > prev) {
          spokeLastMod.set(row.category, d);
        }
      }
    }
  } catch (err) {
    console.warn('Sitemap fallback for glp1_skus:', err);
  }

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${BASE_URL}/compare`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/glp-1`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
  ];

  const glp1SpokeRoutes: MetadataRoute.Sitemap = GLP1_SPOKES.map((spoke) => ({
    url: `${BASE_URL}/glp-1/${spoke}`,
    lastModified: spokeLastMod.get(spoke) ?? now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = CATEGORY_SLUGS.map((slug) => ({
    url: `${BASE_URL}/category/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const compareRoutes: MetadataRoute.Sitemap = COMPARE_SLUGS.map((slug) => ({
    url: `${BASE_URL}/compare/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const utilityRoutes: MetadataRoute.Sitemap = TRUST_AND_UTILITY_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.5,
  }));

  return [
    ...staticRoutes,
    ...glp1SpokeRoutes,
    ...categoryRoutes,
    ...compareRoutes,
    ...utilityRoutes,
  ];
}
