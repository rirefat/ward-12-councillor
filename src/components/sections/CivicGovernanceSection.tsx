import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { Dictionary } from '@/i18n/types';

interface CivicGovernanceSectionProps {
  governance: Dictionary['governance'];
}

export function CivicGovernanceSection({
  governance,
}: CivicGovernanceSectionProps) {
  return (
    <section
      id="governance"
      aria-labelledby="governance-heading"
      className="pb-section-md md:pb-section-lg"
    >
      <Container>
        <div id="governance-heading" className="mb-section-sm max-w-2xl">
          <SectionHeader
            eyebrow={governance.eyebrow}
            title={governance.title}
            subtitle={governance.subtitle}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg lg:gap-gutter-xl">
          {governance.pillars.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col gap-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-lg"
            >
              <span className="font-label text-label-md text-light-primary tabular-nums">
                {pillar.tag}
              </span>
              <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                {pillar.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
