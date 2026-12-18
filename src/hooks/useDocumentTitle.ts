import { useEffect } from 'react';
import { content } from '../data/content';

export function useDocumentTitle(pageTitle?: string): void {
  useEffect(() => {
    document.title = content.brand.documentTitle(pageTitle);
  }, [pageTitle]);
}
