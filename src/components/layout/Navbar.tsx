import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ROUTES } from '../../config/routes';
import { useFavorites } from '../../context/FavoritesContext';
import { content } from '../../data/content';
import Container from '../ui/Container';

interface NavItemsProps {
  onNavigate?: () => void;
  stacked?: boolean;
}

function NavItems({ onNavigate, stacked = false }: NavItemsProps) {
  const { count } = useFavorites();

  return (
    <>
      {content.nav.links.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          end={link.path === ROUTES.home}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center rounded-full px-4 py-2 text-sm font-medium transition ${
              stacked ? 'w-full' : ''
            } ${
              isActive
                ? 'bg-brand-100 text-brand-800'
                : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
            }`
          }
        >
          {link.label}
          {link.path === ROUTES.favorites && count > 0 && (
            <span
              className="ml-2 rounded-full bg-brand-600 px-2 py-0.5 text-xs font-semibold text-white"
              aria-label={content.nav.favoritesCount(count)}
            >
              {count}
            </span>
          )}
        </NavLink>
      ))}
    </>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link
          to={ROUTES.home}
          onClick={closeMenu}
          className="flex items-center gap-2 font-display text-xl font-bold text-stone-900"
        >
          <span aria-hidden="true">{content.brand.logoEmoji}</span>
          {content.brand.name}
        </Link>

        <nav aria-label={content.nav.ariaLabel} className="hidden items-center gap-1 md:flex">
          <NavItems />
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-stone-700 hover:bg-stone-100 md:hidden"
          aria-expanded={open}
          aria-label={open ? content.nav.closeMenu : content.nav.openMenu}
          onClick={() => setOpen((previous) => !previous)}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </Container>

      {open && (
        <nav
          aria-label={content.nav.ariaLabel}
          className="flex flex-col gap-1 border-t border-stone-200 bg-white px-4 py-3 md:hidden"
        >
          <NavItems stacked onNavigate={closeMenu} />
        </nav>
      )}
    </header>
  );
}
