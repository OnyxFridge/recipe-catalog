import ButtonLink from '../components/ui/ButtonLink';
import Container from '../components/ui/Container';
import EmptyState from '../components/ui/EmptyState';
import { ROUTES } from '../config/routes';
import { content } from '../data/content';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle(content.notFound.code);

  return (
    <Container className="py-16">
      <EmptyState
        emoji={content.notFound.emoji}
        title={content.notFound.heading}
        message={content.notFound.message}
        action={<ButtonLink to={ROUTES.home}>{content.notFound.action}</ButtonLink>}
      />
    </Container>
  );
}
