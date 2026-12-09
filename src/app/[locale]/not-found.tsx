import Link from 'next/link';
import { buttonClasses } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

export default function LocaleNotFound() {
  return (
    <section className="py-section-lg">
      <Container className="flex flex-col items-start gap-gutter-lg">
        <span className="font-label text-label-md text-light-primary">404</span>
        <h1 className="font-display text-display-md-fluid text-light-on-surface text-balance">
          This neighborhood page could not be found.
        </h1>
        <p className="max-w-prose font-body text-body-md text-light-on-surface-variant">
          Return to the Ward 12 editorial landing page to read the community stories, vision priorities, and photo journal.
        </p>
        <Link href="/en" className={buttonClasses('primary')}>
          Back to Ward 12 Home
        </Link>
      </Container>
    </section>
  );
}
