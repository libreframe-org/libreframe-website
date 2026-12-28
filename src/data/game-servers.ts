export type ServerStatus = 'online' | 'offline' | 'maintenance' | 'unknown';

export interface GameServer
{
	name: string;
	game: string;
	address: string;
	description: string;
	version: string | null;
	status: ServerStatus;
}

export interface ServerCategory
{
	title: string;
	servers: GameServer[];
}

// Add each game server to the relevant category. The page groups and renders
// this data automatically, so servers remain separated by project or game.
export const serverCategories: ServerCategory[] =
[{
	title: 'Cubyz',
	servers:
	[{
		name: 'Ashframe Survival — Season 4',
		game: 'Cubyz',
		address: 'cubyz.ashframe.net',
		description: 'Once the greatest Cubyz server.',
		version: '0.4.1',
		status: 'offline'
	}]
}];
