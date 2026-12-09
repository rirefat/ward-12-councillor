import { Container } from '@/components/ui/Container';
import type { Dictionary } from '@/i18n/types';

interface MissionVisionSectionProps {
  mission: Dictionary['mission'];
}

export function MissionVisionSection({ mission }: MissionVisionSectionProps) {
  return (
    <section
      id="mission"
      aria-label={mission.eyebrow}
      className="border-b border-light-outline-variant py-section-md"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Mission & Vision Statements */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-md text-light-primary">
              {mission.eyebrow}
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {mission.missionTitle}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {mission.missionDesc}
                </p>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {mission.visionTitle}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {mission.visionDesc}
                </p>
              </div>
            </div>
          </div>

          {/* Social Work Field Log (Fictional Sample Numbers) */}
          <aside
            aria-label={mission.impactEyebrow}
            className="lg:col-span-5 flex flex-col gap-gutter-md rounded-md border border-light-outline-variant bg-light-surface-container p-gutter-lg"
          >
            <span className="font-label text-label-md text-light-primary">
              {mission.impactEyebrow}
            </span>
            <dl className="grid grid-cols-2 gap-gutter-lg">
              {mission.stats.map((stat) => (
                <div key={stat.id} className="flex flex-col gap-gutter-xs">
                  <dt className="order-2 font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {stat.label}
                  </dt>
                  <dd className="order-1 font-headline text-headline-lg text-light-on-surface tabular-nums">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Container>
    </section>
  );
}
