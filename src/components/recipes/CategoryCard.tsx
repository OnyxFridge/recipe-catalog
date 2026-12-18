import { Link } from 'react-router-dom';
import { recipesByCategoryPath } from '../../config/routes';
import { content } from '../../data/content';
import type { Category } from '../../models/Category';

interface CategoryCardProps {
  category: Category;
  recipeCount: number;
}

export default function CategoryCard({ category, recipeCount }: CategoryCardProps) {
  return (
    <Link
      to={recipesByCategoryPath(category.id)}
      className={`group flex flex-col justify-between rounded-2xl bg-gradient-to-br ${category.accent} p-6 shadow-sm ring-1 ring-stone-200/60 transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500`}
    >
      <span className="text-5xl transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
        {category.emoji}
      </span>
      <div className="mt-6">
        <h3 className="text-xl font-bold text-stone-900">{category.name}</h3>
        <p className="mt-1 text-sm text-stone-700">{category.description}</p>
        <p className="mt-3 text-sm font-semibold text-stone-900">
          {content.categories.recipeCount(recipeCount)} {content.icons.arrowRight}
        </p>
      </div>
    </Link>
  );
}
