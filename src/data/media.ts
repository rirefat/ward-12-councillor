import type { StaticImageData } from 'next/image';

import journalAlleyTrees from '../../public/images/journal-alley-trees.jpg';
import journalRickshawMorning from '../../public/images/journal-rickshaw-morning.jpg';
import journalTeaStall from '../../public/images/journal-tea-stall.jpg';
import nusratPortrait from '../../public/images/nusrat-portrait.jpg';
import workCleanliness from '../../public/images/work-cleanliness.jpg';
import workEducation from '../../public/images/work-education.jpg';
import workHealth from '../../public/images/work-health.jpg';
import workWomen from '../../public/images/work-women.jpg';
import workYouth from '../../public/images/work-youth.jpg';

export const EDITORIAL_MEDIA = {
  heroPortrait: nusratPortrait,
  storyLane: journalTeaStall,
  workEducation,
  workCleanliness,
  workWomen,
  workHealth,
  workYouth,
  journalTeaStall,
  journalAlleyTrees,
  journalRickshawMorning,
} as const satisfies Record<string, StaticImageData>;

export type MediaKey = keyof typeof EDITORIAL_MEDIA;
