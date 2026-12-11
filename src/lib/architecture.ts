import type { ProjectDetail } from '@/app/projects/[slug]/ProjectDetailClient';

const conceptDetails = {
  client: 'Independent study',
  completed: 'Concept stage',
  contributors: 'Credits pending',
  date: '',
};

export const studies: ProjectDetail[] = [
  {
    ...conceptDetails,
    slug: 'canopy-study',
    title: 'Strong policy & incentive',
    category: 'Commercial',
    location: 'Manchester, UK',
    previewImage: '/images/project-01-policy-incentive.jpg',
    date: 'Dec 1, 2025',
    completed: 'Dec 2025',
    client: 'Ridgeway Council',
    contributors: 'Manor Torres, Julian Park, Aisha Rahman, Noah Lee',
    overviewParagraphs: [
      'A contemporary pavilion designed as a multifunctional public venue for exhibitions, community gatherings, and seasonal events. Its sculptural form is expressed through layered volumes and filtered daylight, creating a calm and adaptable interior.',
      'The structure is engineered for flexibility, enabling seamless transitions between uses while maintaining strong visual identity and a sense of civic presence within the surrounding landscape.',
    ],
    gallery: [
      { url: '/images/project-01-gallery-01.jpg', caption: 'Canopy study, first architectural view' },
      { url: '/images/project-01-gallery-02.jpg', caption: 'Canopy study, second architectural view' },
      { url: '/images/project-01-gallery-03.jpg', caption: 'Canopy study, third architectural view' },
      { url: '/images/project-01-gallery-04.jpg', caption: 'Canopy study, final architectural view' },
    ],
  },
  {
    ...conceptDetails,
    slug: 'residential-study',
    title: 'Northbridge Townhouse',
    category: 'Residential',
    location: 'Leeds, UK',
    previewImage: '/images/project-02-northbridge-townhouse.jpg',
    overviewParagraphs: ['A comparative study of domestic architecture. Three residential references explore how a home meets its surroundings, from the street edge to a more open landscape.'],
    gallery: [
      { url: '/images/project-02-northbridge-townhouse.jpg', caption: 'Townhouse reference' },
      { url: '/images/project-03-willowbank-penthouse.jpg', caption: 'Penthouse reference' },
      { url: '/images/project-04-seaside-cliff-residence.jpg', caption: 'Coastal residence reference' },
    ],
  },
  {
    ...conceptDetails,
    slug: 'willowbank-penthouse',
    title: 'Willowbank Penthouse',
    category: 'Residential',
    location: 'Bradford, UK',
    previewImage: '/images/project-03-willowbank-penthouse.jpg',
    overviewParagraphs: ['An architectural concept exploring residential form, natural light, and the relationship between interior and landscape.'],
    gallery: [
      { url: '/images/project-03-willowbank-penthouse.jpg', caption: 'Willowbank Penthouse architectural concept' },
    ],
  },
  {
    ...conceptDetails,
    slug: 'seaside-cliff-residence',
    title: 'Seaside Cliff Residence',
    category: 'Residential',
    location: 'Location to be confirmed',
    previewImage: '/images/project-04-seaside-cliff-residence.jpg',
    overviewParagraphs: ['An architectural concept exploring flowing forms and a residence shaped by its landscape.'],
    gallery: [
      { url: '/images/project-04-seaside-cliff-residence.jpg', caption: 'Seaside Cliff Residence architectural concept' },
    ],
  },
];
