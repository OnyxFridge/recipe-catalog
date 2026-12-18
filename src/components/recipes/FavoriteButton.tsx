import { buttonBase, buttonVariants } from '../../config/theme';
import { useFavorites } from '../../context/FavoritesContext';
import { content } from '../../data/content';

interface FavoriteButtonProps {
  recipeId: string;
  /** "icon" is a round heart for cards, "full" is a labelled button for detail pages. */
  variant?: 'icon' | 'full';
  className?: string;
}

export default function FavoriteButton({ recipeId, variant = 'icon', className = '' }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(recipeId);
  const label = active ? content.favoriteButton.remove : content.favoriteButton.add;
  const heart = active ? content.icons.heart : content.icons.heartOutline;

  if (variant === 'full') {
    return (
      <button
        type="button"
        onClick={() => toggleFavorite(recipeId)}
        aria-pressed={active}
        aria-label={label}
        className={`${buttonBase} ${active ? buttonVariants.primary : buttonVariants.secondary} ${className}`}
      >
        <span aria-hidden="true">{heart}</span>
        {active ? content.favoriteButton.savedShort : content.favoriteButton.saveShort}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(recipeId)}
      aria-pressed={active}
      aria-label={label}
      title={label}
      className={`flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl shadow-sm ring-1 ring-stone-200 transition hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
        active ? 'text-rose-600' : 'text-stone-500'
      } ${className}`}
    >
      <span aria-hidden="true">{heart}</span>
    </button>
  );
}
