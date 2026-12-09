import { notFound } from 'next/navigation';
import { CivicGovernanceSection } from '@/components/sections/CivicGovernanceSection';
import { CommunityStoriesSection } from '@/components/sections/CommunityStoriesSection';
import { CommunityWorkSection } from '@/components/sections/CommunityWorkSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { MissionVisionSection } from '@/components/sections/MissionVisionSection';
import { NeighborhoodVisionSection } from '@/components/sections/NeighborhoodVisionSection';
import { ParticipationAndContact } from '@/components/sections/ParticipationAndContact';
import { PersonalStorySection } from '@/components/sections/PersonalStorySection';
import { PhotoJournalSection } from '@/components/sections/PhotoJournalSection';
import { isValidLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';

interface LandingPageProps {
  params: Promise<{ locale: string }>;
}

export default async function LandingPage({ params }: LandingPageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = await getDictionary(locale);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: dict.meta.title,
    description: dict.meta.description,
    inLanguage: locale,
    about: {
      '@type': 'Person',
      name: `${dict.header.brandName} (Fictional Demo Profile)`,
      jobTitle: dict.story.portraitRole,
      homeLocation: {
        '@type': 'Place',
        name: 'Ward 12, Dhaka, Bangladesh',
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection hero={dict.hero} />
      <PersonalStorySection story={dict.story} />
      <MissionVisionSection mission={dict.mission} />
      <CommunityWorkSection work={dict.work} />
      <CommunityStoriesSection stories={dict.stories} />
      <NeighborhoodVisionSection vision={dict.vision} />
      <CivicGovernanceSection governance={dict.governance} />
      <PhotoJournalSection journal={dict.journal} a11y={dict.a11y} />
      <ParticipationAndContact
        locale={locale}
        participation={dict.participation}
        contact={dict.contact}
        a11y={dict.a11y}
      />
    </>
  );
}
