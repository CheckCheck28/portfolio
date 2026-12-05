export interface ProjectStat {
  value: string;
  label: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  type: string;
  role: string;
  tech: string[];
  description: string;
  overview: string;
  architecture: string;
  implementation: string;
  stats: ProjectStat[];
  myRole: string[];
  images: string[];
  hoverImage: string;
  github: string;
  liveUrl: string;
}

const projects: Project[] = [
  {
    id: 1,
    slug: 'project-1',
    title: 'Project 1 Title',
    type: 'Project Type or Category',
    role: 'Your Role',
    tech: ['Technology One', 'Technology Two', 'Technology Three', 'Technology Four'],
    description:
      'A short summary of project 1 shown on the project list. Say what it is and why it matters in one or two sentences.',
    overview:
      'Write an overview of project 1 here. Explain what the project is, who it is for and what problem it solves.',
    architecture:
      'Describe how project 1 is built. Cover the main parts of the system, how they talk to each other and any important design decisions.',
    implementation:
      'Describe the interesting technical details of project 1. Mention challenges you faced and how you solved them.',
    stats: [
      { value: '00', label: 'First statistic label' },
      { value: '00', label: 'Second statistic label' },
      { value: '00', label: 'Third statistic label' },
    ],
    myRole: [
      'Describe the first thing you built or owned on this project.',
      'Describe the second thing you built or owned on this project.',
      'Describe the third thing you built or owned on this project.',
      'Describe the fourth thing you built or owned on this project.',
    ],
    images: [
      '/Projects/project-1/1.webp',
      '/Projects/project-1/2.webp',
      '/Projects/project-1/3.webp',
      '/Projects/project-1/4.webp',
    ],
    hoverImage: '/Projects/project-1/1.webp',
    github: 'https://github.com/your-username/project-1-repo',
    liveUrl: 'https://project-1.example.com/',
  },
  {
    id: 2,
    slug: 'project-2',
    title: 'Project 2 Title',
    type: 'Project Type or Category',
    role: 'Your Role',
    tech: ['Technology One', 'Technology Two', 'Technology Three', 'Technology Four'],
    description:
      'A short summary of project 2 shown on the project list. Say what it is and why it matters in one or two sentences.',
    overview:
      'Write an overview of project 2 here. Explain what the project is, who it is for and what problem it solves.',
    architecture:
      'Describe how project 2 is built. Cover the main parts of the system, how they talk to each other and any important design decisions.',
    implementation:
      'Describe the interesting technical details of project 2. Mention challenges you faced and how you solved them.',
    stats: [
      { value: '00', label: 'First statistic label' },
      { value: '00', label: 'Second statistic label' },
      { value: '00', label: 'Third statistic label' },
    ],
    myRole: [
      'Describe the first thing you built or owned on this project.',
      'Describe the second thing you built or owned on this project.',
      'Describe the third thing you built or owned on this project.',
      'Describe the fourth thing you built or owned on this project.',
    ],
    images: [
      '/Projects/project-2/1.webp',
      '/Projects/project-2/2.webp',
      '/Projects/project-2/3.webp',
      '/Projects/project-2/4.webp',
    ],
    hoverImage: '/Projects/project-2/1.webp',
    github: 'https://github.com/your-username/project-2-repo',
    liveUrl: 'https://project-2.example.com/',
  },
  {
    id: 3,
    slug: 'project-3',
    title: 'Project 3 Title',
    type: 'Project Type or Category',
    role: 'Your Role',
    tech: ['Technology One', 'Technology Two', 'Technology Three', 'Technology Four'],
    description:
      'A short summary of project 3 shown on the project list. Say what it is and why it matters in one or two sentences.',
    overview:
      'Write an overview of project 3 here. Explain what the project is, who it is for and what problem it solves.',
    architecture:
      'Describe how project 3 is built. Cover the main parts of the system, how they talk to each other and any important design decisions.',
    implementation:
      'Describe the interesting technical details of project 3. Mention challenges you faced and how you solved them.',
    stats: [
      { value: '00', label: 'First statistic label' },
      { value: '00', label: 'Second statistic label' },
      { value: '00', label: 'Third statistic label' },
    ],
    myRole: [
      'Describe the first thing you built or owned on this project.',
      'Describe the second thing you built or owned on this project.',
      'Describe the third thing you built or owned on this project.',
      'Describe the fourth thing you built or owned on this project.',
    ],
    images: [
      '/Projects/project-3/1.webp',
      '/Projects/project-3/2.webp',
      '/Projects/project-3/3.webp',
      '/Projects/project-3/4.webp',
    ],
    hoverImage: '/Projects/project-3/1.webp',
    github: 'https://github.com/your-username/project-3-repo',
    liveUrl: 'https://project-3.example.com/',
  },
];
export function getAllProjects(): Project[] {
  return projects;
}
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
export function getAdjacentProjects(slug: string): { prev?: Project; next?: Project } {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return {};
  return {
    prev: projects[(idx - 1 + projects.length) % projects.length],
    next: projects[(idx + 1) % projects.length],
  };
}
