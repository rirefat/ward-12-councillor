import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { Dictionary } from '@/i18n/types';

interface NeighborhoodVisionSectionProps {
  vision: Dictionary['vision'];
}

export function NeighborhoodVisionSection({
  vision,
}: NeighborhoodVisionSectionProps) {
  return (
    <section
      id="vision"
      aria-labelledby="vision-heading"
      className="py-section-md md:py-section-lg"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div id="vision-heading" className="lg:col-span-4 lg:sticky lg:top-28">
            <SectionHeader
              eyebrow={vision.eyebrow}
              title={vision.title}
              subtitle={vision.subtitle}
            />
          </div>

          <ol className="lg:col-span-8 border-t border-light-outline-variant">
            {vision.priorities.map((priority) => (
              <li
                key={priority.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:gap-gutter-lg items-center border-b border-light-outline-variant py-gutter-lg"
              >
                <h3 className="md:col-span-5 lg:col-span-6 font-headline text-headline-md text-light-on-surface text-balance">
                  {priority.title}
                </h3>
                <p className="md:col-span-7 lg:col-span-6 font-body text-body-md text-light-on-surface-variant text-pretty">
                  {priority.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
