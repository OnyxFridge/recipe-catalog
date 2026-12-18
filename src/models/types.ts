export type Difficulty = 'easy' | 'medium' | 'hard';

export type CategoryId = 'breakfast' | 'mains' | 'soups' | 'salads' | 'desserts';

export type SortKey = 'rating' | 'quickest' | 'title';

export interface RecipeFilters {
  query: string;
  category: CategoryId | 'all';
  difficulty: Difficulty | 'all';
  sort: SortKey;
}

export const DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'hard'];

export const SORT_KEYS: SortKey[] = ['rating', 'quickest', 'title'];

export const DEFAULT_FILTERS: RecipeFilters = {
  query: '',
  category: 'all',
  difficulty: 'all',
  sort: 'rating',
};
