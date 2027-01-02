export interface Service {
  slug: string;
  title: string;
  summary: string;
  suits: string;
  includes: string[];
  excludes: string[];
}

export const services: Service[] = [
  {
    slug: 'websites',
    title: 'Websites',
    summary: 'A fast, clear website that explains what you do and helps people reach you.',
    suits: 'Schools, shops, clinics, teachers and small companies that need a proper home online.',
    includes: [
      'Page structure and design',
      'Layouts for phones, tablets and computers',
      'Contact by form, WhatsApp or email',
      'Titles and descriptions that search engines can read',
      'A handover, so you know how to run it',
    ],
    excludes: ['Domain and hosting fees, which you pay to the provider', 'Writing or translating your text, unless we agree it first'],
  },
  {
    slug: 'web-apps',
    title: 'Web apps',
    summary: 'Software in the browser for work that has outgrown spreadsheets and chat messages.',
    suits: 'Teams that need accounts, records, approvals or reports.',
    includes: [
      'A written scope before any code',
      'Sign-in, with different access for different people',
      'Database design and the screens to manage it',
      'Automated tests for the important rules',
      'Setup on your own hosting account',
    ],
    excludes: ['Monthly costs charged by hosting, email or payment providers', 'App store releases, unless we agree them first'],
  },
  {
    slug: 'design',
    title: 'Interface design',
    summary: 'Screens that people understand the first time they use them.',
    suits: 'Products that work but feel confusing, or ideas that need a design before the build.',
    includes: [
      'A review of what you have now',
      'Page layouts and a clickable prototype',
      'Colours, type and components your developers can reuse',
      'Checks for contrast, text size and keyboard use',
    ],
    excludes: ['Print design', 'Logo design, unless we agree it first'],
  },
  {
    slug: 'maintenance',
    title: 'Maintenance',
    summary: 'Someone to keep your site updated, secure and working.',
    suits: 'Sites and apps whose original developer is no longer around.',
    includes: ['A first check of the code and its risks', 'Security and package updates', 'Bug fixes and small improvements', 'A short note on what changed each time'],
    excludes: ['Large new features, which we quote separately', 'Round-the-clock emergency cover'],
  },
];

export const findService = (slug: string) => services.find((service) => service.slug === slug);
