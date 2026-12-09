import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { Dictionary } from '@/i18n/types';

interface CommunityStoriesSectionProps {
  stories: Dictionary['stories'];
}

export function CommunityStoriesSection({
  stories,
}: CommunityStoriesSectionProps) {
  return (
    <section
      aria-labelledby="stories-heading"
      className="border-y border-light-outline-variant bg-light-surface-container py-section-md"
    >
      <Container>
        <div id="stories-heading" className="mb-section-sm max-w-2xl">
          <SectionHeader eyebrow={stories.eyebrow} title={stories.title} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg lg:gap-gutter-xl items-stretch">
          {stories.items.map((item) => (
            <article
              key={item.id}
              className="flex h-full flex-col justify-between gap-gutter-md rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-lg"
            >
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-light-primary">
                  {item.tag}
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {item.body}
                </p>
              </div>
              <footer className="border-t border-light-outline-variant pt-gutter-sm">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {item.location}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
