import { content } from '../../data/content';
import type { Recipe } from '../../models/Recipe';
import { formatMinutes } from '../../utils/format';

export default function RecipeFacts({ recipe }: { recipe: Recipe }) {
  const facts = [
    { label: content.detail.facts.prep, value: formatMinutes(recipe.prepMinutes) },
    { label: content.detail.facts.cook, value: formatMinutes(recipe.cookMinutes) },
    { label: content.detail.facts.total, value: formatMinutes(recipe.totalMinutes) },
    { label: content.detail.facts.serves, value: String(recipe.servings) },
    { label: content.detail.facts.calories, value: `${recipe.calories} ${content.common.kcal}` },
  ];

  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-5">
      {facts.map((fact) => (
        <div key={fact.label} className="rounded-2xl bg-white p-4 text-center shadow-sm ring-1 ring-stone-200">
          <dt className="text-xs font-semibold uppercase tracking-wide text-stone-500">{fact.label}</dt>
          <dd className="mt-1 text-lg font-bold text-stone-900">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
