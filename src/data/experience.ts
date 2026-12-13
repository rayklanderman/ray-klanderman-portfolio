export type Engagement = 'independent' | 'contract' | 'media' | 'project';

export interface ExperienceEntry {
  id: string;
  title: string;
  organisation: string;
  engagement: Engagement;
  location?: string;
  start?: string;
  end?: string;
  approximate?: boolean;
  relatedProjects?: readonly string[];
}

export const ROLES: readonly ExperienceEntry[] = [
  {
    id: 'devray',
    title: 'Independent Software & AI Engineer',
    organisation: 'DevRay',
    engagement: 'independent',
    relatedProjects: ['ai-health-chat', 'tutalearn', 'sauti-mtaani-nairobi', 'devray-datalab-mcp'],
  },
  {
    id: 'chai',
    title: 'Digital Content Support',
    organisation: 'Child Health Advocacy Initiative (CHAI)',
    engagement: 'project',
    start: '2026',
  },
  {
    id: 'pap',
    title: 'Media Specialist',
    organisation: 'Pan-African Parliament',
    engagement: 'contract',
    location: 'Midrand, South Africa',
    start: '2025-07',
    end: '2025-08',
  },
  {
    id: 'nwr',
    title: 'Media Strategist / Digital Media',
    organisation: 'Office of the Nairobi Woman Representative, Hon. Esther M. Passaris',
    engagement: 'media',
    start: '2019',
    end: '2026',
    approximate: true,
  },
];
