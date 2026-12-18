import Container from '../components/ui/Container';
import { content } from '../data/content';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function AboutPage() {
  useDocumentTitle(content.about.title);

  return (
    <Container className="max-w-3xl py-10 sm:py-14">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-stone-900 sm:text-4xl">{content.about.title}</h1>
        <p className="mt-3 text-lg text-stone-600">{content.about.subtitle}</p>
      </header>

      <div className="space-y-8">
        {content.about.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl font-bold text-stone-900">{section.title}</h2>
            <p className="mt-2 leading-relaxed text-stone-700">{section.text}</p>
          </section>
        ))}

        <section>
          <h2 className="text-xl font-bold text-stone-900">{content.about.stack.title}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {content.about.stack.items.map((item) => (
              <li key={item.name} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200">
                <p className="font-semibold text-stone-900">{item.name}</p>
                <p className="text-sm text-stone-600">{item.role}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Container>
  );
}
