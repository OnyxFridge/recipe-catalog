import { Category } from '../models/Category';
import type { CategoryProps } from '../models/Category';

const categorySeed: CategoryProps[] = [
  {
    id: 'breakfast',
    name: 'Breakfast',
    description: 'Start the day with something bright and satisfying.',
    emoji: '🥞',
    accent: 'from-yellow-100 to-amber-200',
  },
  {
    id: 'mains',
    name: 'Main Dishes',
    description: 'Hearty plates for lunch, dinner and everything between.',
    emoji: '🍗',
    accent: 'from-orange-100 to-rose-200',
  },
  {
    id: 'soups',
    name: 'Soups',
    description: 'Warm bowls that taste like home.',
    emoji: '🍲',
    accent: 'from-red-100 to-orange-200',
  },
  {
    id: 'salads',
    name: 'Salads',
    description: 'Fresh, crunchy and ready in minutes.',
    emoji: '🥗',
    accent: 'from-lime-100 to-emerald-200',
  },
  {
    id: 'desserts',
    name: 'Desserts',
    description: 'Sweet endings, from silky custards to molten chocolate.',
    emoji: '🍮',
    accent: 'from-pink-100 to-fuchsia-200',
  },
];

export const categories: Category[] = categorySeed.map((item) => new Category(item));
