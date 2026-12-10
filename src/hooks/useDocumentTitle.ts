import { useEffect } from 'react';
import { envConfig } from '@/config/env';

/**
 * Updates the browser document title for the current page.
 */
export function useDocumentTitle(pageTitle?: string): void {
  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} | ${envConfig.appName}`
      : `${envConfig.appName} — Animal Rescue, Welfare & Adoption`;
  }, [pageTitle]);
}
