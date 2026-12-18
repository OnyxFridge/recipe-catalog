import { useState } from 'react';
import { content } from '../../data/content';
import type { Ingredient } from '../../models/Ingredient';
import { formatQuantity } from '../../utils/format';

export default function IngredientList({ ingredients }: { ingredients: Ingredient[] }) {
  const [checked, setChecked] = useState<Set<number>>(new Set());

  const toggle = (index: number) => {
    setChecked((previous) => {
      const next = new Set(previous);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <div>
      <p className="mb-3 text-sm text-stone-500">
        {content.detail.ingredients.progress(checked.size, ingredients.length)}
      </p>
      <ul className="divide-y divide-stone-200 rounded-2xl bg-white shadow-sm ring-1 ring-stone-200">
        {ingredients.map((ingredient, index) => {
          const isChecked = checked.has(index);
          return (
            <li key={ingredient.name}>
              <label className="flex cursor-pointer items-start gap-3 px-4 py-3 hover:bg-stone-50">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggle(index)}
                  className="mt-1 h-4 w-4 rounded border-stone-300 text-brand-600 focus:ring-brand-500"
                />
                <span className={isChecked ? 'text-stone-400 line-through' : 'text-stone-800'}>
                  {ingredient.hasQuantity && (
                    <span className="font-semibold">{formatQuantity(ingredient.quantity)} </span>
                  )}
                  {ingredient.unit !== '' && <span>{ingredient.unit} </span>}
                  {ingredient.name}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
