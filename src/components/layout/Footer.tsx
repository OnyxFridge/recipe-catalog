import { Link } from 'react-router-dom';
import { ROUTES } from '../../config/routes';
import { content } from '../../data/content';
import Container from '../ui/Container';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-stone-200 bg-white">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-1">
            <Link to={ROUTES.home} className="flex items-center gap-2 font-display text-xl font-bold text-stone-900">
              <span aria-hidden="true">{content.brand.logoEmoji}</span>
              {content.brand.name}
            </Link>
            <p className="mt-3 max-w-xs text-sm text-stone-600">{content.footer.about}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-2 md:justify-items-end">
            {content.footer.columns.map((column) => (
              <div key={column.title}>
                <h3 className="font-sans text-sm font-semibold uppercase tracking-wide text-stone-500">
                  {column.title}
                </h3>
                <ul className="mt-3 space-y-2">
                  {column.links.map((link) => (
                    <li key={link.path}>
                      <Link to={link.path} className="text-sm text-stone-700 hover:text-brand-700 hover:underline">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-10 border-t border-stone-200 pt-6 text-sm text-stone-500">
          {content.footer.copyright(new Date().getFullYear())}
        </p>
      </Container>
    </footer>
  );
}
