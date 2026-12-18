import { Link } from 'react-router-dom';
import { difficultyStyles } from '../../config/theme';
import { recipePath } from '../../config/routes';
import { content } from '../../data/content';
import type { Recipe } from '../../models/Recipe';
import { recipeService } from '../../services/recipeService';
import { formatMinutes } from '../../utils/format';
import Badge from '../ui/Badge';
import Rating from '../ui/Rating';
import FavoriteButton from './FavoriteButton';

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  const category = recipeService.getCategory(recipe.categoryId);

  return (
    <article className="group relative overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-1 hover:shadow-lg">
      <Link
        to={recipePath(recipe.slug)}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500"
      >
        <div className={`flex h-40 items-center justify-center bg-gradient-to-br ${recipe.accent}`}>
          <span className="text-6xl transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
            {recipe.emoji}
          </span>
        </div>

        <div className="space-y-3 p-5">
          <div className="flex flex-wrap items-center gap-2">
            {category && <Badge>{category.name}</Badge>}
            <Badge className={difficultyStyles[recipe.difficulty]}>{content.difficulty[recipe.difficulty]}</Badge>
          </div>

          <h3 className="text-lg font-semibold text-stone-900">{recipe.title}</h3>
          <p className="line-clamp-2 text-sm text-stone-600">{recipe.description}</p>

          <div className="flex items-center justify-between gap-2 text-sm text-stone-500">
            <span>
              <span aria-hidden="true">{content.icons.time}</span> {formatMinutes(recipe.totalMinutes)}
            </span>
            <span>
              <span aria-hidden="true">{content.icons.calories}</span> {recipe.calories} {content.common.kcal}
            </span>
            <Rating value={recipe.rating} />
          </div>
        </div>
      </Link>

      <FavoriteButton recipeId={recipe.id} className="absolute right-3 top-3" />
    </article>
  );
}
