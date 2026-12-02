export interface SideProject {
  name: string;
  description: string;
}

export const sideProjects: SideProject[] = [
  {
    name: 'Fantasy Premier League optimizer',
    description: 'A self-hosted web app that uses statistical modeling to help me pick my team.',
  },
  {
    name: 'Whist card game',
    description: 'A Flutter game with single-player, online play and player profiles.',
  },
  {
    name: 'Floor plan editor',
    description: 'A browser drawing tool for floor plans and blueprints, still at the exploring stage.',
  },
];
