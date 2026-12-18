import CategoryCard from '../components/recipes/CategoryCard';
import Container from '../components/ui/Container';
import { content } from '../data/content';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { recipeService } from '../services/recipeService';

export default function CategoriesPage() {
  useDocumentTitle(content.categories.title);

  return (
    <Container className="py-10 sm:py-14">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 sm:text-4xl">{content.categories.title}</h1>
        <p className="mt-2 text-stone-600">{content.categories.subtitle}</p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {recipeService.getCategories().map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            recipeCount={recipeService.countByCategory(category.id)}
          />
        ))}
      </div>
    </Container>
  );
}
