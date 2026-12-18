import { inputStyles } from '../../config/theme';
import { content } from '../../data/content';
import type { Category } from '../../models/Category';
import { DIFFICULTIES, SORT_KEYS } from '../../models/types';
import type { RecipeFilters as Filters } from '../../models/types';
import Button from '../ui/Button';

interface RecipeFiltersProps {
  filters: Filters;
  categories: Category[];
  hasActiveFilters: boolean;
  onChange: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  onReset: () => void;
}

const pillClasses = (active: boolean): string =>
  `rounded-full px-4 py-1.5 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
    active
      ? 'bg-brand-600 text-white shadow-sm'
      : 'bg-white text-stone-700 ring-1 ring-stone-300 hover:bg-stone-100'
  }`;

export default function RecipeFilters({
  filters,
  categories,
  hasActiveFilters,
  onChange,
  onReset,
}: RecipeFiltersProps) {
  return (
    <div className="space-y-5 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
      <div>
        <label htmlFor="recipe-search" className="mb-1.5 block text-sm font-medium text-stone-700">
          {content.recipes.searchLabel}
        </label>
        <input
          id="recipe-search"
          type="search"
          value={filters.query}
          placeholder={content.recipes.searchPlaceholder}
          onChange={(event) => onChange('query', event.target.value)}
          className={inputStyles}
        />
      </div>

      <div>
        <span className="mb-1.5 block text-sm font-medium text-stone-700">{content.recipes.categoryLabel}</span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={filters.category === 'all'}
            onClick={() => onChange('category', 'all')}
            className={pillClasses(filters.category === 'all')}
          >
            {content.recipes.allCategories}
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={filters.category === category.id}
              onClick={() => onChange('category', category.id)}
              className={pillClasses(filters.category === category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="recipe-difficulty" className="mb-1.5 block text-sm font-medium text-stone-700">
            {content.recipes.difficultyLabel}
          </label>
          <select
            id="recipe-difficulty"
            value={filters.difficulty}
            onChange={(event) => onChange('difficulty', event.target.value as Filters['difficulty'])}
            className={inputStyles}
          >
            <option value="all">{content.recipes.allDifficulties}</option>
            {DIFFICULTIES.map((difficulty) => (
              <option key={difficulty} value={difficulty}>
                {content.difficulty[difficulty]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="recipe-sort" className="mb-1.5 block text-sm font-medium text-stone-700">
            {content.recipes.sortLabel}
          </label>
          <select
            id="recipe-sort"
            value={filters.sort}
            onChange={(event) => onChange('sort', event.target.value as Filters['sort'])}
            className={inputStyles}
          >
            {SORT_KEYS.map((key) => (
              <option key={key} value={key}>
                {content.recipes.sortOptions[key]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasActiveFilters && (
        <Button variant="ghost" onClick={onReset}>
          {content.recipes.reset}
        </Button>
      )}
    </div>
  );
}
