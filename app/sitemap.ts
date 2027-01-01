import type { MetadataRoute } from 'next';
import { supabase } from '@/lib/supabase';
import { getAllBenchmarks, getCategories } from '@/lib/data';

const BASE_URL = 'https://www.nutridupe.com';

const GLP1_SPOKES = [
  'protein-powders',
  'shakes',
  'fiber',
  'electrolytes',
  'micronutrients',
] as const;

const TRUST_AND_UTILITY_ROUTES = [
  '/about',
  '/disclosure',
  '/contact',
  '/privacy',
  '/terms',
  '/research-guides',
  '/research-methodology',
  '/author',
] as const;

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const spokeLastMod = new Map<string, Date>();
  let categorySlugs: string[] = [];
  let compareSlugs: string[] = [];

  try {
    const [{ data, error }, categories, benchmarks] = await Promise.all([
      supabase
        .from('glp1_skus')
        .select('category, updated_at, price_checked_at')
        .eq('is_active', true),
      getCategories().catch(() => []),
      getAllBenchmarks().catch(() => []),
    ]);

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

    categorySlugs = categories
      .map((c) => c.slug)
      .filter((slug) => Boolean(slug) && slug !== 'glp-1-natural-companions');

    compareSlugs = benchmarks
      .map((b) => b.slug)
      .filter((slug): slug is string => Boolean(slug));
  } catch (err) {
    console.warn('Sitemap fallback:', err);
  }

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: 'daily', priority: 1.0 },
    { url: `${BASE_URL}/compare`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/compare-formulas`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/categories`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/glp-1`, changeFrequency: 'weekly', priority: 0.9 },
  ];

  const glp1SpokeRoutes: MetadataRoute.Sitemap = GLP1_SPOKES.map((spoke) => {
    const lastModified = spokeLastMod.get(spoke);
    return {
      url: `${BASE_URL}/glp-1/${spoke}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: 'weekly',
      priority: 0.85,
    };
  });

  const categoryRoutes: MetadataRoute.Sitemap = categorySlugs.map((slug) => ({
    url: `${BASE_URL}/category/${slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const compareRoutes: MetadataRoute.Sitemap = compareSlugs.map((slug) => ({
    url: `${BASE_URL}/compare/${slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const utilityRoutes: MetadataRoute.Sitemap = TRUST_AND_UTILITY_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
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
