import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import FavoriteButton from '../components/recipes/FavoriteButton';
import IngredientList from '../components/recipes/IngredientList';
import RecipeFacts from '../components/recipes/RecipeFacts';
import RecipeGrid from '../components/recipes/RecipeGrid';
import ServingsStepper from '../components/recipes/ServingsStepper';
import StepList from '../components/recipes/StepList';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import ButtonLink from '../components/ui/ButtonLink';
import Container from '../components/ui/Container';
import EmptyState from '../components/ui/EmptyState';
import Rating from '../components/ui/Rating';
import { ROUTES, recipesByCategoryPath } from '../config/routes';
import { difficultyStyles } from '../config/theme';
import { content } from '../data/content';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type { Recipe } from '../models/Recipe';
import { recipeService } from '../services/recipeService';

function RecipeDetailView({ recipe }: { recipe: Recipe }) {
  useDocumentTitle(recipe.title);

  const [servings, setServings] = useState(recipe.servings);
  const ingredients = useMemo(() => recipe.scaledIngredients(servings), [recipe, servings]);
  const category = recipeService.getCategory(recipe.categoryId);
  const related = recipeService.getRelated(recipe, 3);

  return (
    <Container className="py-8 sm:py-12">
      <nav aria-label={content.detail.breadcrumbLabel} className="mb-6 text-sm text-stone-500">
        <Link to={ROUTES.recipes} className="hover:text-brand-700 hover:underline">
          {content.detail.breadcrumbRecipes}
        </Link>
        <span className="mx-2" aria-hidden="true">
          {content.icons.breadcrumbSeparator}
        </span>
        <span className="text-stone-800">{recipe.title}</span>
      </nav>

      <header className={`rounded-3xl bg-gradient-to-br ${recipe.accent} p-8 sm:p-12`}>
        <div className="grid gap-8 md:grid-cols-[auto_1fr] md:items-center">
          <div className="text-8xl sm:text-9xl" aria-hidden="true">
            {recipe.emoji}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {category && (
                <Link to={recipesByCategoryPath(category.id)}>
                  <Badge className="bg-white/80 text-stone-800 hover:bg-white">{category.name}</Badge>
                </Link>
              )}
              <Badge className={difficultyStyles[recipe.difficulty]}>{content.difficulty[recipe.difficulty]}</Badge>
              <Badge className="bg-white/80 text-stone-800">{recipe.cuisine}</Badge>
              <span className="ml-1 text-sm">
                <Rating value={recipe.rating} />
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold text-stone-900 sm:text-5xl">{recipe.title}</h1>
            <p className="mt-3 max-w-2xl text-lg text-stone-800">{recipe.description}</p>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {recipe.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-white/60 px-3 py-1 text-xs font-medium text-stone-700">
                  {content.icons.hash}
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6">
              <FavoriteButton recipeId={recipe.id} variant="full" />
            </div>
          </div>
        </div>
      </header>

      <div className="mt-8">
        <RecipeFacts recipe={recipe} />
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-3">
        <section aria-labelledby="ingredients-heading" className="lg:col-span-1">
          <h2 id="ingredients-heading" className="text-2xl font-bold text-stone-900">
            {content.detail.ingredients.title}
          </h2>

          <div className="my-4 flex flex-wrap items-center gap-3">
            <ServingsStepper value={servings} onChange={setServings} />
            {servings !== recipe.servings && (
              <Button variant="ghost" className="!px-3 !py-1.5" onClick={() => setServings(recipe.servings)}>
                {content.detail.ingredients.reset}
              </Button>
            )}
          </div>

          <IngredientList ingredients={ingredients} />
        </section>

        <section aria-labelledby="steps-heading" className="lg:col-span-2">
          <h2 id="steps-heading" className="mb-4 text-2xl font-bold text-stone-900">
            {content.detail.steps.title}
          </h2>
          <StepList steps={recipe.steps} />
        </section>
      </div>

      {related.length > 0 && (
        <section className="mt-16" aria-labelledby="related-heading">
          <h2 id="related-heading" className="mb-6 text-2xl font-bold text-stone-900">
            {content.detail.related.title}
          </h2>
          <RecipeGrid recipes={related} />
        </section>
      )}
    </Container>
  );
}

export default function RecipeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const recipe = recipeService.getBySlug(slug);

  if (!recipe) {
    return (
      <Container className="py-16">
        <EmptyState
          emoji={content.detail.notFound.emoji}
          title={content.detail.notFound.title}
          message={content.detail.notFound.message}
          action={<ButtonLink to={ROUTES.recipes}>{content.detail.notFound.action}</ButtonLink>}
        />
      </Container>
    );
  }

  // `key` resets servings and checklist state when navigating between recipes.
  return <RecipeDetailView key={recipe.id} recipe={recipe} />;
}
