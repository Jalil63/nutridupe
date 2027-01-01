import { supabase } from '@/lib/supabase';

export type Glp1Category =
  | 'protein-powders'
  | 'shakes'
  | 'fiber'
  | 'electrolytes'
  | 'micronutrients';

export type Glp1Retailer = 'amazon' | 'iherb' | 'brand_direct' | 'other';

export interface Glp1Nutrients {
  calories?: number;
  protein_g?: number;
  fiber_g?: number;
  added_sugar_g?: number;
  sodium_mg?: number;
  potassium_mg?: number;
  magnesium_mg?: number;
  vitamin_d3_mcg?: number;
  b12_mcg?: number;
  iron_mg?: number;
  sweetener?: string;
  base_type?: string;
  fiber_source?: string;
  fiber_type?: string;
  focus?: string;
}

export interface Glp1Sku {
  id: string;
  slug: string;
  category: Glp1Category;
  brand: string;
  product_name: string;
  variant_label: string | null;
  format: string | null;
  serving_unit: string;
  serving_grams: number | null;
  servings_per_container: number;
  retail_price_usd: number;
  price_checked_at: string | null;
  retailer: Glp1Retailer | null;
  affiliate_url: string | null;
  nutrients: Glp1Nutrients;
  testing_claim: string | null;
  cgmp_status: boolean;
}

export function formatRetailerLabel(retailer: Glp1Retailer | null | undefined): string | null {
  switch (retailer) {
    case 'amazon':
      return 'Amazon';
    case 'iherb':
      return 'iHerb';
    case 'brand_direct':
      return 'Official Store';
    case 'other':
      return 'Retailer';
    default:
      return null;
  }
}

export async function getGlp1SkusByCategory(category: Glp1Category): Promise<Glp1Sku[]> {
  const { data, error } = await supabase
    .from('glp1_skus')
    .select('*')
    .eq('category', category)
    .eq('is_active', true);

  if (error) {
    console.error(`Error fetching glp1_skus (${category}):`, error);
    return [];
  }

  return (data ?? []) as Glp1Sku[];
}

export function calcCostPerServing(price: number, servings: number): number {
  return servings > 0 ? price / servings : 0;
}

export function calcProteinPer100Kcal(proteinG = 0, calories = 0): number {
  return calories > 0 ? (proteinG / calories) * 100 : 0;
}

export function calcCostPer25gProtein(costPerServing: number, proteinG = 0): number {
  return proteinG > 0 ? (costPerServing / proteinG) * 25 : 0;
}

export function calcCostPer5gFiber(costPerServing: number, fiberG = 0): number {
  return fiberG > 0 ? (costPerServing / fiberG) * 5 : 0;
}
