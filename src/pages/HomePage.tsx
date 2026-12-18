import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CategoryCard from '../components/recipes/CategoryCard';
import RecipeGrid from '../components/recipes/RecipeGrid';
import ButtonLink from '../components/ui/ButtonLink';
import Button from '../components/ui/Button';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import { inputStyles } from '../config/theme';
import { ROUTES, recipeSearchPath } from '../config/routes';
import { content } from '../data/content';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { recipeService } from '../services/recipeService';

export default function HomePage() {
  useDocumentTitle();

  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const stats = recipeService.getStats();
  const statItems = [
    { value: stats.recipes, label: content.home.stats.recipes },
    { value: stats.categories, label: content.home.stats.categories },
    { value: stats.cuisines, label: content.home.stats.cuisines },
  ];
  const popularTags = recipeService.getPopularTags(5);
  const featured = recipeService.getFeatured(6);
  const categories = recipeService.getCategories();

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate(recipeSearchPath(query));
  };

  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-stone-50">
        <Container className="py-16 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-700">
              {content.home.hero.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-stone-900 sm:text-6xl">
              {content.home.hero.title}{' '}
              <span className="text-brand-600">{content.home.hero.highlight}</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-stone-600">{content.home.hero.subtitle}</p>

            <form onSubmit={handleSearch} role="search" className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
              <label htmlFor="hero-search" className="sr-only">
                {content.home.hero.searchLabel}
              </label>
              <input
                id="hero-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={content.home.hero.searchPlaceholder}
                className={`${inputStyles} sm:flex-1`}
              />
              <Button type="submit">
                <span aria-hidden="true">{content.icons.search}</span>
                {content.home.hero.searchButton}
              </Button>
            </form>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm">
              <span className="text-stone-500">{content.home.hero.popularLabel}</span>
              {popularTags.map((tag) => (
                <Link
                  key={tag}
                  to={recipeSearchPath(tag)}
                  className="rounded-full bg-white px-3 py-1 font-medium text-stone-700 ring-1 ring-stone-300 transition hover:bg-brand-100 hover:text-brand-800"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>

          <dl className="mx-auto mt-14 grid max-w-xl grid-cols-3 gap-4 text-center">
            {statItems.map((item) => (
              <div key={item.label}>
                <dd className="text-3xl font-bold text-stone-900 sm:text-4xl">{item.value}</dd>
                <dt className="mt-1 text-sm text-stone-500">{item.label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section
        title={content.home.featured.title}
        subtitle={content.home.featured.subtitle}
        action={{ label: content.home.featured.action, to: ROUTES.recipes }}
      >
        <RecipeGrid recipes={featured} />
      </Section>

      <Section
        title={content.home.categories.title}
        subtitle={content.home.categories.subtitle}
        className="bg-white"
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              recipeCount={recipeService.countByCategory(category.id)}
            />
          ))}
        </div>
      </Section>

      <Section title={content.home.features.title}>
        <div className="grid gap-6 md:grid-cols-3">
          {content.home.features.items.map((item) => (
            <div key={item.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200">
              <span className="text-3xl" aria-hidden="true">
                {item.emoji}
              </span>
              <h3 className="mt-4 text-lg font-bold text-stone-900">{item.title}</h3>
              <p className="mt-2 text-stone-600">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="pb-8">
        <Container>
          <div className="rounded-3xl bg-brand-600 px-6 py-12 text-center text-white sm:px-12">
            <h2 className="text-3xl font-bold">{content.home.cta.title}</h2>
            <p className="mx-auto mt-3 max-w-xl text-brand-50">{content.home.cta.text}</p>
            <ButtonLink to={ROUTES.recipes} variant="secondary" className="mt-6">
              {content.home.cta.button}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
