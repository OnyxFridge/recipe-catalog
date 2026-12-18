import RecipeGrid from '../components/recipes/RecipeGrid';
import Button from '../components/ui/Button';
import ButtonLink from '../components/ui/ButtonLink';
import Container from '../components/ui/Container';
import EmptyState from '../components/ui/EmptyState';
import { ROUTES } from '../config/routes';
import { useFavorites } from '../context/FavoritesContext';
import { content } from '../data/content';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { recipeService } from '../services/recipeService';

export default function FavoritesPage() {
  useDocumentTitle(content.favorites.title);

  const { favoriteIds, clearFavorites } = useFavorites();
  const recipes = recipeService.getByIds(favoriteIds);

  return (
    <Container className="py-10 sm:py-14">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-stone-900 sm:text-4xl">{content.favorites.title}</h1>
          <p className="mt-2 text-stone-600">{content.favorites.subtitle}</p>
        </div>
        {recipes.length > 0 && (
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-stone-500">{content.favorites.count(recipes.length)}</span>
            <Button variant="secondary" onClick={clearFavorites}>
              {content.favorites.clear}
            </Button>
          </div>
        )}
      </header>

      {recipes.length > 0 ? (
        <RecipeGrid recipes={recipes} />
      ) : (
        <EmptyState
          emoji={content.favorites.empty.emoji}
          title={content.favorites.empty.title}
          message={content.favorites.empty.message}
          action={<ButtonLink to={ROUTES.recipes}>{content.favorites.empty.action}</ButtonLink>}
        />
      )}
    </Container>
  );
}
