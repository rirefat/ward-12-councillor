import { Container } from '@/components/ui/Container';
import { buttonClasses } from '@/components/ui/Button';
import { EditorialImage } from '@/components/ui/EditorialImage';
import type { Dictionary } from '@/i18n/types';

interface HeroSectionProps {
  hero: Dictionary['hero'];
}

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section aria-labelledby="hero-heading" className="py-section-sm md:py-section-md">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section-sm items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg order-2 lg:order-1">
            <p className="font-label text-label-lg text-light-primary">
              {hero.eyebrow}
            </p>
            <h1
              id="hero-heading"
              className="font-display text-display-lg-fluid text-light-on-surface text-balance"
            >
              {hero.headline}
            </h1>
            <p className="max-w-prose font-body text-body-lg text-light-on-surface-variant text-pretty">
              {hero.intro}
            </p>
            <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-sm">
              <a href="#story" className={buttonClasses('primary')}>
                {hero.cta}
              </a>
              <span className="font-body text-body-sm italic text-light-on-surface-variant">
                {hero.tagline}
              </span>
            </div>
          </div>

          {/* Documentary Portrait Column (leads on mobile) */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <figure className="flex flex-col gap-gutter-sm">
              <EditorialImage
                mediaKey="heroPortrait"
                alt={hero.imageAlt}
                aspectClass="aspect-[4/5]"
                objectPosition="object-top"
                sizes="(max-width: 1023px) 100vw, 48vw"
                priority
                bordered
                hoverZoom="subtle"
              />
              <figcaption className="font-body text-body-sm text-light-on-surface-variant">
                {hero.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
}
