import { categories } from '../data/categories';
import { recipes } from '../data/recipes';
import type { Category } from '../models/Category';
import type { Recipe } from '../models/Recipe';
import type { CategoryId, RecipeFilters, SortKey } from '../models/types';

const sorters: Record<SortKey, (a: Recipe, b: Recipe) => number> = {
  rating: (a, b) => b.rating - a.rating,
  quickest: (a, b) => a.totalMinutes - b.totalMinutes,
  title: (a, b) => a.title.localeCompare(b.title),
};

/**
 * A tiny "repository" over the static data. Components and hooks talk to this
 * service instead of importing raw data, so swapping in a real API later only
 * changes this file.
 */
export const recipeService = {
  getAll(): Recipe[] {
    return recipes;
  },

  getBySlug(slug: string | undefined): Recipe | undefined {
    return recipes.find((recipe) => recipe.slug === slug);
  },

  getByIds(ids: string[]): Recipe[] {
    return ids
      .map((id) => recipes.find((recipe) => recipe.id === id))
      .filter((recipe): recipe is Recipe => recipe !== undefined);
  },

  getFeatured(limit = 6): Recipe[] {
    return recipes.filter((recipe) => recipe.isFeatured).slice(0, limit);
  },

  getRelated(recipe: Recipe, limit = 3): Recipe[] {
    const others = recipes.filter((item) => item.id !== recipe.id);
    const sameCategory = others.filter((item) => item.categoryId === recipe.categoryId);
    const rest = others
      .filter((item) => item.categoryId !== recipe.categoryId)
      .sort(sorters.rating);
    return [...sameCategory.sort(sorters.rating), ...rest].slice(0, limit);
  },

  getCategories(): Category[] {
    return categories;
  },

  getCategory(id: CategoryId): Category | undefined {
    return categories.find((category) => category.id === id);
  },

  countByCategory(id: CategoryId): number {
    return recipes.filter((recipe) => recipe.categoryId === id).length;
  },

  getPopularTags(limit = 5): string[] {
    const counts = new Map<string, number>();
    recipes.forEach((recipe) => {
      recipe.tags.forEach((tag) => counts.set(tag, (counts.get(tag) ?? 0) + 1));
    });
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, limit)
      .map(([tag]) => tag);
  },

  getStats(): { recipes: number; categories: number; cuisines: number } {
    return {
      recipes: recipes.length,
      categories: categories.length,
      cuisines: new Set(recipes.map((recipe) => recipe.cuisine)).size,
    };
  },

  search(filters: RecipeFilters): Recipe[] {
    const matches = recipes.filter(
      (recipe) =>
        (filters.category === 'all' || recipe.categoryId === filters.category) &&
        (filters.difficulty === 'all' || recipe.difficulty === filters.difficulty) &&
        recipe.matchesQuery(filters.query),
    );
    return [...matches].sort(sorters[filters.sort]);
  },
};
