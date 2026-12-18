import type { CategoryId } from '../models/types';

export const ROUTES = {
  home: '/',
  recipes: '/recipes',
  recipeDetail: '/recipes/:slug',
  categories: '/categories',
  favorites: '/favorites',
  about: '/about',
} as const;

export const recipePath = (slug: string): string => `/recipes/${slug}`;

export const recipesByCategoryPath = (categoryId: CategoryId): string =>
  `${ROUTES.recipes}?category=${categoryId}`;

export const recipeSearchPath = (query: string): string =>
  query.trim() === '' ? ROUTES.recipes : `${ROUTES.recipes}?q=${encodeURIComponent(query.trim())}`;
