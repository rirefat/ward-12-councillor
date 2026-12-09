import type { MediaKey } from '@/data/media';

export type ContactTopicValue =
  | 'Community Suggestion'
  | 'Local Issue Report'
  | 'Volunteer Together'
  | 'General Note';

export interface ProjectItem {
  id: string;
  image: MediaKey;
  imageAlt: string;
  featured?: boolean;
  aspectClass: 'aspect-[16/10]' | 'aspect-[4/3]';
  objectPosition?: 'object-top' | 'object-center';
  meta: string;
  date: string;
  title: string;
  description: string;
}

export interface StoryItem {
  id: string;
  tag: string;
  title: string;
  body: string;
  location: string;
}

export interface VisionPriorityItem {
  id: string;
  title: string;
  description: string;
}

export interface GovernancePillarItem {
  id: string;
  tag: string;
  title: string;
  description: string;
}

export interface JournalPhotoItem {
  id: string;
  image: MediaKey;
  alt: string;
  caption: string;
  note: string;
}

export interface ImpactStatItem {
  id: string;
  value: string;
  label: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
  };
  a11y: {
    skipToContent: string;
    primaryNav: string;
    mobileNav: string;
    languageSelection: string;
    openMenu: string;
    closeMenu: string;
    photoViewer: string;
    closePhotoViewer: string;
    previousPhoto: string;
    nextPhoto: string;
    viewPhotoPrefix: string;
    errorPrefix: string;
  };
  banner: {
    demoNotice: string;
    tagline: string;
  };
  header: {
    brandName: string;
    brandSub: string;
    nav: {
      story: string;
      work: string;
      vision: string;
      journal: string;
      contact: string;
    };
  };
  hero: {
    eyebrow: string;
    headline: string;
    intro: string;
    cta: string;
    tagline: string;
    imageAlt: string;
    caption: string;
  };
  story: {
    eyebrow: string;
    title: string;
    portraitAlt: string;
    portraitName: string;
    portraitRole: string;
    paragraphs: [string, string, string];
    facts: {
      educationLabel: string;
      educationText: string;
      involvementLabel: string;
      involvementText: string;
    };
  };
  mission: {
    eyebrow: string;
    missionTitle: string;
    missionDesc: string;
    visionTitle: string;
    visionDesc: string;
    impactEyebrow: string;
    stats: [ImpactStatItem, ImpactStatItem, ImpactStatItem, ImpactStatItem];
  };
  work: {
    eyebrow: string;
    title: string;
    note: string;
    projects: [ProjectItem, ProjectItem, ProjectItem, ProjectItem, ProjectItem];
  };
  stories: {
    eyebrow: string;
    title: string;
    items: [StoryItem, StoryItem, StoryItem];
  };
  vision: {
    eyebrow: string;
    title: string;
    subtitle: string;
    priorities: [
      VisionPriorityItem,
      VisionPriorityItem,
      VisionPriorityItem,
      VisionPriorityItem,
      VisionPriorityItem,
      VisionPriorityItem,
    ];
  };
  governance: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: [
      GovernancePillarItem,
      GovernancePillarItem,
      GovernancePillarItem,
      GovernancePillarItem,
    ];
  };
  journal: {
    eyebrow: string;
    title: string;
    hint: string;
    modalTitle: string;
    items: [
      JournalPhotoItem,
      JournalPhotoItem,
      JournalPhotoItem,
      JournalPhotoItem,
      JournalPhotoItem,
      JournalPhotoItem,
    ];
  };
  participation: {
    eyebrow: string;
    title: string;
    description: string;
    issueButton: string;
    suggestButton: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    details: {
      addressLabel: string;
      addressValue: string;
      hoursLabel: string;
      hoursValue: string;
      emailLabel: string;
      emailValue: string;
      phoneLabel: string;
      phoneValue: string;
    };
    form: {
      nameLabel: string;
      namePlaceholder: string;
      laneLabel: string;
      lanePlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      topicLabel: string;
      topics: Record<ContactTopicValue, string>;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      submittingButton: string;
      demoNote: string;
      successMessage: string;
      errors: {
        nameRequired: string;
        contactInvalid: string;
        messageMin: string;
      };
    };
  };
  footer: {
    name: string;
    tagline: string;
    disclaimer: string;
  };
}
