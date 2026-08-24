export type ServerStatus = 'online' | 'offline' | 'maintenance' | 'unknown';

export interface GameServer {
  name: string;
  game: string;
  address: string;
  description: string;
  launched: string;
  version: string | null;
  status: ServerStatus;
  uptime: string | null;
  players: string | null;
}

export interface ServerCategory {
  title: string;
  servers: GameServer[];
}

// Add each game server to the relevant category. The page groups and renders
// this data automatically, so servers remain separated by project or game.
export const serverCategories: ServerCategory[] = [
  {
    title: 'Cubyz',
    servers: [
      {
        name: 'Survival — Season 3',
        game: 'Cubyz',
        address: 'cubyz.ashfarme.net',
        description: 'A long-running public survival server, now in its third season.',
        launched: '—',
        version: '0.3.0',
        status: 'online',
        uptime: null,
        players: null
      }
    ]
  }
];
