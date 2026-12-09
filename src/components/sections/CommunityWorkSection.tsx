import { Container } from '@/components/ui/Container';
import { EditorialImage } from '@/components/ui/EditorialImage';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { Dictionary } from '@/i18n/types';
import { cn } from '@/lib/cn';

interface CommunityWorkSectionProps {
  work: Dictionary['work'];
}

export function CommunityWorkSection({ work }: CommunityWorkSectionProps) {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-section-md md:py-section-lg"
    >
      <Container>
        <div className="mb-section-sm flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div id="work-heading" className="max-w-2xl">
            <SectionHeader eyebrow={work.eyebrow} title={work.title} />
          </div>
          <p className="max-w-sm font-body text-body-sm text-light-on-surface-variant text-pretty">
            {work.note}
          </p>
        </div>

        {/* Asymmetric Editorial Gallery (1-col mobile -> 2-col tablet -> 12-col desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl">
          {work.projects.map((project, index) => {
            const spanClass =
              index === 0
                ? 'md:col-span-2 lg:col-span-7'
                : index === 1
                  ? 'md:col-span-1 lg:col-span-5'
                  : 'md:col-span-1 lg:col-span-4';

            const sizes =
              index === 0
                ? '(max-width: 1023px) 100vw, 56vw'
                : index === 1
                  ? '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 40vw'
                  : '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 31vw';

            return (
              <article
                key={project.id}
                className={cn(
                  'group flex flex-col overflow-hidden rounded-md border border-light-outline-variant bg-light-surface-container-low',
                  spanClass,
                )}
              >
                <EditorialImage
                  mediaKey={project.image}
                  alt={project.imageAlt}
                  aspectClass={project.aspectClass}
                  objectPosition={project.objectPosition}
                  sizes={sizes}
                  roundedClass="rounded-none"
                  hoverZoom="card"
                />
                <div
                  className={cn(
                    'flex flex-1 flex-col gap-gutter-sm p-gutter-lg',
                    index === 0 && 'md:p-gutter-xl',
                  )}
                >
                  <header
                    className={cn(
                      'flex gap-gutter-xs',
                      index === 0
                        ? 'flex-wrap items-center justify-between'
                        : 'flex-col',
                    )}
                  >
                    <span className="font-label text-label-md text-light-primary">
                      {project.meta}
                    </span>
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      {project.date}
                    </span>
                  </header>
                  <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                    {project.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {project.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
