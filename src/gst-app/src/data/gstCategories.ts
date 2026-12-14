import type { GSTCategory } from '../types/gst';
import categoriesRaw from '../../data/gst-categories.json';

export const gstCategories: GSTCategory[] = categoriesRaw as GSTCategory[];

export const defaultCategory: GSTCategory = gstCategories[0];

export function getCategoryBySlug(slug: string): GSTCategory | undefined {
  if (!slug) return undefined;
  const cleanSlug = slug.toLowerCase().trim();
  return gstCategories.find(cat => cat.slug.toLowerCase() === cleanSlug);
}

export function getAllCategorySlugs(): string[] {
  return gstCategories.map(cat => cat.slug);
}

export function getRelatedCategories(currentSlug: string, count = 4): GSTCategory[] {
  const current = getCategoryBySlug(currentSlug);
  if (!current) return gstCategories.slice(0, count);

  // prioritize same categoryGroup or similar rate, then fallback
  const sameGroup = gstCategories.filter(
    c => c.slug !== current.slug && c.categoryGroup === current.categoryGroup
  );
  const others = gstCategories.filter(
    c => c.slug !== current.slug && c.categoryGroup !== current.categoryGroup
  );

  return [...sameGroup, ...others].slice(0, count);
}

export function searchCategories(query: string): GSTCategory[] {
  if (!query || query.trim() === '') return gstCategories;
  const q = query.toLowerCase().trim();
  return gstCategories.filter(cat => {
    return (
      cat.title.toLowerCase().includes(q) ||
      cat.slug.toLowerCase().includes(q) ||
      cat.categoryGroup.toLowerCase().includes(q) ||
      cat.examples.some(ex => ex.toLowerCase().includes(q)) ||
      cat.hsnCodeList.some(h => h.code.includes(q) || h.description.toLowerCase().includes(q))
    );
  });
}
