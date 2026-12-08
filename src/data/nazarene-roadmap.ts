type Status = 'completed' | 'in-progress' | 'upcoming';
type Icon = 'water' | 'school' | 'sanitation' | 'construction' | 'handover';

interface Milestone {
  title: string;
  status: Status;
  icon: Icon;
  label?: string;
  tasks: string[];
}

interface Phase {
  year: number;
  title: string;
  milestones: Milestone[];
}

export const statusLabels: Record<Status, string> = {
  completed: 'Completed',
  'in-progress': 'In progress',
  upcoming: 'Upcoming',
};

export const nazareneRoadmap: Phase[] = [
  {
    year: 2024,
    title: 'Access to Clean Water',
    milestones: [{
      title: 'Independent water supply',
      status: 'completed',
      icon: 'water',
      tasks: ['Establishment of a fully independent water supply system.'],
    }],
  },
  {
    year: 2025,
    title: 'Creating Learning Spaces',
    milestones: [{
      title: 'First classroom block',
      status: 'completed',
      icon: 'school',
      tasks: [
        'Completion of the first of three classroom blocks.',
        'Facilities include a classroom, office, storeroom, strongroom and veranda.',
      ],
    }],
  },
  {
    year: 2026,
    title: 'Expanding School Infrastructure',
    milestones: [
      {
        title: 'Sanitation facilities',
        status: 'completed',
        icon: 'sanitation',
        tasks: ['Completion of sanitation facilities.'],
      },
      {
        title: 'Two additional classroom blocks',
        status: 'in-progress',
        icon: 'construction',
        tasks: [
          'M1: Foundation construction for two additional classroom blocks.',
          'M2: Concrete floor slabs for both classroom blocks.',
        ],
      },
    ],
  },
  {
    year: 2027,
    title: 'Completing the Vision',
    milestones: [
      {
        label: 'Q1 | M3',
        title: 'Superstructure',
        status: 'upcoming',
        icon: 'construction',
        tasks: [
          'Wall construction (blockwork).',
          'Lintel and ring beam construction.',
        ],
      },
      {
        label: 'Q2 | M4',
        title: 'Roofing & Building Enclosure',
        status: 'upcoming',
        icon: 'school',
        tasks: [
          'Roof structure installation.',
          'Roof covering.',
          'Installation of windows and doors.',
        ],
      },
      {
        label: 'Q3 | M5',
        title: 'Finishing & Handover',
        status: 'upcoming',
        icon: 'handover',
        tasks: [
          'Electrical installation, where applicable.',
          'Internal and external plastering.',
          'Floor finishing.',
          'Painting and final finishing works.',
          'Classroom furnishing.',
          'Final inspection and quality checks.',
          'Official handover and opening of the classroom blocks.',
        ],
      },
    ],
  },
];
