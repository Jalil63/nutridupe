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

  return [...staticRoutes, ...glp1SpokeRoutes];
}
