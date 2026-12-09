import { Container } from '@/components/ui/Container';
import type { Dictionary } from '@/i18n/types';

interface SiteFooterProps {
  footer: Dictionary['footer'];
}

export function SiteFooter({ footer }: SiteFooterProps) {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container py-section-sm">
      <Container className="flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-headline text-headline-md text-light-on-surface">
            {footer.name}
          </span>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {footer.tagline}
          </p>
        </div>
        <p className="max-w-md font-body text-body-sm text-light-on-surface-variant text-pretty">
          {footer.disclaimer}
        </p>
      </Container>
    </footer>
  );
}
