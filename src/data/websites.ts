export type WebsiteStatus = 'operational' | 'degraded' | 'maintenance' | 'unknown';

export interface HostedWebsite {
  name: string;
  url: string;
  description: string;
  created: string;
  external?: boolean;
  platform?: string;
  status: WebsiteStatus;
}

export interface WebsiteCategory {
  title: string;
  websites: HostedWebsite[];
}

// Add each hosted website to the relevant category. The page groups and renders
// this data automatically, so projects do not become one mixed list.
export const websiteCategories: WebsiteCategory[] = [
  {
    title: 'Ashframe',
    websites: [
      {
        name: 'Ashframe Backups',
        url: 'https://backups.ashframe.net/',
        description: 'Public world saves, archives, and shared project files.',
        created: '24 Aug 2026',
        status: 'unknown'
      },
      {
        name: 'Ashframe on YouTube',
        url: 'https://www.youtube.com/@ashframe-org',
        description: 'The official Ashframe YouTube channel.',
        created: '07 Apr 2026',
        external: true,
        platform: 'YouTube',
        status: 'unknown'
      },
      {
        name: 'Ashframe on GitHub',
        url: 'https://github.com/ashframe-org',
        description: 'The official Ashframe organisation and open-source projects.',
        created: '24 Aug 2026',
        external: true,
        platform: 'GitHub',
        status: 'unknown'
      }
    ]
  },
  {
    title: 'Cubyz',
    websites: [
      {
        name: 'Cubyz Addons',
        url: 'https://addons.ashframe.net/',
        description: 'Add-ons and extensions for Cubyz.',
        created: '14 Oct 2025',
        status: 'unknown'
      },
      {
        name: 'Cubyz Models',
        url: 'https://models.ashframe.net/',
        description: 'Models and assets for Cubyz.',
        created: '04 Jul 2026',
        status: 'unknown'
      },
      {
        name: 'Cubyz Servers',
        url: 'https://servers.ashframe.net/',
        description: 'A server directory for Cubyz.',
        created: '14 Oct 2025',
        status: 'unknown'
      },
      {
        name: 'Cubyz Creator',
        url: 'https://creator.ashframe.net/',
        description: 'Tools and resources for Cubyz creators.',
        created: '29 Jun 2026',
        status: 'unknown'
      }
    ]
  }
];
