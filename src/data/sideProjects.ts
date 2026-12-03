export interface SideProjectLink {
  label: string;
  url: string;
}

export interface SideProject {
  id: string;
  name: string;
  description: string;
  tagline: string;
  status: string;
  did: string[];
  tools: string[];
  links: SideProjectLink[];
  gallery: string[];
}

export const sideProjects: SideProject[] = [
  {
    id: 'fpl-optimizer',
    name: 'Fantasy Premier League optimizer',
    description: 'A self-hosted web app that uses statistical modeling to help me pick my team.',
    tagline: 'Statistical modeling meets football fantasy',
    status: 'Active',
    did: [
      'Built a self-hosted web app that pulls player data and uses statistical models to recommend optimal team selections.',
      'Designed the scoring algorithm to weigh form, fixtures and value.',
    ],
    tools: [],
    links: [],
    gallery: [],
  },
  {
    id: 'whist',
    name: 'Whist card game',
    description: 'A Flutter game with single-player, online play and player profiles.',
    tagline: 'A classic card game, rebuilt for mobile',
    status: 'Active',
    did: [
      'Built a Flutter card game with single-player AI, online multiplayer and persistent player profiles.',
      'Designed the game logic and card animations from scratch.',
    ],
    tools: ['Flutter', 'Dart'],
    links: [],
    gallery: [],
  },
  {
    id: 'floor-plan',
    name: 'Floor plan editor',
    description: 'A browser drawing tool for floor plans and blueprints, still at the exploring stage.',
    tagline: 'Draw floor plans in the browser',
    status: 'Exploring',
    did: [
      'Prototyping a browser-based drawing tool for floor plans and blueprints.',
    ],
    tools: [],
    links: [],
    gallery: [],
  },
];
