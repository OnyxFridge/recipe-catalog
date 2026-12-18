import { Ingredient } from './Ingredient';
import type { IngredientProps } from './Ingredient';
import type { CategoryId, Difficulty } from './types';

export interface RecipeProps {
  id: string;
  slug: string;
  title: string;
  description: string;
  categoryId: CategoryId;
  cuisine: string;
  difficulty: Difficulty;
  prepMinutes: number;
  cookMinutes: number;
  servings: number;
  /** Calories per serving. */
  calories: number;
  rating: number;
  emoji: string;
  /** Tailwind gradient classes used as the recipe "photo" background. */
  accent: string;
  tags: string[];
  ingredients: IngredientProps[];
  steps: string[];
  isFeatured?: boolean;
}

export class Recipe {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly categoryId: CategoryId;
  readonly cuisine: string;
  readonly difficulty: Difficulty;
  readonly prepMinutes: number;
  readonly cookMinutes: number;
  readonly servings: number;
  readonly calories: number;
  readonly rating: number;
  readonly emoji: string;
  readonly accent: string;
  readonly tags: string[];
  readonly ingredients: Ingredient[];
  readonly steps: string[];
  readonly isFeatured: boolean;

  constructor(props: RecipeProps) {
    this.id = props.id;
    this.slug = props.slug;
    this.title = props.title;
    this.description = props.description;
    this.categoryId = props.categoryId;
    this.cuisine = props.cuisine;
    this.difficulty = props.difficulty;
    this.prepMinutes = props.prepMinutes;
    this.cookMinutes = props.cookMinutes;
    this.servings = props.servings;
    this.calories = props.calories;
    this.rating = props.rating;
    this.emoji = props.emoji;
    this.accent = props.accent;
    this.tags = [...props.tags];
    this.ingredients = props.ingredients.map((item) => new Ingredient(item));
    this.steps = [...props.steps];
    this.isFeatured = props.isFeatured ?? false;
  }

  get totalMinutes(): number {
    return this.prepMinutes + this.cookMinutes;
  }

  /** Ingredients rescaled for a different number of servings. */
  scaledIngredients(servings: number): Ingredient[] {
    const factor = servings / this.servings;
    return this.ingredients.map((item) => item.scale(factor));
  }

  /** Case-insensitive match against title, description, cuisine, tags and ingredients. */
  matchesQuery(query: string): boolean {
    const needle = query.trim().toLowerCase();
    if (needle === '') return true;

    const haystack = [
      this.title,
      this.description,
      this.cuisine,
      ...this.tags,
      ...this.ingredients.map((item) => item.name),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(needle);
  }
}
