import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { content } from '../../data/content';
import Container from './Container';

interface SectionProps {
  title: string;
  subtitle?: string;
  action?: { label: string; to: string };
  children: ReactNode;
  className?: string;
}

export default function Section({ title, subtitle, action, children, className = '' }: SectionProps) {
  return (
    <section className={`py-12 sm:py-16 ${className}`}>
      <Container>
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-stone-900 sm:text-3xl">{title}</h2>
            {subtitle && <p className="mt-2 max-w-2xl text-stone-600">{subtitle}</p>}
          </div>
          {action && (
            <Link
              to={action.to}
              className="text-sm font-semibold text-brand-700 hover:text-brand-800 hover:underline"
            >
              {action.label} {content.icons.arrowRight}
            </Link>
          )}
        </div>
        {children}
      </Container>
    </section>
  );
}
