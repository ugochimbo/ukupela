import type { ImageMetadata } from 'astro';
import assessment from '../assets/nazarene-roadmap/site-assessment.webp';
import tower from '../assets/nazarene-roadmap/water-tower.webp';
import solar from '../assets/nazarene-roadmap/solar-pump.webp';
import classroom from '../assets/nazarene-roadmap/classroom-block.webp';
import sanitationBlockwork from '../assets/nazarene-roadmap/sanitation-blockwork.webp';
import sanitation from '../assets/nazarene-roadmap/sanitation-construction.webp';
import outdoor from '../assets/nazarene-roadmap/outdoor-classroom.webp';
import visit from '../assets/nazarene-roadmap/project-visit.webp';
import foundation from '../assets/nazarene-roadmap/classroom-foundations.webp';

type Status = 'completed' | 'in-progress' | 'upcoming';
type Icon = 'water' | 'school' | 'sanitation' | 'construction' | 'handover';

interface Photo {
  src: ImageMetadata;
  alt: string;
  caption: string;
}

interface Milestone {
  title: string;
  status: Status;
  icon: Icon;
  quarter?: string;
  id?: string;
  description?: string[];
  tasks?: string[];
  photo?: Photo;
  secondaryPhoto?: Photo;
  photoLayout?: 'pair' | 'below-copy';
}

interface Phase {
  year: number;
  title: string;
  target?: string;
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
    title: 'Laying the Groundwork',
    milestones: [{
      title: 'Feasibility & Community Engagement',
      status: 'completed',
      icon: 'construction',
      description: [
        'In 2024, Ukupela visited Nazarene Community School to assess the existing infrastructure, engage with local stakeholders and evaluate the feasibility of developing the school.',
        'This visit laid the groundwork for the school’s long-term development.',
      ],
      photo: { src: assessment, alt: 'A group walks the school site beside shallow trenches', caption: 'Initial site assessment and community engagement, 2024.' },
    }],
  },
  {
    year: 2024,
    title: 'Access to Clean Water',
    milestones: [{
      title: 'Independent Solar-Powered Water Supply',
      status: 'completed',
      icon: 'water',
      description: ['Ukupela established a fully independent, solar-powered water supply, providing the school with its own water infrastructure.'],
      photo: { src: tower, alt: 'A green water tank on a raised steel tower', caption: 'The school’s water tower.' },
      secondaryPhoto: { src: solar, alt: 'Solar panels beside the school’s water pumping equipment', caption: 'The solar-powered water pumping system.' },
      photoLayout: 'pair',
    }],
  },
  {
    year: 2025,
    title: 'Creating Learning Spaces',
    milestones: [{
      title: 'First Classroom Block',
      status: 'completed',
      icon: 'school',
      description: ['The first of three planned classroom blocks was completed at Nazarene Community School. The building comprises:'],
      tasks: ['A classroom.', 'An office.', 'A storeroom.', 'A strongroom.', 'A veranda.'],
      photo: { src: classroom, alt: 'People approach the completed classroom block with its blue roof and covered veranda', caption: 'The completed first classroom block, August 2025.' },
    }],
  },
  {
    year: 2026,
    title: 'Improving Sanitation',
    milestones: [{
      title: 'Sanitation Facilities',
      status: 'completed',
      icon: 'sanitation',
      description: ['New sanitation facilities were built to improve hygiene and support a healthier school environment.'],
      photo: { src: sanitation, alt: 'Workers install a blue roof on the sanitation building', caption: 'Construction of the new sanitation facilities, 2026.' },
      secondaryPhoto: { src: sanitationBlockwork, alt: 'A worker builds block walls inside the new sanitation facilities', caption: 'Blockwork for the new sanitation facilities, 2026.' },
      photoLayout: 'below-copy',
    }],
  },
  {
    year: 2026,
    title: 'Ukupela on the Ground',
    milestones: [{
      title: 'Project Visit & Educational Needs',
      status: 'completed',
      icon: 'school',
      description: [
        'Caroline, Mr Ricky Nkonde and Ngosa, Ukupela’s volunteer in Zambia, visited the school in 2026.',
        'Despite the completion of the first classroom block, Grade 7 pupils continue to attend lessons outdoors because there is insufficient classroom space. Additional classrooms are particularly important as pupils prepare for examinations and the transition to secondary school.',
        'The two additional classroom blocks are an important step towards addressing this need.',
      ],
      photo: { src: outdoor, alt: 'Caroline sits at a desk beside the blackboard in the outdoor classroom', caption: 'Caroline visiting the Grade 7 outdoor classroom.' },
      secondaryPhoto: { src: visit, alt: 'Three people beside the Zambian flag and water tower at the school site', caption: 'Caroline, Mr Ricky Nkonde and Ngosa, Ukupela’s volunteer in Zambia, during the 2026 project visit.' },
      photoLayout: 'pair',
    }],
  },
  {
    year: 2026,
    title: 'Expanding School Infrastructure',
    milestones: [
      {
        id: 'M1',
        title: 'Foundation Construction',
        status: 'in-progress',
        icon: 'construction',
        description: ['Foundation construction for two additional classroom blocks, including site preparation, excavation, procurement of construction materials and foundation blockwork.'],
        photo: { src: foundation, alt: 'Foundation blockwork and excavated ground at the construction site', caption: 'Foundation construction for the additional classroom blocks, November 2026.' },
      },
      {
        id: 'M2',
        title: 'Concrete Floor Slabs',
        status: 'in-progress',
        icon: 'construction',
        description: ['Construction of concrete floor slabs for both additional classroom blocks.'],
      },
    ],
  },
  {
    year: 2027,
    title: 'Completing the Vision',
    target: 'Target completion: Q3 2027',
    milestones: [
      {
        quarter: 'Q1', id: 'M3',
        title: 'Superstructure',
        status: 'upcoming',
        icon: 'construction',
        tasks: ['Wall construction (blockwork).', 'Lintel and ring beam construction.'],
      },
      {
        quarter: 'Q2', id: 'M4',
        title: 'Roofing & Building Enclosure',
        status: 'upcoming',
        icon: 'school',
        tasks: ['Roof structure installation.', 'Roof covering.', 'Installation of windows and doors.'],
      },
      {
        quarter: 'Q3', id: 'M5',
        title: 'Finishing & Handover',
        status: 'upcoming',
        icon: 'handover',
        tasks: [
          'Internal and external plastering.',
          'Floor finishing.',
          'Painting and final finishing works.',
          'Final inspection and quality checks.',
          'Official handover and opening of the classroom blocks.',
        ],
      },
    ],
  },
];
