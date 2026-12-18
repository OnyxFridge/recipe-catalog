import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { recipeService } from '../services/recipeService';
import { DEFAULT_FILTERS, DIFFICULTIES, SORT_KEYS } from '../models/types';
import type { CategoryId, Difficulty, RecipeFilters, SortKey } from '../models/types';

const PARAM_NAMES: Record<keyof RecipeFilters, string> = {
  query: 'q',
  category: 'category',
  difficulty: 'difficulty',
  sort: 'sort',
};

const isCategoryId = (value: string | null): value is CategoryId =>
  value !== null && recipeService.getCategories().some((category) => category.id === value);

const isDifficulty = (value: string | null): value is Difficulty =>
  value !== null && (DIFFICULTIES as string[]).includes(value);

const isSortKey = (value: string | null): value is SortKey =>
  value !== null && (SORT_KEYS as string[]).includes(value);

/**
 * Keeps the recipe filters in the URL (?q=...&category=...) so searches can be
 * shared, bookmarked and triggered from other pages.
 */
export function useRecipeFilters() {
  const [params, setParams] = useSearchParams();

  const filters = useMemo<RecipeFilters>(() => {
    const category = params.get('category');
    const difficulty = params.get('difficulty');
    const sort = params.get('sort');

    return {
      query: params.get('q') ?? DEFAULT_FILTERS.query,
      category: isCategoryId(category) ? category : DEFAULT_FILTERS.category,
      difficulty: isDifficulty(difficulty) ? difficulty : DEFAULT_FILTERS.difficulty,
      sort: isSortKey(sort) ? sort : DEFAULT_FILTERS.sort,
    };
  }, [params]);

  const setFilter = useCallback(
    <K extends keyof RecipeFilters>(key: K, value: RecipeFilters[K]) => {
      setParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          if (value === DEFAULT_FILTERS[key]) {
            next.delete(PARAM_NAMES[key]);
          } else {
            next.set(PARAM_NAMES[key], String(value));
          }
          return next;
        },
        { replace: true },
      );
    },
    [setParams],
  );

  const resetFilters = useCallback(() => {
    setParams({}, { replace: true });
  }, [setParams]);

  const results = useMemo(() => recipeService.search(filters), [filters]);

  const hasActiveFilters =
    filters.query !== DEFAULT_FILTERS.query ||
    filters.category !== DEFAULT_FILTERS.category ||
    filters.difficulty !== DEFAULT_FILTERS.difficulty ||
    filters.sort !== DEFAULT_FILTERS.sort;

  return { filters, results, setFilter, resetFilters, hasActiveFilters };
}
