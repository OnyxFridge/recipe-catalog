import { ROUTES } from '../config/routes';

const BRAND_NAME = 'Savory & Sweet';

/**
 * Every piece of user-facing text lives here so components never hardcode copy.
 * Swap or translate this file to change the language of the whole app.
 */
export const content = {
  brand: {
    name: BRAND_NAME,
    tagline: 'Cook something wonderful tonight.',
    logoEmoji: '🍲',
    documentTitle: (page?: string): string => (page ? `${page} | ${BRAND_NAME}` : BRAND_NAME),
  },

  icons: {
    time: '⏱',
    calories: '🔥',
    servings: '🍽',
    star: '★',
    heart: '♥',
    heartOutline: '♡',
    check: '✓',
    search: '🔍',
    arrowRight: '→',
    breadcrumbSeparator: '/',
    minus: '−',
    plus: '+',
    hash: '#',
  },

  common: {
    minuteShort: 'min',
    hourShort: 'h',
    kcal: 'kcal',
    ratingLabel: (value: number): string => `Rated ${value.toFixed(1)} out of 5`,
    servingsCount: (count: number): string => `${count} ${count === 1 ? 'serving' : 'servings'}`,
  },

  difficulty: {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
  },

  nav: {
    ariaLabel: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    favoritesCount: (count: number): string => `${count} saved recipes`,
    links: [
      { label: 'Home', path: ROUTES.home },
      { label: 'Recipes', path: ROUTES.recipes },
      { label: 'Categories', path: ROUTES.categories },
      { label: 'Favorites', path: ROUTES.favorites },
      { label: 'About', path: ROUTES.about },
    ],
  },

  footer: {
    about: 'A small recipe catalog for everyday cooking, from Filipino favourites to global classics.',
    columns: [
      {
        title: 'Explore',
        links: [
          { label: 'All recipes', path: ROUTES.recipes },
          { label: 'Categories', path: ROUTES.categories },
          { label: 'Favorites', path: ROUTES.favorites },
        ],
      },
      {
        title: 'Company',
        links: [{ label: 'About', path: ROUTES.about }],
      },
    ],
    copyright: (year: number): string => `© ${year} ${BRAND_NAME}. Made for hungry people.`,
  },

  favoriteButton: {
    add: 'Save to favorites',
    remove: 'Remove from favorites',
    saveShort: 'Save',
    savedShort: 'Saved',
  },

  home: {
    hero: {
      eyebrow: 'Recipe catalog',
      title: 'Find your next',
      highlight: 'favourite meal',
      subtitle:
        'Search dozens of tested recipes, scale the servings, tick off steps as you cook and save the ones you love.',
      searchLabel: 'Search recipes',
      searchPlaceholder: 'Try “chicken”, “vegetarian” or “filipino”',
      searchButton: 'Search',
      popularLabel: 'Popular right now:',
    },
    stats: {
      recipes: 'Recipes',
      categories: 'Categories',
      cuisines: 'Cuisines',
    },
    featured: {
      title: 'Featured recipes',
      subtitle: 'Hand-picked dishes our readers keep coming back to.',
      action: 'View all recipes',
    },
    categories: {
      title: 'Browse by category',
      subtitle: 'Know what kind of meal you need? Jump right in.',
    },
    features: {
      title: 'Cook with confidence',
      items: [
        {
          emoji: '⚖️',
          title: 'Scale any recipe',
          text: 'Change the number of servings and every ingredient quantity updates instantly.',
        },
        {
          emoji: '✅',
          title: 'Track your progress',
          text: 'Tick off ingredients and steps as you go so you never lose your place.',
        },
        {
          emoji: '💾',
          title: 'Save your favorites',
          text: 'Keep the recipes you love in one place. They are remembered on this device.',
        },
      ],
    },
    cta: {
      title: 'Hungry for more?',
      text: 'Filter by difficulty, category or cooking time to find exactly what fits your evening.',
      button: 'Explore all recipes',
    },
  },

  recipes: {
    title: 'All recipes',
    subtitle: 'Search, filter and sort the full collection.',
    searchLabel: 'Search',
    searchPlaceholder: 'Search by name, ingredient or tag',
    categoryLabel: 'Category',
    allCategories: 'All',
    difficultyLabel: 'Difficulty',
    allDifficulties: 'Any difficulty',
    sortLabel: 'Sort by',
    sortOptions: {
      rating: 'Top rated',
      quickest: 'Quickest first',
      title: 'Name (A to Z)',
    },
    reset: 'Clear filters',
    resultCount: (count: number): string => `${count} ${count === 1 ? 'recipe' : 'recipes'} found`,
    empty: {
      emoji: '🥲',
      title: 'No recipes match your filters',
      message: 'Try a different search term or clear the filters to see everything.',
      action: 'Clear filters',
    },
  },

  detail: {
    breadcrumbLabel: 'Breadcrumb',
    breadcrumbRecipes: 'Recipes',
    facts: {
      prep: 'Prep',
      cook: 'Cook',
      total: 'Total',
      serves: 'Serves',
      calories: 'Per serving',
    },
    ingredients: {
      title: 'Ingredients',
      servingsLabel: 'Servings',
      decrease: 'Decrease servings',
      increase: 'Increase servings',
      reset: 'Reset to original',
      progress: (done: number, total: number): string => `${done} of ${total} gathered`,
    },
    steps: {
      title: 'Method',
      stepLabel: (number: number): string => `Step ${number}`,
      progress: (done: number, total: number): string => `${done} of ${total} steps done`,
      complete: 'All done. Enjoy your meal!',
      markDone: 'Mark step as done',
    },
    related: {
      title: 'You might also like',
    },
    notFound: {
      emoji: '🍳',
      title: 'Recipe not found',
      message: 'We could not find that recipe. It may have been moved or removed.',
      action: 'Back to all recipes',
    },
  },

  categories: {
    title: 'Categories',
    subtitle: 'Every recipe sorted by the kind of meal it makes.',
    recipeCount: (count: number): string => `${count} ${count === 1 ? 'recipe' : 'recipes'}`,
    browse: 'Browse',
  },

  favorites: {
    title: 'Your favorites',
    subtitle: 'Recipes you saved are stored in this browser.',
    count: (count: number): string => `${count} saved ${count === 1 ? 'recipe' : 'recipes'}`,
    clear: 'Clear all',
    empty: {
      emoji: '💔',
      title: 'No favorites yet',
      message: 'Tap the heart on any recipe to save it here for later.',
      action: 'Find recipes',
    },
  },

  about: {
    title: 'About Savory & Sweet',
    subtitle: 'A tiny, frontend-only project about cooking good food at home.',
    sections: [
      {
        title: 'Our mission',
        text: 'We believe good cooking should be approachable. Every recipe here uses everyday ingredients and clear steps so anyone can cook with confidence.',
      },
      {
        title: 'How it works',
        text: 'All recipes are loaded from typed TypeScript models, so the interface is generated entirely from data. Add a recipe to the data file and it appears everywhere automatically.',
      },
    ],
    stack: {
      title: 'Built with',
      items: [
        { name: 'React', role: 'Component-based UI' },
        { name: 'TypeScript', role: 'Typed models and data' },
        { name: 'React Router', role: 'Multi-page navigation' },
        { name: 'Tailwind CSS', role: 'Responsive styling' },
        { name: 'Vite', role: 'Fast dev server and build' },
      ],
    },
  },

  notFound: {
    emoji: '🔥',
    code: '404',
    heading: '404 · This page burned in the oven',
    message: 'The page you are looking for does not exist.',
    action: 'Back to home',
  },
};
