import RecipeFilters from '../components/recipes/RecipeFilters';
import RecipeGrid from '../components/recipes/RecipeGrid';
import Button from '../components/ui/Button';
import Container from '../components/ui/Container';
import EmptyState from '../components/ui/EmptyState';
import { content } from '../data/content';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useRecipeFilters } from '../hooks/useRecipeFilters';
import { recipeService } from '../services/recipeService';

export default function RecipesPage() {
  useDocumentTitle(content.recipes.title);

  const { filters, results, setFilter, resetFilters, hasActiveFilters } = useRecipeFilters();

  return (
    <Container className="py-10 sm:py-14">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 sm:text-4xl">{content.recipes.title}</h1>
        <p className="mt-2 text-stone-600">{content.recipes.subtitle}</p>
      </header>

      <RecipeFilters
        filters={filters}
        categories={recipeService.getCategories()}
        hasActiveFilters={hasActiveFilters}
        onChange={setFilter}
        onReset={resetFilters}
      />

      <p className="mb-6 mt-8 text-sm font-medium text-stone-500" aria-live="polite">
        {content.recipes.resultCount(results.length)}
      </p>

      {results.length > 0 ? (
        <RecipeGrid recipes={results} />
      ) : (
        <EmptyState
          emoji={content.recipes.empty.emoji}
          title={content.recipes.empty.title}
          message={content.recipes.empty.message}
          action={<Button onClick={resetFilters}>{content.recipes.empty.action}</Button>}
        />
      )}
    </Container>
  );
}
