import type { Dictionary } from '../types';

export const enDictionary: Dictionary = {
  meta: {
    title: 'Nusrat Jahan — Ward 12, Dhaka | Small Actions. Stronger Communities.',
    description:
      'Ward 12 Community Editorial — Fictional community development advocate profile for Nusrat Jahan in Ward 12, Dhaka. Exploring neighborhood stories, practical civic priorities, and local participation.',
    ogLocale: 'en_US',
  },
  a11y: {
    skipToContent: 'Skip to main content',
    primaryNav: 'Primary navigation',
    mobileNav: 'Mobile navigation',
    languageSelection: 'Language selection',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    photoViewer: 'Photo journal viewer',
    closePhotoViewer: 'Close photo viewer',
    previousPhoto: 'Previous photograph',
    nextPhoto: 'Next photograph',
    viewPhotoPrefix: 'View photograph:',
    errorPrefix: 'Error',
  },
  banner: {
    demoNotice:
      'Fictional Demo Website · Nusrat Jahan is a fictional candidate profile created for Ward 12, Dhaka.',
    tagline: 'Small Actions. Stronger Communities.',
  },
  header: {
    brandName: 'Nusrat Jahan',
    brandSub: 'Ward 12 · Dhaka',
    nav: {
      story: 'Personal Story',
      work: 'Community Work',
      vision: 'Vision',
      journal: 'Photo Journal',
      contact: 'Contact',
    },
  },
  hero: {
    eyebrow: 'Ward 12, Dhaka · Community Development Advocate',
    headline: 'A Community Grows When Everyone Has a Voice.',
    intro:
      'I’m Nusrat Jahan—a neighbor, urban planner, and volunteer in Ward 12. For over a decade, I’ve worked alongside families, shopkeepers, and students to make our shared streets cleaner, safer, and more welcoming.',
    cta: 'Read My Story',
    tagline: '“Small Actions. Stronger Communities.”',
    imageAlt:
      'Portrait of Nusrat Jahan holding a neighborhood notebook on a sunlit brick veranda in Ward 12, Dhaka',
    caption:
      'Morning veranda notes near Block C, Ward 12 (Fictional illustrative portrait).',
  },
  story: {
    eyebrow: 'Personal Story',
    title: 'Rooted in the lanes I grew up walking.',
    portraitAlt:
      'Quiet sunlit brick-walled lane and morning tea bench beneath an old banyan tree in Ward 12, Dhaka',
    portraitName: 'Nusrat Jahan (Fictional Profile)',
    portraitRole: 'Community Development Advocate · Ward 12, Dhaka',
    paragraphs: [
      'I was born and raised in a quiet brick-walled lane of Ward 12. My father taught Bangla literature at a local college, and my mother ran a small neighborhood tailoring cooperative from our veranda. Growing up, our doorway was always open to neighbors sharing tea, schoolbooks, or worries about the monsoon rain.',
      'After studying Urban and Regional Planning in Dhaka, I spent eight years working with civic research groups on pedestrian safety and neighborhood drainage. Yet the lessons that shaped me most happened right here at home—helping organize weekend reading circles for primary students and sitting with elderly residents to map which streetlamps needed repair.',
      'I am stepping forward for local leadership because ward governance shouldn’t feel distant or loud. When we listen first and act together in small, consistent ways, every lane in Ward 12 becomes a place where children, women, and elders feel genuinely cared for.',
    ],
    facts: {
      educationLabel: 'Education',
      educationText: 'M.Sc. in Urban & Regional Planning (Fictional Demo), Dhaka',
      involvementLabel: 'Community Involvement',
      involvementText:
        '10+ years in neighborhood literacy, women’s collectives & lane cleanliness drives',
    },
  },
  mission: {
    eyebrow: 'Mission & Vision',
    missionTitle: 'Our Mission',
    missionDesc:
      'To practice patient, neighborhood-first civic stewardship—where ward decisions begin with open listening circles, transparent local budgets, and shared responsibility across every lane.',
    visionTitle: 'Our Vision',
    visionDesc:
      'A resilient, walkable Ward 12 where monsoon drains flow clearly, children have quiet places to learn, and elders, women, and young people share safe public spaces with dignity.',
    impactEyebrow: 'Social Work Log · Fictional Sample',
    stats: [
      { id: 'circles', value: '14', label: 'Neighborhood listening circles' },
      { id: 'households', value: '320+', label: 'Households in dengue & health drives' },
      { id: 'students', value: '45', label: 'Students in weekly reading support' },
      { id: 'drives', value: '6', label: 'Block cleanliness & sapling drives' },
    ],
  },
  work: {
    eyebrow: 'Work in the Community · Fictional Sample Projects',
    title: 'Showing up in the neighborhood, week after week.',
    note: 'Every initiative below is a fictional sample project illustrating community-led civic work in Ward 12.',
    projects: [
      {
        id: 'education',
        image: 'workEducation',
        imageAlt:
          'Children and volunteer tutor at a neighborhood reading table in Ward 12',
        featured: true,
        aspectClass: 'aspect-[16/10]',
        objectPosition: 'object-center',
        meta: 'Fictional Sample Project · Education & Learning',
        date: 'Lane 4 Courtyard · March 2026',
        title: 'Afternoon Reading & Homework Circle',
        description:
          'Twice a week, university volunteers and retired teachers host an open study table for primary students who need quiet space and extra help with Bangla and math.',
      },
      {
        id: 'cleanliness',
        image: 'workCleanliness',
        imageAlt:
          'Neighbors placing green waste bins and watering saplings along a Dhaka lane',
        aspectClass: 'aspect-[4/3]',
        objectPosition: 'object-center',
        meta: 'Fictional Sample Project · Cleanliness',
        date: 'Block B East Lane · February 2026',
        title: 'Shared Lane Bins & Morning Sweeps',
        description:
          'Thirty households coordinated color-coded waste bins and planted 18 shade saplings along a previously littered corner.',
      },
      {
        id: 'women',
        image: 'workWomen',
        imageAlt:
          'Bangladeshi women sitting in a bright community circle sharing notebooks and crafts',
        aspectClass: 'aspect-[4/3]',
        objectPosition: 'object-top',
        meta: 'Fictional Sample Project · Women’s Participation',
        date: 'Ward 12 Center · January 2026',
        title: 'Women’s Listening & Livelihood Circle',
        description:
          'Monthly neighborhood gatherings where women co-design street-lighting priorities and exchange home-business skills.',
      },
      {
        id: 'health',
        image: 'workHealth',
        imageAlt:
          'Community health worker speaking with local mothers and elders in a shaded courtyard',
        aspectClass: 'aspect-[4/3]',
        objectPosition: 'object-top',
        meta: 'Fictional Sample Project · Health Awareness',
        date: 'South Gate Courtyard · December 2025',
        title: 'Dengue Prevention & Elder Check-Ins',
        description:
          'Volunteer health workers hosted blood-pressure screenings and door-to-door stagnant-water checks before the monsoon.',
      },
      {
        id: 'youth',
        image: 'workYouth',
        imageAlt:
          'Bangladeshi youth organizing books on a wooden neighborhood shelf in a courtyard',
        aspectClass: 'aspect-[4/3]',
        objectPosition: 'object-top',
        meta: 'Fictional Sample Project · Youth Engagement',
        date: 'Playground Corner · November 2025',
        title: 'Youth Book-Share & Play Space',
        description:
          'Local teenagers built a weather-protected book cabinet and organized weekend badminton matches on a cleared lot.',
      },
    ],
  },
  stories: {
    eyebrow: 'Community Stories · Fictional Samples',
    title: 'Everyday moments that guide our priorities.',
    items: [
      {
        id: 'drainage',
        tag: 'Fictional Sample Story · Drainage',
        title: 'Walking to School Without Flooded Shoes',
        body: 'When heavy July rain blocked the culvert near the girls’ primary school, parents and shopkeepers sketched a simple map of three clogged grates so maintenance crews could clear them before morning bell.',
        location: 'Ward 12, School Road',
      },
      {
        id: 'public-space',
        tag: 'Fictional Sample Story · Public Space',
        title: 'Two Benches Under the Banyan Tree',
        body: 'Older residents mentioned they had nowhere to rest while returning from the bazaar. Adding two simple wooden benches and a solar lamp turned an empty corner into an evening gathering spot.',
        location: 'Ward 12, Bazaar Lane',
      },
      {
        id: 'youth-study',
        tag: 'Fictional Sample Story · Youth',
        title: 'A Quiet Desk for Exam Season',
        body: 'During SSC exam months, power cuts and crowded homes make studying hard. A shared neighborhood room with solar fans gave twenty students a calm place to prepare together.',
        location: 'Ward 12, Block D',
      },
    ],
  },
  vision: {
    eyebrow: 'A Vision for the Neighborhood',
    title: 'Six practical priorities for Ward 12.',
    subtitle: 'Clear, achievable steps built around daily life—not grand promises.',
    priorities: [
      {
        id: 'cleaner-streets',
        title: 'Cleaner streets',
        description:
          'Consistent morning waste collection schedules, covered lane bins, and household composting support so alleys stay clear and odor-free.',
      },
      {
        id: 'better-drainage',
        title: 'Better drainage',
        description:
          'Quarterly pre-monsoon desilting of side drains and public reporting of blocked grates so rainwater clears quickly after storms.',
      },
      {
        id: 'public-spaces',
        title: 'Accessible public spaces',
        description:
          'Well-lit walkways, shaded seating for elders, and safe, encroachment-free corners where women and children can walk comfortably.',
      },
      {
        id: 'youth-opportunities',
        title: 'Youth opportunities',
        description:
          'Neighborhood digital-skills workshops, vocational mentorship, and shared sports equipment for teenagers and young job-seekers.',
      },
      {
        id: 'healthcare',
        title: 'Community healthcare awareness',
        description:
          'Monthly neighborhood health check-ins, maternal wellness guidance, and coordinated dengue prevention drives with local clinics.',
      },
      {
        id: 'education',
        title: 'Education support',
        description:
          'Free neighborhood reading rooms, volunteer tutoring hours, and book-sharing shelves to support first-generation learners.',
      },
    ],
  },
  governance: {
    eyebrow: 'Civic & Political Intelligence',
    title: 'How practical ward governance works.',
    subtitle:
      'Good local leadership relies on institutional coordination, transparent budgeting, and data-informed follow-through—not just goodwill.',
    pillars: [
      {
        id: 'mapping',
        tag: '01 · Participatory Mapping',
        title: 'Lane-Level Issue Audits',
        description:
          'Logging blocked drains, dark intersections, and waste bottlenecks by exact block and lane so repair requests reach city engineers with clear evidence.',
      },
      {
        id: 'coordination',
        tag: '02 · Utility Coordination',
        title: 'Cross-Agency Follow-Through',
        description:
          'Coordinating schedules between City Corporation sanitation, WASA drainage crews, and power distribution teams so newly paved lanes aren’t dug up weeks later.',
      },
      {
        id: 'transparency',
        tag: '03 · Fiscal Transparency',
        title: 'Open Ward Budget Summaries',
        description:
          'Publishing quarterly ward maintenance allocations and contractor timelines in plain Bangla and English at the community desk and online.',
      },
      {
        id: 'inclusion',
        tag: '04 · Inclusive Policy',
        title: 'Women & Youth Advisory Seats',
        description:
          'Ensuring women, elderly residents, and young people co-review street-lighting, public space, and clinic priorities before annual ward plans are finalized.',
      },
    ],
  },
  journal: {
    eyebrow: 'Photo Journal',
    title: 'Life in Ward 12, in quiet frames.',
    hint: 'Select any photograph to view its neighborhood note.',
    modalTitle: 'Photo Journal · Ward 12',
    items: [
      {
        id: 'tea-stall',
        image: 'journalTeaStall',
        alt: 'Morning tea corner in a Dhaka neighborhood',
        caption: 'Morning tea corner near Block A',
        note: 'Morning tea corner near the old banyan tree, Block A (Fictional scene).',
      },
      {
        id: 'alley-trees',
        image: 'journalAlleyTrees',
        alt: 'Sunlit Dhaka alleyway with potted plants and bougainvillea',
        caption: 'Green corners along Lane 7',
        note: 'Terracotta pots and bougainvillea cared for by neighbors along Lane 7 (Fictional scene).',
      },
      {
        id: 'rickshaw-morning',
        image: 'journalRickshawMorning',
        alt: 'Early morning street with cycle rickshaws in Dhaka',
        caption: 'Early morning on Ward 12 avenue',
        note: 'Early morning commuters and cycle rickshaws on the main Ward 12 avenue (Fictional scene).',
      },
      {
        id: 'women-circle',
        image: 'workWomen',
        alt: 'Women’s community circle in Ward 12',
        caption: 'Monthly women’s listening circle',
        note: 'Women sharing planning notes at the monthly neighborhood circle (Fictional sample).',
      },
      {
        id: 'reading-table',
        image: 'workEducation',
        alt: 'Children at neighborhood reading table',
        caption: 'Afternoon reading table, Lane 4',
        note: 'Students reading together during the afternoon study hour (Fictional sample).',
      },
      {
        id: 'health-checkin',
        image: 'workHealth',
        alt: 'Neighborhood health awareness conversation',
        caption: 'Courtyard health check-in',
        note: 'Health awareness conversation with neighborhood mothers and elders (Fictional sample).',
      },
    ],
  },
  participation: {
    eyebrow: 'Community Participation',
    title: 'What should we fix or build together next?',
    description:
      'Whether it’s a blocked drain on your lane, a broken streetlamp, or an idea for a weekend youth workshop, your note shapes our neighborhood agenda.',
    issueButton: 'Report a Local Issue',
    suggestButton: 'Share a Suggestion',
  },
  contact: {
    eyebrow: 'Contact & Listening Desk',
    title: 'Let’s talk in person or send a note.',
    intro:
      'Every message goes directly to our neighborhood volunteer desk. All contact details below are fictional demo information.',
    details: {
      addressLabel: 'Neighborhood Listening Desk (Fictional)',
      addressValue: 'House 14, Lane 3, Block B, Ward 12, Dhaka 1207',
      hoursLabel: 'Open Hours',
      hoursValue: 'Saturday – Thursday, 4:00 PM – 7:30 PM',
      emailLabel: 'Public Email (Demo)',
      emailValue: 'hello@ward12-community-demo.org',
      phoneLabel: 'Community Desk Phone (Demo)',
      phoneValue: '+880 1700-000012',
    },
    form: {
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. Farhana Rahman',
      laneLabel: 'Lane or block (optional)',
      lanePlaceholder: 'e.g. Block C, Lane 5',
      contactLabel: 'Email or phone',
      contactPlaceholder: 'you@example.org or 017...',
      topicLabel: 'Topic',
      topics: {
        'Community Suggestion': 'Community Suggestion',
        'Local Issue Report': 'Local Issue Report',
        'Volunteer Together': 'Volunteer Together',
        'General Note': 'General Note',
      },
      messageLabel: 'Your message',
      messagePlaceholder:
        'Share what you noticed in the neighborhood or how we can help...',
      submitButton: 'Send Message',
      submittingButton: 'Sending...',
      demoNote: 'Demo form · Validates locally in your browser.',
      successMessage:
        'Thank you for writing in. In a live ward portal, your note would now be routed to the Ward 12 listening desk.',
      errors: {
        nameRequired: 'Please enter your name.',
        contactInvalid: 'Please enter a valid email address or phone number.',
        messageMin: 'Please write at least a short sentence (10+ characters).',
      },
    },
  },
  footer: {
    name: 'Nusrat Jahan · Ward 12, Dhaka',
    tagline: 'Small Actions. Stronger Communities.',
    disclaimer:
      'All candidate details, projects, stories, and contact information on this page are fictional samples created for demonstration.',
  },
};
