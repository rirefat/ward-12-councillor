import { Container } from '@/components/ui/Container';
import { EditorialImage } from '@/components/ui/EditorialImage';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { Dictionary } from '@/i18n/types';

interface PersonalStorySectionProps {
  story: Dictionary['story'];
}

export function PersonalStorySection({ story }: PersonalStorySectionProps) {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="border-y border-light-outline-variant bg-light-surface-container py-section-md md:py-section-lg"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section-sm items-start">
          {/* Asymmetric Editorial Frame */}
          <div className="lg:col-span-5">
            <figure className="flex flex-col gap-gutter-sm">
              <EditorialImage
                mediaKey="storyLane"
                alt={story.portraitAlt}
                aspectClass="aspect-[3/4]"
                objectPosition="object-center"
                sizes="(max-width: 1023px) 100vw, 40vw"
                bordered
                className="bg-light-surface-container-low"
              />
              <figcaption className="flex flex-col gap-gutter-xs pt-gutter-xs">
                <span className="font-title text-title-md text-light-on-surface">
                  {story.portraitName}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {story.portraitRole}
                </span>
              </figcaption>
            </figure>
          </div>

          {/* First-Person Biography */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div id="story-heading">
              <SectionHeader eyebrow={story.eyebrow} title={story.title} />
            </div>

            <div className="flex max-w-prose flex-col gap-gutter-md">
              <p className="font-body text-body-lg text-light-on-surface text-pretty">
                {story.paragraphs[0]}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {story.paragraphs[1]}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {story.paragraphs[2]}
              </p>
            </div>

            {/* Structured Biography Facts */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg border-t border-light-outline-variant pt-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <dt className="font-label text-label-md text-light-primary">
                  {story.facts.educationLabel}
                </dt>
                <dd className="font-body text-body-sm text-light-on-surface text-balance">
                  {story.facts.educationText}
                </dd>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <dt className="font-label text-label-md text-light-primary">
                  {story.facts.involvementLabel}
                </dt>
                <dd className="font-body text-body-sm text-light-on-surface text-pretty">
                  {story.facts.involvementText}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
