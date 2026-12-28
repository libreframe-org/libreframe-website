export interface HostedWebsite
{
	name: string;
	url: string;
	description: string;
	created: string;
	status: string;
}

export interface WebsiteCategory
{
	title: string;
	websites: HostedWebsite[];
}

// Add each hosted website to the relevant category. The page groups and renders
// this data automatically, so projects do not become one mixed list.
export const websiteCategories: WebsiteCategory[] =
[{
	title: 'Libreframe',
	websites:
	[{
		name: 'Libreframe Backups',
		url: 'https://backups.libreframe.net/',
		description: 'Public world saves, archives, and shared project files.',
		created: 'Upcoming',
		status: 'offline'
	},
	{
		name: 'Libreframe on YouTube',
		url: 'https://www.youtube.com/@libreframe-org',
		description: 'The official Libreframe YouTube channel.',
		created: 'Upcoming',
		status: 'offline'
	},
	{
		name: 'Libreframe on GitHub',
		url: 'https://github.com/libreframe-org',
		description: 'The official Libreframe organization and open-source projects.',
		created: '27 Dec 2026',
		status: 'online'
	}]
},{
	title: 'Ashframe',
	websites:
	[{
		name: 'Ashframe Backups',
		url: 'https://backups.ashframe.net/',
		description: 'Public world saves, archives, and shared project files.',
		created: '24 Aug 2026',
		status: 'offline'
	},
	{
		name: 'Ashframe on YouTube',
		url: 'https://www.youtube.com/@ashframe-org',
		description: 'The official Ashframe YouTube channel.',
		created: '07 Apr 2026',
		status: 'offline'
	},
	{
		name: 'Ashframe on GitHub',
		url: 'https://github.com/ashframe-org',
		description: 'The official Ashframe organization and open-source projects.',
		created: '24 Aug 2026',
		status: 'online'
	}]
},{
    title: 'Cubyz',
    websites:
    [{
		name: 'Cubyz Addons',
		url: 'https://addons.libreframe.net/',
		description: 'Add-ons and extensions for Cubyz.',
		created: '14 Oct 2025',
		status: 'offline'
	},
	{
		name: 'Cubyz Models',
		url: 'https://models.libreframe.net/',
		description: 'Models and assets for Cubyz.',
		created: '04 Jul 2026',
		status: 'offline'
	},
	{
		name: 'Cubyz Servers',
		url: 'https://servers.ashframe.net/',
		description: 'A server directory for Cubyz.',
		created: '14 Oct 2025',
		status: 'offline'
	},
	{
		name: 'Cubyz Creator',
		url: 'https://creator.libreframe.net/',
		description: 'Tools and resources for Cubyz creators.',
		created: '29 Jun 2026',
		status: 'offline'
	}]
}];
